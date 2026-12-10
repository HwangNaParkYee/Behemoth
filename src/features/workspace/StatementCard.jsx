import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';
import { problemNumber } from '../../lib/format';
import RichText from './RichText';

// 텍스처의 문장 카드처럼 난이도 색 블록 위에 지문을 명조로 놓고, 아래에 작게 출처(제목)를 단다.
export default function StatementCard({ problem, className }) {
  const info = levelInfo(problem.level);
  const question = problem.question?.trim();
  return (
    <article aria-label="문제 지문" className={cx('rounded-md px-6 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8', info.card, className)}>
      {question ? (
        <RichText text={question} className="font-serif text-[16.5px] leading-[1.95]" />
      ) : (
        <p className="font-serif text-[20px] leading-[1.6]">{problem.title}</p>
      )}
      <footer className="mt-8 text-[12px] leading-5 opacity-75">
        <p className="font-medium">{problem.title}</p>
        <p>
          <span className="font-mono">#{problemNumber(problem.id)}</span> · {info.label}
        </p>
      </footer>
    </article>
  );
}
