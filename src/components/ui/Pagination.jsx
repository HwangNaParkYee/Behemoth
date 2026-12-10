import { PiCaretLeft, PiCaretRight } from 'react-icons/pi';
import { cx } from '../../lib/cx';

function pageWindow(current, total, size = 5) {
  const start = Math.max(0, Math.min(current - Math.floor(size / 2), total - size));
  return Array.from({ length: Math.min(size, total) }, (_, i) => start + i);
}

export default function Pagination({ page, totalPages, onChange, className }) {
  if (!totalPages || totalPages <= 1) return null;
  const pages = pageWindow(page, totalPages);
  const arrow = 'flex size-9 items-center justify-center rounded-md text-ink-2 hover:bg-oat disabled:pointer-events-none disabled:text-faint';

  return (
    <nav aria-label="페이지" className={cx('flex items-center justify-center gap-1 font-mono text-sm', className)}>
      <button type="button" className={arrow} onClick={() => onChange(page - 1)} disabled={page <= 0} aria-label="이전 페이지">
        <PiCaretLeft />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={cx('flex h-9 min-w-9 items-center justify-center rounded-md px-2', p === page ? 'bg-ink text-white' : 'text-ink-2 hover:bg-oat')}
        >
          {p + 1}
        </button>
      ))}
      <button type="button" className={arrow} onClick={() => onChange(page + 1)} disabled={page >= totalPages - 1} aria-label="다음 페이지">
        <PiCaretRight />
      </button>
    </nav>
  );
}
