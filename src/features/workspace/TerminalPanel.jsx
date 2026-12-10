import { useMemo, useState } from 'react';
import { errorMessage } from '../../api';
import { ART } from '../../components/ui/ascii';
import { Button, ConfirmDialog, Spinner, TerminalView } from '../../components/ui';
import { cx } from '../../lib/cx';
import { SESSION_MINUTES } from '../../lib/limits';
import { clock, seconds, useNow } from './useNow';
import { END_MESSAGES } from './useSandbox';

const LOW_MS = 5 * 60_000;
const SLOW_START_SECONDS = 12;

// TerminalView와 같은 틀. 아직 셸이 없을 때(꺼짐·준비 중·실패) 가운데에 안내를 놓는다.
function Frame({ header, className, children }) {
  return (
    <div className={cx('flex min-h-0 flex-col overflow-hidden rounded-md bg-ink text-[#EDEDE6]', className)}>
      <div className="flex min-h-11 items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-[13px]">{header}</div>
      <div className="scroll-thin flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-5 [container-type:size]">
        <div className="m-auto flex flex-col items-center text-center">{children}</div>
      </div>
    </div>
  );
}

function Status({ tone = 'off', children }) {
  const dot = { on: 'bg-lime', low: 'bg-coral', off: 'bg-white/25' }[tone];
  return (
    <span className="flex min-w-0 items-center gap-2 text-white/70">
      <span aria-hidden className={cx('size-1.5 shrink-0 rounded-full', dot)} />
      <span className="truncate">{children}</span>
    </span>
  );
}

// 화면이 낮아 틀이 좁아지면 그림은 빼고 글과 버튼만 남긴다.
function Rabbit({ art }) {
  return (
    <div aria-hidden className="mb-5 flex flex-col items-center [@container(max-height:250px)]:hidden">
      <pre className="select-none font-mono text-[15px] leading-[1.15] text-[#EDEDE6]">{ART[art].join('\n')}</pre>
      <div className="mt-2 h-px w-16 bg-white/35" />
    </div>
  );
}

export default function TerminalPanel({ sandbox, className }) {
  const { phase, lines, runs, busy, prompt, startedAt, expiresAt, endReason, error, start, run, stop, clear } = sandbox;
  const [confirmRestart, setConfirmRestart] = useState(false);
  const now = useNow(phase === 'running' || phase === 'starting');
  const history = useMemo(() => runs.map((r) => r.command), [runs]);

  if (phase === 'idle') {
    return (
      <Frame className={className} header={<Status>터미널 꺼짐</Status>}>
        <Rabbit art="sleep" />
        <p className="text-[15px] font-semibold text-white">환경이 아직 꺼져 있어요</p>
        <p className="mt-2 max-w-[19rem] text-[13px] leading-6 text-white/55">
          시작하면 이 문제용 셸이 {SESSION_MINUTES}분 동안 열려요. 보통 몇 초면 되고, 처음 여는 문제는 1~2분 걸리기도 해요.
        </p>
        <Button variant="lime" className="mt-5" onClick={start}>
          환경 시작
        </Button>
      </Frame>
    );
  }

  if (phase === 'starting') {
    const elapsed = seconds(now - startedAt);
    return (
      <Frame className={className} header={<Status tone="on">환경 준비 중</Status>}>
        <p className="flex items-center gap-2.5 text-[15px] text-white">
          <Spinner className="text-lime" label="환경을 준비하는 중" />
          환경을 준비하는 중이에요
        </p>
        <p className="mt-2 font-mono text-[13px] text-white/55">{elapsed}초</p>
        {elapsed >= SLOW_START_SECONDS && (
          <p className="mt-5 max-w-[19rem] text-[13px] leading-6 text-white/55">
            처음 여는 문제는 환경 이미지를 내려받느라 오래 걸려요. 이 화면을 그대로 두면 준비되는 대로 열려요.
          </p>
        )}
      </Frame>
    );
  }

  if (phase === 'error') {
    return (
      <Frame className={className} header={<Status>시작하지 못했어요</Status>}>
        <Rabbit art="error" />
        <p className="text-[15px] font-semibold text-white">환경을 시작하지 못했어요</p>
        <p className="mt-2 max-w-[19rem] text-[13px] leading-6 text-white/55">{errorMessage(error)}</p>
        <Button variant="lime" className="mt-5" onClick={start}>
          다시 시도
        </Button>
      </Frame>
    );
  }

  const running = phase === 'running';
  const remaining = expiresAt ? expiresAt - now : 0;

  return (
    <div className={cx('flex min-h-0 flex-col', className)}>
      <TerminalView
        className="flex-1"
        lines={lines}
        history={history}
        prompt={prompt}
        onSubmit={run}
        onClear={clear}
        busy={busy}
        disabled={!running}
        autoFocus={running}
        placeholder={lines.length <= 1 ? '명령어를 입력하고 Enter. 예) ls -la' : undefined}
        header={
          running ? (
            <>
              <Status tone={remaining < LOW_MS ? 'low' : 'on'}>
                실행 중 · <span className="font-mono tabular-nums">{clock(remaining)}</span> 남음
              </Status>
              <span className="flex shrink-0 gap-1.5">
                <Button variant="dark" size="sm" onClick={() => setConfirmRestart(true)}>
                  다시 시작
                </Button>
                <Button variant="dark" size="sm" onClick={stop}>
                  종료
                </Button>
              </span>
            </>
          ) : (
            <Status>터미널 꺼짐</Status>
          )
        }
        disabledHint={
          <div className={cx('font-sans', lines.length > 0 && 'mt-3 border-t border-white/10 pt-4')}>
            <p className="text-[14px] text-white/80">{END_MESSAGES[endReason] ?? END_MESSAGES.stopped}</p>
            <p className="mt-1 text-[13px] text-white/45">
              {endReason === 'stopped' ? '환경 시작을 누르면' : '다시 시작하면'} 처음 상태의 새 환경이 열려요.
            </p>
            <Button variant="lime" size="sm" className="mt-4" onClick={start}>
              {endReason === 'stopped' ? '환경 시작' : '다시 시작'}
            </Button>
          </div>
        }
      />
      <ConfirmDialog
        open={confirmRestart}
        onClose={() => setConfirmRestart(false)}
        onConfirm={() => {
          setConfirmRestart(false);
          start();
        }}
        title="환경을 처음 상태로 되돌릴까요?"
        confirmLabel="다시 시작"
      >
        만들거나 바꾼 파일이 모두 사라지고, 남은 시간도 {SESSION_MINUTES}분으로 돌아가요.
      </ConfirmDialog>
    </div>
  );
}
