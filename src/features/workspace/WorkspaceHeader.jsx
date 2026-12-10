import { Link } from 'react-router-dom';
import { formatPercent, problemNumber } from '../../lib/format';
import DifficultyTag from '../problems/DifficultyTag';
import { ProblemTabs } from '../problems/ProblemFrame';
import BookmarkButton from './BookmarkButton';

// 탭을 오갈 때 제목과 탭 줄이 움직이지 않도록 ProblemFrame 머리와 같은 간격을 쓴다.
export default function WorkspaceHeader({ problemId, problem }) {
  return (
    <header>
      <nav aria-label="위치" className="flex items-center gap-2 font-mono text-[13px] text-mute">
        <Link to="/problems" className="hover:text-ink">
          problems
        </Link>
        <span aria-hidden>/</span>
        <span aria-current="page">#{problemNumber(problemId)}</span>
      </nav>
      <div className="mt-3 flex min-h-10 flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.01em] text-ink">{problem?.title ?? ' '}</h1>
        {problem && <DifficultyTag level={problem.level} />}
        {problem && <span className="text-[13px] text-mute">정답률 {formatPercent(problem.correctRate)}</span>}
        {problem && (
          <div className="ml-auto">
            <BookmarkButton problemId={problemId} fallbackCount={problem.likes} />
          </div>
        )}
      </div>
      <ProblemTabs problemId={problemId} className="mt-6" />
    </header>
  );
}
