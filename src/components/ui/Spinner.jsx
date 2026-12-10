import { useEffect, useState } from 'react';
import { cx } from '../../lib/cx';

const FRAMES = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏';

export default function Spinner({ className, label = '불러오는 중' }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setFrame((f) => (f + 1) % FRAMES.length), 80);
    return () => clearInterval(timer);
  }, []);

  return (
    <span role="status" aria-label={label} className={cx('inline-block w-[1ch] font-mono leading-none', className)}>
      {FRAMES[frame]}
    </span>
  );
}

export function Loading({ label = '불러오는 중이에요', className }) {
  return (
    <div className={cx('flex items-center justify-center gap-2 py-16 text-sm text-mute', className)}>
      <Spinner className="text-ink" />
      <span>{label}</span>
    </div>
  );
}
