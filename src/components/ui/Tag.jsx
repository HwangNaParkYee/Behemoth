import { cx } from '../../lib/cx';

const tones = {
  neutral: 'bg-oat text-ink-2',
  ink: 'bg-ink text-white',
  lime: 'bg-lime text-ink',
  moss: 'bg-lime/25 text-moss',
  coral: 'bg-coral/10 text-coral',
  butter: 'bg-card-butter text-ink',
  mint: 'bg-card-mint text-ink',
  sky: 'bg-card-sky text-ink',
  slate: 'bg-card-slate text-white',
  outline: 'border border-edge text-ink-2',
};

export default function Tag({ tone = 'neutral', className, children }) {
  return (
    <span className={cx('inline-flex h-6 shrink-0 items-center gap-1 rounded-sm px-2 text-[12px] font-medium', tones[tone], className)}>
      {children}
    </span>
  );
}
