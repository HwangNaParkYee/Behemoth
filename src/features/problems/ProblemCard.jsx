import { Link } from 'react-router-dom';
import { levelInfo } from '../../lib/difficulty';
import { cx } from '../../lib/cx';
import { formatPercent, problemNumber } from '../../lib/format';

export default function ProblemCard({ problem, to, className, footer }) {
  const info = levelInfo(problem.level);

  const content = (
    <>
      <div className="flex items-center justify-between text-[12px] opacity-70">
        <span className="font-mono">#{problemNumber(problem.id)}</span>
        <span>{info.label}</span>
      </div>
      <h3 className="mt-4 text-[20px] font-bold leading-[1.4] tracking-[-0.02em]">{problem.title}</h3>
      {problem.question && <p className="mt-2.5 line-clamp-3 text-[14px] leading-6 opacity-80">{problem.question}</p>}
      <div className="mt-auto pt-6 text-[13px] opacity-75">
        {footer ?? (
          <p>
            정답률 {formatPercent(problem.correctRate)} · 북마크 {problem.likes}
          </p>
        )}
      </div>
    </>
  );

  const classes = cx('flex flex-col rounded-md p-6 transition-[filter] duration-150', problem.question ? 'min-h-52' : 'min-h-40', info.card, to && 'hover:brightness-[0.97]', className);

  return to ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <article className={classes}>{content}</article>
  );
}
