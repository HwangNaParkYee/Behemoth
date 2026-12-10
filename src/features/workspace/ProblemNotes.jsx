import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { PiLightbulb } from 'react-icons/pi';
import { problemsApi } from '../../api';
import { Button, Spinner } from '../../components/ui';
import { cx } from '../../lib/cx';
import { formatNumber } from '../../lib/format';
import { SESSION_MINUTES } from '../../lib/limits';
import { useApi } from '../../lib/useApi';
import RichText from './RichText';

function Stats({ problemId, reloadKey }) {
  const { data, error, reload } = useApi(() => problemsApi.stats(problemId), [problemId, reloadKey]);
  const base = 'flex items-center gap-1.5 text-[13px] text-mute';

  if (!data) {
    return error ? (
      <p className={base}>
        제출 통계를 못 불러왔어요.
        <button type="button" onClick={reload} className="text-sky-ink hover:underline">
          다시 불러오기
        </button>
      </p>
    ) : (
      <p className={base}>
        <Spinner className="text-mute" label="제출 통계를 불러오는 중" />
      </p>
    );
  }
  if (!data.totalSubmissions) return <p className={base}>아직 아무도 제출하지 않았어요.</p>;

  const num = (n) => <span className="font-mono text-ink-2">{formatNumber(n)}</span>;
  return (
    <p className="text-[13px] text-mute">
      <Link to={`/problem/${problemId}/submissions`} className="hover:text-ink">
        제출 {num(data.totalSubmissions)} · 정답 {num(data.correctSubmissions)} · 맞힌 사람 {num(data.uniqueCorrectUsers)}
      </Link>
    </p>
  );
}

export function HintAndStats({ problem, statsKey, className }) {
  const [open, setOpen] = useState(false);
  const hintId = useId();
  const hint = problem.hint?.trim();

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        {hint ? (
          <Button variant="outline" size="sm" pill aria-expanded={open} aria-controls={hintId} onClick={() => setOpen((v) => !v)}>
            <PiLightbulb aria-hidden className="size-4" />
            {open ? '힌트 접기' : '힌트 보기'}
          </Button>
        ) : (
          <span className="text-[13px] text-mute">힌트가 없는 문제예요</span>
        )}
        <Stats problemId={problem.id} reloadKey={statsKey} />
      </div>
      {hint && open && (
        <div id={hintId} className="mt-3 rounded-md bg-paper px-5 py-4">
          <p className="text-[12px] font-medium text-mute">힌트</p>
          <RichText text={hint} className="mt-1.5 text-[15px] leading-7 text-ink" codeClassName="bg-white" blockClassName="bg-ink text-paper" />
        </div>
      )}
    </div>
  );
}

const STEPS = [
  '터미널은 이것저것 해 보는 곳이에요. 여기서 친 명령어는 채점에 들어가지 않아요.',
  '명령어마다 새 셸에서 실행돼요. cd로 옮긴 위치는 대신 기억해 두지만, export한 변수나 alias는 다음 명령어로 이어지지 않아요.',
  '채점은 깨끗한 새 환경에서 답안 스크립트만 처음부터 실행해요. 파일을 만들고 옮기는 명령어까지 전부 스크립트에 들어 있어야 해요.',
  `환경은 시작하고 ${SESSION_MINUTES}분 동안 쓸 수 있어요. 다른 페이지로 나가거나 다른 문제에서 환경을 시작하면 꺼져요.`,
];

export function SolveGuide({ className }) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={cx('border-t border-line pt-6', className)}>
      <h2 id={headingId} className="text-[15px] font-semibold text-ink">
        이렇게 풀어요
      </h2>
      <ol className="mt-3 space-y-2.5">
        {STEPS.map((step, i) => (
          <li key={step} className="flex gap-3 text-[14px] leading-6 text-ink-2">
            <span aria-hidden className="w-3 shrink-0 font-mono font-medium text-moss">
              {i + 1}
            </span>
            <p>{step}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
