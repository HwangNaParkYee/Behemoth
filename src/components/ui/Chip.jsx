import { cx } from '../../lib/cx';

export default function Chip({ selected = false, className, children, ...props }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cx(
        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[13px] transition-colors',
        selected ? 'bg-ink font-medium text-white' : 'border border-edge bg-white text-ink-2 hover:border-ink-2 hover:text-ink',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
