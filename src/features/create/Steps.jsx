import { cx } from '../../lib/cx';

export default function Steps({ items, className }) {
  return (
    <ol className={cx('grid gap-x-6 gap-y-5 sm:grid-cols-3', className)}>
      {items.map((item, i) => (
        <li key={item.title} className="border-t border-ink/10 pt-3">
          <span className="font-mono text-[12px] text-mute">{String(i + 1).padStart(2, '0')}</span>
          <p className="mt-1.5 text-[15px] font-semibold text-ink">{item.title}</p>
          <p className="mt-1 text-[13px] leading-5 text-ink-2">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
