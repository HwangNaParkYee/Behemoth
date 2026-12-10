import { PiHeart, PiHeartFill } from 'react-icons/pi';
import { cx } from '../../lib/cx';

// 텍스처의 켜진 아이콘처럼 라임으로 채우고 잉크 선을 그 위에 겹친다.
export function HeartIcon({ filled = false, className }) {
  return (
    <span aria-hidden className={cx('relative inline-block shrink-0', className)}>
      {filled && <PiHeartFill className="absolute inset-0 size-full text-lime" />}
      <PiHeart className={cx('absolute inset-0 size-full', filled && 'text-ink')} />
    </span>
  );
}

// 요청 중에도 disabled로 바꾸지 않는다. 포커스가 사라지면 키보드로 다시 누르기 어렵다. 중복 요청은 부르는 쪽에서 막는다.
export default function LikeButton({ liked, count, onClick, busy = false, compact = false }) {
  const label = `좋아요 ${count}개`;

  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={Boolean(liked)}
        aria-busy={busy || undefined}
        aria-label={label}
        className={cx(
          '-ml-1 inline-flex h-7 items-center gap-1 rounded-full px-1 transition-colors',
          liked ? 'text-ink' : 'text-mute hover:text-ink',
        )}
      >
        <HeartIcon filled={liked} className="size-4" />
        <span className="font-mono text-[12px]">{count}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={Boolean(liked)}
      aria-busy={busy || undefined}
      aria-label={label}
      className={cx(
        'inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-[14px] transition-colors',
        liked ? 'border-ink text-ink' : 'border-edge text-ink-2 hover:border-ink-2 hover:text-ink',
      )}
    >
      <HeartIcon filled={liked} className="size-[18px]" />
      좋아요
      <span className="font-mono text-[13px]">{count}</span>
    </button>
  );
}
