import { cx } from '../../lib/cx';

const sizes = {
  sm: 'size-7 text-[12px]',
  md: 'size-9 text-sm',
  lg: 'size-16 text-2xl',
};

export default function Avatar({ name = '', size = 'md', className }) {
  const initial = (name.trim()[0] || '?').toUpperCase();
  return (
    <span
      aria-hidden
      className={cx('inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-paper font-semibold text-ink-2', sizes[size], className)}
    >
      {initial}
    </span>
  );
}
