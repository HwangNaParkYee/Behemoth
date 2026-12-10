import { useEffect, useState } from 'react';
import { Button, Spinner } from '../../components/ui';
import DifficultyTag from '../problems/DifficultyTag';
import { STAGES } from './content';
import Steps from './Steps';

function useNow(running) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [running]);
  return now;
}

function clock(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function PendingCard({ task, stalled, trouble, onCancel, onRecheck }) {
  const now = useNow(!stalled);
  const seconds = Math.max(0, Math.floor((now - task.requestedAt) / 1000));

  let message = '보통 1–3분 걸려요.';
  if (stalled) message = '6분이 넘도록 끝났다는 응답이 없어요. 다시 확인해 보고, 그대로면 그만두고 다시 요청해 주세요.';
  else if (seconds >= 180) message = '생각보다 오래 걸리고 있어요. 5분이 지나도 끝나지 않으면 실패로 정리돼요.';

  return (
    <section aria-labelledby="pending-heading" className="rounded-md bg-paper px-6 py-7 sm:px-8 sm:py-8">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            {stalled ? (
              <span aria-hidden className="size-2 rounded-full bg-coral" />
            ) : (
              <Spinner className="text-[18px] text-ink" label="문제를 만드는 중" />
            )}
            <h2 id="pending-heading" className="text-[18px] font-semibold text-ink">
              {stalled ? '아직 응답이 없어요' : '문제를 만들고 있어요'}
            </h2>
          </div>
          <p className="mt-2 text-[14px] leading-6 text-ink-2">{message}</p>
          {trouble && !stalled && <p className="mt-1 text-[13px] text-coral">서버에 연결하지 못했어요. 잠시 뒤에 다시 확인할게요.</p>}
        </div>
        <span
          role="timer"
          aria-label={`${Math.floor(seconds / 60)}분 ${seconds % 60}초 지났어요`}
          className="shrink-0 font-mono text-[26px] leading-none tabular-nums text-ink sm:text-[30px]"
        >
          {clock(seconds)}
        </span>
      </div>

      <Steps items={STAGES} className="mt-9" />

      {task.prompt && (
        <div className="mt-9 border-t border-ink/10 pt-5">
          <p className="text-[12px] text-mute">요청한 내용</p>
          <div className="mt-2 flex items-start gap-3">
            {task.level && <DifficultyTag level={task.level} className="mt-0.5" />}
            <p className="line-clamp-3 min-w-0 whitespace-pre-line text-[14px] leading-6 text-ink-2">{task.prompt}</p>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <p className="text-[13px] leading-5 text-mute">페이지를 닫아도 괜찮아요. 이 브라우저로 다시 오면 이어서 보여 줘요.</p>
        <div className="flex gap-2">
          {stalled && (
            <Button size="sm" onClick={onRecheck}>
              다시 확인하기
            </Button>
          )}
          <Button variant="outline" size="sm" onClick={onCancel}>
            그만두기
          </Button>
        </div>
      </div>
    </section>
  );
}
