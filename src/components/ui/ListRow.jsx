import { Link } from 'react-router-dom';
import { PiCaretRight } from 'react-icons/pi';
import { cx } from '../../lib/cx';

export default function ListRow({ to, onClick, chevron = Boolean(to || onClick), className, children, meta }) {
  const classes = cx(
    'group flex w-full items-center gap-4 border-b border-line py-4 text-left',
    (to || onClick) && 'transition-colors hover:bg-paper/60',
    className,
  );
  const inner = (
    <>
      <div className="min-w-0 flex-1">{children}</div>
      {meta && <div className="shrink-0 text-[13px] text-mute">{meta}</div>}
      {chevron && <PiCaretRight aria-hidden className="size-4 shrink-0 text-faint group-hover:text-ink-2" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {inner}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {inner}
      </button>
    );
  }
  return <div className={classes}>{inner}</div>;
}
