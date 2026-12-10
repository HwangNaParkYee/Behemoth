import { Link } from 'react-router-dom';
import { PiBookmarkSimple, PiBookmarkSimpleFill, PiCaretRight, PiCheckCircleFill } from 'react-icons/pi';
import { cx } from '../../lib/cx';
import { formatPercent, problemNumber } from '../../lib/format';
import DifficultyTag from './DifficultyTag';

export function ProblemListHeader({ children }) {
  return (
    <div className="flex items-end gap-4 border-b border-line pb-3 text-[13px] text-mute">
      <div className="min-w-0 flex-1">{children}</div>
      <span className="hidden w-20 text-right sm:block">정답률</span>
      <span className="hidden w-16 text-right sm:block">북마크</span>
      <span aria-hidden className="hidden w-4 sm:block" />
    </div>
  );
}

export default function ProblemRow({ problem, solved = false, bookmarked = false }) {
  const BookmarkIcon = bookmarked ? PiBookmarkSimpleFill : PiBookmarkSimple;
  return (
    <li>
      <Link
        to={`/problem/${problem.id}`}
        className="group flex items-start gap-4 border-b border-line py-4 transition-colors hover:bg-paper/60 sm:items-center"
      >
        <span className="w-11 shrink-0 pt-0.5 font-mono text-[13px] text-mute sm:w-12 sm:pt-0">#{problemNumber(problem.id)}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span className="text-[15px] font-medium text-ink">{problem.title}</span>
            <DifficultyTag level={problem.level} />
            {solved && (
              <span className="inline-flex items-center text-moss" title="푼 문제">
                <PiCheckCircleFill aria-hidden className="size-[18px]" />
                <span className="sr-only">푼 문제</span>
              </span>
            )}
          </span>
          <span className="mt-1.5 flex items-center gap-3 text-[12px] text-mute sm:hidden">
            <span>
              정답률 <span className="font-mono">{formatPercent(problem.correctRate)}</span>
            </span>
            <span className="flex items-center gap-1">
              <BookmarkIcon aria-hidden className={cx('size-3.5', bookmarked && 'text-ink')} />
              <span className="font-mono">{problem.likes}</span>
            </span>
          </span>
        </span>
        <span className="hidden w-20 text-right font-mono text-[13px] text-ink-2 sm:block">{formatPercent(problem.correctRate)}</span>
        <span className="hidden w-16 items-center justify-end gap-1 font-mono text-[13px] text-mute sm:flex">
          <BookmarkIcon aria-hidden className={cx('size-4', bookmarked ? 'text-ink' : 'text-faint')} />
          {problem.likes}
          {bookmarked && <span className="sr-only">북마크함</span>}
        </span>
        <PiCaretRight aria-hidden className="mt-1 size-4 shrink-0 text-faint group-hover:text-ink-2 sm:mt-0" />
      </Link>
    </li>
  );
}
