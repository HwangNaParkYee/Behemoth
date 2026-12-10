import { Link } from 'react-router-dom';
import { cx } from '../../lib/cx';

export default function Wordmark({ className, to = '/' }) {
  return (
    <Link to={to} aria-label="cli quest 홈" className={cx('font-display leading-none tracking-[-0.02em] text-ink', className)}>
      cli quest<span className="text-lime">.</span>
    </Link>
  );
}
