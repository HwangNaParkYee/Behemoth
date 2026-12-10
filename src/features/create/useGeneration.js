import { useCallback, useEffect, useRef, useState } from 'react';
import { generationApi, problemsApi } from '../../api';
import { readTask, taskKey, writeTask } from './taskStore';

const FAST_POLL = 2500;
const SLOW_POLL = 5000;
const SLOW_AFTER = 60 * 1000;
// 서버는 5분 넘게 PENDING인 요청을 읽는 순간 TIMEOUT으로 바꾼다. 그보다 조금 더 기다린 뒤에 멈춘다.
const GIVE_UP_AFTER = 6 * 60 * 1000;

const EMPTY = { phase: 'idle', task: null, draft: null, failure: null, notice: null };

function initialState(username) {
  const task = readTask(username);
  return task ? { ...EMPTY, phase: 'checking', task } : EMPTY;
}

// phase: checking(저장해 둔 요청 확인 중) · idle · pending · ready · failed
export function useGeneration(username) {
  const [state, setState] = useState(() => initialState(username));
  const [stalled, setStalled] = useState(false);
  const [trouble, setTrouble] = useState(false);
  // 요청·취소·확정·다른 탭 변경 때마다 올린다. 그 전에 떠난 폴링 응답은 늦게 와도 버린다.
  const epoch = useRef(0);
  const taskIdRef = useRef(state.task?.taskId ?? null);

  useEffect(() => {
    taskIdRef.current = state.task?.taskId ?? null;
  });

  const save = useCallback((task) => writeTask(username, task), [username]);

  const settle = useCallback(
    (task, result) => {
      if (result.status === 'COMPLETED') {
        save(null);
        setState({ ...EMPTY, notice: result.problemId ? { kind: 'completed', problemId: result.problemId } : null });
        return false;
      }
      const next = task.status === result.status ? task : { ...task, status: result.status };
      if (next !== task) save(next);
      if (result.status === 'READY') {
        setState({ ...EMPTY, phase: 'ready', task: next, draft: result.draft ?? null });
        return false;
      }
      if (result.status === 'FAILED') {
        setState({ ...EMPTY, phase: 'failed', task: next, failure: { type: result.failureType, message: result.failureMessage } });
        return false;
      }
      setState((prev) => (prev.phase === 'pending' && prev.task === next ? prev : { ...EMPTY, phase: 'pending', task: next }));
      return true;
    },
    [save],
  );

  const forget = useCallback(
    (task) => {
      save(null);
      const kind = task?.status === 'READY' ? 'expired' : task?.status === 'FAILED' ? null : 'lost';
      setState({ ...EMPTY, notice: kind ? { kind } : null });
    },
    [save],
  );

  const { phase, task } = state;
  const polling = (phase === 'checking' || phase === 'pending') && !stalled && Boolean(task);

  useEffect(() => {
    if (!polling) return undefined;
    const startedIn = epoch.current;
    let cancelled = false;
    let inFlight = false;
    let timer = null;
    const stale = () => cancelled || epoch.current !== startedIn;

    const tick = async () => {
      if (inFlight) return;
      inFlight = true;
      clearTimeout(timer);
      try {
        const result = await generationApi.status(task.taskId);
        if (stale()) return;
        setTrouble(false);
        if (!settle(task, result)) return;
      } catch (err) {
        if (stale()) return;
        if (err?.code === 'P-40408') {
          forget(task);
          return;
        }
        setTrouble(true);
      } finally {
        inFlight = false;
      }
      const elapsed = Date.now() - task.requestedAt;
      if (elapsed > GIVE_UP_AFTER) {
        setStalled(true);
        return;
      }
      timer = setTimeout(tick, elapsed < SLOW_AFTER ? FAST_POLL : SLOW_POLL);
    };

    // 다른 탭에 가 있는 동안 브라우저가 타이머를 늦추므로, 돌아오면 바로 한 번 확인한다.
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick();
    };

    timer = setTimeout(tick, 0);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [polling, task, settle, forget]);

  // 다른 탭에서 요청하거나 확정·취소하면 이 탭도 따라간다.
  useEffect(() => {
    const key = taskKey(username);
    const onStorage = (event) => {
      if (event.key !== key && event.key !== null) return;
      const next = readTask(username);
      if ((next?.taskId ?? null) === taskIdRef.current) return;
      epoch.current += 1;
      setStalled(false);
      setTrouble(false);
      setState(next ? { ...EMPTY, phase: 'checking', task: next } : EMPTY);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [username]);

  const request = useCallback(
    async (prompt, level) => {
      try {
        const taskId = await generationApi.request(prompt, level);
        const next = { taskId, prompt, level, requestedAt: Date.now(), status: 'PENDING' };
        epoch.current += 1;
        save(next);
        setStalled(false);
        setTrouble(false);
        setState({ ...EMPTY, phase: 'pending', task: next });
        return true;
      } catch (err) {
        if (err?.code !== 'P-40909') throw err;
        setState((prev) => ({ ...prev, notice: { kind: 'conflict' } }));
        return false;
      }
    },
    [save],
  );

  const discard = useCallback(async () => {
    if (!task) return;
    try {
      await generationApi.discard(task.taskId);
    } catch (err) {
      if (err?.code !== 'P-40408') throw err;
    }
    epoch.current += 1;
    save(null);
    setStalled(false);
    setTrouble(false);
    setState(EMPTY);
  }, [task, save]);

  const confirm = useCallback(async () => {
    const done = (problemId) => {
      epoch.current += 1;
      save(null);
      problemsApi.invalidateList();
      return problemId;
    };
    try {
      return done(await generationApi.confirm(task.taskId));
    } catch (err) {
      if (err?.code === 'P-40408') {
        epoch.current += 1;
        forget(task);
      }
      // 이미 확정된 요청이면(다른 탭 등) 만들어진 문제로 보낸다.
      if (err?.code === 'P-40910') {
        const result = await generationApi.status(task.taskId).catch(() => null);
        if (result?.status === 'COMPLETED' && result.problemId) return done(result.problemId);
      }
      throw err;
    }
  }, [task, save, forget]);

  const recheck = useCallback(() => {
    setStalled(false);
    setTrouble(false);
  }, []);

  const dismissNotice = useCallback(() => setState((prev) => ({ ...prev, notice: null })), []);

  // 실패한 요청은 서버에서 자리를 이미 비웠으니 이 브라우저의 기록만 지운다.
  const clearFailure = useCallback(() => {
    epoch.current += 1;
    save(null);
    setState(EMPTY);
  }, [save]);

  return { ...state, stalled, trouble, request, discard, confirm, recheck, dismissNotice, clearFailure };
}
