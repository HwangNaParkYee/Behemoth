import { cx } from '../../lib/cx';
import { ART } from './ascii';

export function Ascii({ art = 'empty', className }) {
  return (
    <pre aria-hidden className={cx('select-none font-mono text-[15px] leading-[1.15] text-ink', className)}>
      {ART[art].join('\n')}
    </pre>
  );
}

export default function EmptyState({ art = 'empty', title, children, action, className }) {
  return (
    <div className={cx('flex flex-col items-center px-6 py-16 text-center', className)}>
      <Ascii art={art} />
      <div className="mt-2 h-px w-16 bg-ink" />
      {title && <p className="mt-6 text-[17px] font-semibold text-ink">{title}</p>}
      {children && <div className="mt-2 max-w-sm text-sm leading-6 text-mute">{children}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
