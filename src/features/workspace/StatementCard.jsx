import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';
import { problemNumber } from '../../lib/format';
import RichText from './RichText';

// 난이도 색 블록 위에 지문을 놓는다. 제목은 위쪽 머리글에 이미 있어서 여기엔 번호와 난이도만 단다.
export default function StatementCard({ problem, className }) {
  const info = levelInfo(problem.level);
  const question = problem.question?.trim();
  return (
    <article aria-label="문제 지문" className={cx('rounded-md px-6 pb-7 pt-6 sm:px-8', info.card, className)}>
      <p className="text-[12px] opacity-70">
        <span className="font-mono">#{problemNumber(problem.id)}</span> · {info.label}
      </p>
      {question ? (
        <RichText text={question} className="mt-4 text-[16px] leading-[1.85]" />
      ) : (
        <p className="mt-4 text-[18px] font-bold leading-[1.5]">{problem.title}</p>
      )}
    </article>
  );
}
