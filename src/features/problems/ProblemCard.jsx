import { Link } from 'react-router-dom';
import { levelInfo } from '../../lib/difficulty';
import { cx } from '../../lib/cx';
import { formatPercent, problemNumber } from '../../lib/format';

export default function ProblemCard({ problem, to, className, footer }) {
  const info = levelInfo(problem.level);
  const body = problem.question ? (
    <p className="line-clamp-5 font-serif text-[16px] leading-[1.85]">{problem.question}</p>
  ) : (
    <p className="font-serif text-[21px] leading-[1.6]">{problem.title}</p>
  );

  const content = (
    <>
      <div className="flex items-center justify-between text-[12px] opacity-70">
        <span className="font-mono">#{problemNumber(problem.id)}</span>
        <span>{info.label}</span>
      </div>
      <div className="mt-5">{body}</div>
      <div className="mt-auto pt-8 text-[12px] leading-5 opacity-75">
        {problem.question && <p className="font-medium">{problem.title}</p>}
        {footer ?? (
          <p>
            정답률 {formatPercent(problem.correctRate)} · 북마크 {problem.likes}
          </p>
        )}
      </div>
    </>
  );

  const classes = cx('flex min-h-60 flex-col rounded-md p-6 transition-[filter] duration-150', info.card, to && 'hover:brightness-[0.97]', className);

  return to ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <article className={classes}>{content}</article>
  );
}
