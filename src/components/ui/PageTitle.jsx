import { cx } from '../../lib/cx';

export default function PageTitle({ title, children, aside, className }) {
  return (
    <header className={cx('flex flex-wrap items-end justify-between gap-x-8 gap-y-5', className)}>
      <div className="min-w-0">
        <h1 className="font-display text-[44px] leading-[0.95] tracking-[-0.025em] text-ink sm:text-[56px]">
          {title}
          <span className="text-lime">.</span>
        </h1>
        {children && <p className="mt-4 text-[15px] leading-6 text-ink-2">{children}</p>}
      </div>
      {aside && <div className="flex shrink-0 items-center gap-2">{aside}</div>}
    </header>
  );
}
