import { Link } from 'react-router-dom';
import { PiCaretRight } from 'react-icons/pi';
import { levelInfo } from '../../lib/difficulty';
import { formatPercent, problemNumber } from '../../lib/format';
import ProblemCard from '../problems/ProblemCard';
import ProblemCover from './ProblemCover';

// 텍스처 문장 카드 아래의 책 정보 줄처럼, 질문 카드 안에서 문제로 이어 준다.
export function ProblemRow({ problemId, problem }) {
  return (
    <Link to={`/problem/${problemId}`} className="group flex items-center gap-3">
      <ProblemCover problemId={problemId} level={problem?.level} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-medium text-ink">{problem?.title ?? `문제 ${problemId}`}</span>
        <span className="mt-0.5 block text-[12px] text-mute">
          <span className="font-mono">#{problemNumber(problemId)}</span>
          {problem && ` · ${levelInfo(problem.level).label} · 정답률 ${formatPercent(problem.correctRate)}`}
        </span>
      </span>
      <PiCaretRight aria-hidden className="size-4 shrink-0 text-faint transition-colors group-hover:text-ink-2" />
    </Link>
  );
}

export default function ProblemAside({ problemId, problem, pending }) {
  let card = <ProblemRow problemId={problemId} problem={problem} />;
  if (pending) card = <div className="min-h-60 rounded-md bg-oat" />;
  else if (problem) card = <ProblemCard problem={problem} to={`/problem/${problemId}`} />;

  return (
    <aside aria-label="질문한 문제" className="hidden lg:block">
      <div className="sticky top-24">
        <p className="mb-3 text-[13px] font-medium text-ink-2">이 질문의 문제</p>
        {card}
        <Link
          to={`/problem/${problemId}/questions`}
          className="group mt-3 flex items-center justify-between border-b border-line py-3 text-[14px] text-ink-2 transition-colors hover:text-ink"
        >
          이 문제의 다른 질문 보기
          <PiCaretRight aria-hidden className="size-4 text-faint transition-colors group-hover:text-ink-2" />
        </Link>
      </div>
    </aside>
  );
}
