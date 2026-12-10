import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';
import { problemNumber } from '../../lib/format';

// 텍스처 문장 카드 아래의 책 표지 자리. 문제 난이도 색에 번호를 적는다.
export default function ProblemCover({ problemId, level, className }) {
  return (
    <span
      aria-hidden
      className={cx(
        'flex h-12 w-10 shrink-0 items-end rounded-sm p-1.5 font-mono text-[10px] leading-none ring-1 ring-inset ring-ink/5',
        levelInfo(level).card,
        className,
      )}
    >
      {problemNumber(problemId)}
    </span>
  );
}
