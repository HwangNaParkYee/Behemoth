import { Link } from 'react-router-dom';
import { cx } from '../../lib/cx';
import Spinner from './Spinner';

const variants = {
  solid: 'bg-ink text-white hover:bg-black disabled:bg-faint',
  lime: 'bg-lime text-ink hover:bg-lime-deep disabled:bg-oat disabled:text-faint',
  outline: 'border border-edge bg-white text-ink hover:bg-paper disabled:bg-white disabled:text-faint',
  ghost: 'text-ink-2 hover:bg-oat hover:text-ink disabled:text-faint',
  danger: 'text-coral hover:bg-coral/10 disabled:text-faint',
  destructive: 'bg-coral text-white hover:bg-[#ef4848] disabled:bg-faint',
  dark: 'border border-white/20 text-white/90 hover:bg-white/10 disabled:text-white/40',
};

const sizes = {
  sm: 'h-8 gap-1.5 px-3 text-[13px]',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-5 text-[15px]',
};

export default function Button({
  variant = 'solid',
  size = 'md',
  pill = false,
  full = false,
  loading = false,
  to,
  href,
  type = 'button',
  className,
  disabled,
  children,
  ...props
}) {
  const classes = cx(
    'inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-medium transition-colors disabled:cursor-not-allowed',
    pill ? 'rounded-full' : 'rounded-md',
    full && 'w-full',
    variants[variant],
    sizes[size],
    className,
  );

  const content = loading ? (
    <>
      <Spinner className="text-current" label="처리하는 중" />
      {children}
    </>
  ) : (
    children
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={cx(classes, loading && 'pointer-events-none')}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
}
