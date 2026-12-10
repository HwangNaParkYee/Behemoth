import { useCallback, useEffect, useRef, useState } from 'react';
import { errorMessage, problemsApi } from '../../api';
import { displayPath, INIT_PROBE, parseInit, parseRun, wrapCommand } from '../../api/terminal';
import { SESSION_MINUTES } from '../../lib/limits';
import { blockedMessage, historyLines, isClear, isExit, isHistory, resultLines } from './commands';

const MAX_ENTRIES = 600;
const CHANNEL = 'cq-sandbox';

export const END_MESSAGES = {
  expired: `${SESSION_MINUTES}분이 지나서 환경이 꺼졌어요.`,
  gone: `환경이 꺼졌어요. ${SESSION_MINUTES}분이 지났거나 다른 곳에서 새 환경을 시작했을 수 있어요.`,
  replaced: '다른 탭에서 환경을 새로 시작해서 여기 환경은 꺼졌어요.',
  stopped: '환경을 종료했어요.',
  left: '페이지를 떠나 있는 동안 환경을 껐어요.',
};

let nextId = 1;
const entry = (kind, text, extra) => ({ id: nextId++, kind, text, ...extra });

export function promptOf(shell) {
  return `${shell.user}@cli:${displayPath(shell.cwd, shell.home)}$`;
}

// 문제 하나의 샌드박스 세션. 계정마다 세션이 하나뿐이라 시작은 꼭 사용자가 누를 때만 하고,
// 이 페이지가 연 세션은 떠날 때(언마운트·pagehide) 닫는다.
export function useSandbox(problemId) {
  const [phase, setPhaseState] = useState('idle');
  const [lines, setLines] = useState([]);
  const [busy, setBusy] = useState(false);
  const [shell, setShell] = useState({ user: 'quest', home: null, cwd: null });
  const [startedAt, setStartedAt] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);
  const [endReason, setEndReason] = useState(null);
  const [error, setError] = useState(null);
  const [runs, setRuns] = useState([]);

  const phaseRef = useRef('idle');
  const liveRef = useRef(false);
  const mountedRef = useRef(false);
  const epochRef = useRef(0);
  const busyRef = useRef(false);
  const channelRef = useRef(null);
  const hiddenRef = useRef(false);

  const setPhase = useCallback((next) => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  const append = useCallback((items) => {
    setLines((prev) => {
      const next = prev.concat(items);
      return next.length > MAX_ENTRIES ? next.slice(next.length - MAX_ENTRIES) : next;
    });
  }, []);

  const end = useCallback(
    (reason) => {
      epochRef.current += 1;
      liveRef.current = false;
      busyRef.current = false;
      setBusy(false);
      setEndReason(reason);
      setPhase('ended');
    },
    [setPhase],
  );

  useEffect(() => {
    mountedRef.current = true;
    const active = () => phaseRef.current === 'running' || phaseRef.current === 'starting';

    // 같은 계정의 세션은 하나라서, 다른 탭에서 시작하면 여기 세션은 서버에서 지워진다.
    const channel = typeof BroadcastChannel === 'undefined' ? null : new BroadcastChannel(CHANNEL);
    channelRef.current = channel;
    const onMessage = (event) => {
      if (event.data?.type !== 'start' || !liveRef.current) return;
      liveRef.current = false;
      if (active()) end('replaced');
    };
    channel?.addEventListener('message', onMessage);

    const onHide = () => {
      if (!liveRef.current) return;
      liveRef.current = false;
      hiddenRef.current = true;
      problemsApi.stop({ keepalive: true }).catch(() => {});
    };
    const onShow = (event) => {
      if (!event.persisted || !hiddenRef.current) return;
      hiddenRef.current = false;
      if (active()) end('left');
    };
    window.addEventListener('pagehide', onHide);
    window.addEventListener('pageshow', onShow);

    return () => {
      mountedRef.current = false;
      channel?.removeEventListener('message', onMessage);
      channel?.close();
      channelRef.current = null;
      window.removeEventListener('pagehide', onHide);
      window.removeEventListener('pageshow', onShow);
      if (liveRef.current) {
        liveRef.current = false;
        problemsApi.stop({ keepalive: true }).catch(() => {});
      }
    };
  }, [end]);

  useEffect(() => {
    if (phase !== 'running' || !expiresAt) return undefined;
    const timer = setTimeout(() => end('expired'), Math.max(0, expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [phase, expiresAt, end]);

  const start = useCallback(async () => {
    const epoch = ++epochRef.current;
    liveRef.current = true;
    busyRef.current = false;
    channelRef.current?.postMessage({ type: 'start', problemId });
    setPhase('starting');
    setStartedAt(Date.now());
    setError(null);
    setEndReason(null);
    setBusy(false);
    setLines([]);
    setRuns([]);
    try {
      await problemsApi.start(problemId);
      if (!mountedRef.current) {
        // 기다리는 사이에 페이지를 떠났다. 언마운트 때 보낸 종료보다 늦게 만들어졌을 수 있어서 한 번 더 닫는다.
        problemsApi.stop({ keepalive: true }).catch(() => {});
        return;
      }
      if (epoch !== epochRef.current) return;
      const expires = Date.now() + SESSION_MINUTES * 60_000;
      let info = null;
      try {
        info = parseInit(await problemsApi.run(problemId, INIT_PROBE));
      } catch {
        // 프롬프트에 쓸 정보만 못 받은 것이라 기본 프롬프트로 연다.
      }
      if (epoch !== epochRef.current) return;
      setShell({ user: info?.user || 'quest', home: info?.home ?? null, cwd: info?.cwd ?? info?.home ?? null });
      setExpiresAt(expires);
      setLines([entry('system', `# 환경을 준비했어요. ${SESSION_MINUTES}분 동안 쓸 수 있어요.`)]);
      setPhase('running');
    } catch (err) {
      if (epoch !== epochRef.current) return;
      // 응답을 못 받은 경우에만 세션이 생겼을 수 있다.
      if (err?.code !== 'NETWORK') liveRef.current = false;
      setError(err);
      setPhase('error');
    }
  }, [problemId, setPhase]);

  const run = useCallback(
    async (raw) => {
      if (phaseRef.current !== 'running' || busyRef.current) return;
      const command = raw.trim();
      const prompt = promptOf(shell);
      if (!command) {
        append([entry('input', '', { prompt })]);
        return;
      }
      if (isClear(command)) {
        setLines([]);
        return;
      }
      append([entry('input', command, { prompt })]);
      if (isHistory(command)) {
        append(historyLines(runs).map((line) => entry(line.kind, line.text)));
        return;
      }
      if (isExit(command)) {
        append([entry('system', '# 환경을 끄려면 터미널 위쪽의 종료 버튼을 눌러 주세요.')]);
        return;
      }
      const blocked = blockedMessage(command);
      if (blocked) {
        append([entry('system', blocked)]);
        return;
      }

      const epoch = epochRef.current;
      busyRef.current = true;
      setBusy(true);
      try {
        const result = parseRun(await problemsApi.run(problemId, wrapCommand(command, shell.cwd)));
        if (epoch !== epochRef.current) return;
        if (result.cwd) setShell((prev) => ({ ...prev, cwd: result.cwd }));
        append(resultLines(result).map((line) => entry(line.kind, line.text)));
        setRuns((prev) => [...prev, { command, exitCode: result.exitCode }]);
      } catch (err) {
        if (epoch !== epochRef.current) return;
        if (err?.code === 'P-40405') {
          end('gone');
          return;
        }
        append([entry('system', `# 실행하지 못했어요. ${errorMessage(err)}`)]);
      } finally {
        if (epoch === epochRef.current) {
          busyRef.current = false;
          setBusy(false);
        }
      }
    },
    [problemId, shell, runs, append, end],
  );

  const stop = useCallback(() => {
    const wasLive = liveRef.current;
    end('stopped');
    if (wasLive) problemsApi.stop().catch(() => {});
  }, [end]);

  const clear = useCallback(() => setLines([]), []);

  return { phase, lines, busy, prompt: promptOf(shell), startedAt, expiresAt, endReason, error, runs, start, run, stop, clear };
}
