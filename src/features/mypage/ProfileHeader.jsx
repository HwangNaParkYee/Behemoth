import { Avatar } from '../../components/ui';
import { cx } from '../../lib/cx';

// font-display(Gabarito)에는 한글이 없어서 영문·숫자로만 된 아이디일 때만 쓴다.
const ASCII_ONLY = /^[\x20-\x7E]+$/;

function nameClass(username) {
  if (!ASCII_ONLY.test(username)) return 'text-[28px] font-bold leading-tight tracking-[-0.01em] sm:text-[32px]';
  const size = username.length > 12 ? 'text-[34px] sm:text-[44px]' : 'text-[44px] sm:text-[56px]';
  return cx('font-display leading-[0.95] tracking-[-0.025em]', size);
}

function Stat({ label, value, last = false }) {
  return (
    <>
      {label} <span className="font-semibold">{value ?? <span className="text-faint">–</span>}</span>
      {!last && <span aria-hidden className="mx-1.5">·</span>}
    </>
  );
}

function StatLine({ stats }) {
  if (stats.error && !stats.data) {
    return (
      <p className="mt-4 text-[14px] text-mute">
        기록을 불러오지 못했어요.{' '}
        <button type="button" onClick={stats.reload} className="font-medium text-ink underline decoration-edge underline-offset-4 hover:decoration-ink">
          다시 불러오기
        </button>
      </p>
    );
  }
  const data = stats.data;
  return (
    <p className="mt-4 text-[15px] text-sky-ink" aria-busy={stats.loading || undefined}>
      <Stat label="푼 문제" value={data?.totalSolved} />
      <Stat label="시도" value={data?.totalTried} />
      <Stat label="제출" value={data?.totalSubmissions} last />
    </p>
  );
}

export default function ProfileHeader({ username, stats }) {
  return (
    <header className="flex items-start justify-between gap-6 border-b border-line pb-10">
      <div className="min-w-0">
        <h1 className={cx('text-ink', nameClass(username))}>{username}</h1>
        <StatLine stats={stats} />
      </div>
      <Avatar name={username} size="lg" />
    </header>
  );
}
