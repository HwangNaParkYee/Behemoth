import { cx } from '../../lib/cx';

export default function Tabs({ items, value, onChange, className }) {
  return (
    <div role="tablist" className={cx('flex gap-6 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={cx(
              'relative -mb-px flex shrink-0 items-baseline gap-1.5 border-b-2 pb-3 pt-1 text-[15px] transition-colors',
              active ? 'border-ink font-semibold text-ink' : 'border-transparent text-mute hover:text-ink-2',
            )}
          >
            {item.label}
            {item.count !== undefined && item.count !== null && (
              <span className={cx('font-mono text-[12px]', active ? 'text-ink-2' : 'text-faint')}>{item.count.toLocaleString()}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
