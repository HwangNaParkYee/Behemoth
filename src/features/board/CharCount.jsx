import { cx } from '../../lib/cx';
import { TEXT_LIMIT } from '../../lib/limits';
import { charCount } from './board';

export default function CharCount({ value, limit = TEXT_LIMIT, className }) {
  const count = charCount(value);
  return (
    <span className={cx('font-mono text-[12px]', count > limit ? 'text-coral' : 'text-faint', className)}>
      {count}/{limit}
    </span>
  );
}
