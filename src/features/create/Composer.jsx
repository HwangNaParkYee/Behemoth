import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { errorMessage } from '../../api';
import { ConfirmDialog, Loading, toast } from '../../components/ui';
import { useTitle } from '../../lib/useTitle';
import CreateNotes from './CreateNotes';
import DraftPreview from './DraftPreview';
import { FailureNotice, StatusNotice } from './Notices';
import PendingCard from './PendingCard';
import PromptForm from './PromptForm';
import { useGeneration } from './useGeneration';

const TITLES = { pending: '문제 만드는 중', ready: '초안 확인하기' };

const DIALOGS = {
  cancel: {
    title: '만들기를 그만둘까요?',
    body: '지금까지 진행한 작업은 사라져요. 적은 설명은 그대로 남겨 둘게요.',
    confirmLabel: '그만두기',
    cancelLabel: '계속 기다리기',
    done: '만들기를 그만뒀어요',
  },
  discard: {
    title: '초안을 버릴까요?',
    body: '버린 초안은 되돌릴 수 없어요. 적은 설명은 그대로 남겨 둘게요.',
    confirmLabel: '버리기',
    cancelLabel: '취소',
    done: '초안을 버렸어요',
  },
  restart: {
    title: '새로 만들까요?',
    body: '지금 초안은 버려져요. 적은 설명을 고쳐서 다시 요청할 수 있어요.',
    confirmLabel: '버리고 새로 만들기',
    cancelLabel: '취소',
  },
};

export default function Composer({ username }) {
  const generation = useGeneration(username);
  const { phase, task, draft, failure, notice } = generation;
  useTitle(TITLES[phase] ?? '문제 만들기');
  const navigate = useNavigate();

  const [prompt, setPrompt] = useState(() => task?.prompt ?? '');
  const [level, setLevel] = useState(() => task?.level ?? null);
  const [dialog, setDialog] = useState(null);
  const [working, setWorking] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmError, setConfirmError] = useState('');
  const [focusPrompt, setFocusPrompt] = useState(false);
  const mainRef = useRef(null);

  // 아래쪽 버튼을 누른 뒤 상태가 바뀌면 새 내용(진행 카드, 실패 안내 등)이 화면 위로 밀려나 있어서 끌어온다.
  useEffect(() => {
    const el = mainRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  }, [phase, notice]);

  // 상태가 바뀌면 열려 있던 확인 창은 닫는다. 다른 탭에서 시작한 요청이면 그 설명을 폼에도 옮겨 둔다.
  const [seen, setSeen] = useState({ phase, taskId: task?.taskId ?? null });
  const taskId = task?.taskId ?? null;
  if (seen.phase !== phase || seen.taskId !== taskId) {
    setSeen({ phase, taskId });
    setDialog(null);
    setConfirmError('');
    if (task && taskId !== seen.taskId) {
      setPrompt(task.prompt);
      if (task.level) setLevel(task.level);
    }
  }

  const submit = async (text, chosenLevel) => {
    setFocusPrompt(false);
    await generation.request(text, chosenLevel);
  };

  const runDialog = async () => {
    const kind = dialog;
    setWorking(true);
    try {
      await generation.discard();
      setDialog(null);
      if (DIALOGS[kind].done) toast(DIALOGS[kind].done);
      if (kind === 'restart') setFocusPrompt(true);
    } catch (err) {
      toast(errorMessage(err), { tone: 'error' });
    } finally {
      setWorking(false);
    }
  };

  const confirm = async () => {
    setConfirming(true);
    setConfirmError('');
    try {
      const problemId = await generation.confirm();
      toast('문제를 등록했어요', { tone: 'success' });
      navigate(`/problem/${problemId}`);
    } catch (err) {
      setConfirmError(errorMessage(err));
      setConfirming(false);
    }
  };

  let main;
  if (phase === 'checking') {
    main = <Loading label="만들던 문제를 확인하고 있어요" />;
  } else if (phase === 'pending') {
    main = (
      <PendingCard
        task={task}
        stalled={generation.stalled}
        trouble={generation.trouble}
        onCancel={() => setDialog('cancel')}
        onRecheck={generation.recheck}
      />
    );
  } else if (phase === 'ready') {
    main = (
      <DraftPreview
        draft={draft}
        level={task?.level}
        confirming={confirming}
        error={confirmError}
        onConfirm={confirm}
        onDiscard={() => setDialog('discard')}
        onRestart={() => setDialog('restart')}
      />
    );
  } else {
    main = (
      <>
        {(phase === 'failed' || notice) && (
          <div className="mb-10 space-y-3">
            {phase === 'failed' && <FailureNotice failure={failure} onClose={generation.clearFailure} />}
            {notice && <StatusNotice notice={notice} onClose={generation.dismissNotice} />}
          </div>
        )}
        <PromptForm
          prompt={prompt}
          level={level}
          onPromptChange={setPrompt}
          onLevelChange={setLevel}
          onSubmit={submit}
          autoFocus={focusPrompt}
        />
      </>
    );
  }

  const spec = dialog ? DIALOGS[dialog] : null;

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-14 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_17.5rem]">
        <div ref={mainRef} className="min-w-0 scroll-mt-24">
          {main}
        </div>
        <CreateNotes />
      </div>
      <ConfirmDialog
        open={Boolean(spec)}
        onClose={() => setDialog(null)}
        onConfirm={runDialog}
        title={spec?.title}
        confirmLabel={spec?.confirmLabel}
        cancelLabel={spec?.cancelLabel}
        tone="danger"
        loading={working}
      >
        {spec?.body}
      </ConfirmDialog>
    </>
  );
}
