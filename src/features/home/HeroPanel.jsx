import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { reviewsApi } from '../../api';
import Button from '../../components/ui/Button';
import { Loading } from '../../components/ui/Spinner';
import { cx } from '../../lib/cx';
import { levelInfo } from '../../lib/difficulty';
import { formatDate, formatPercent, problemNumber, toDate } from '../../lib/format';
import { useApi } from '../../lib/useApi';
import { heatLevel, summarizeActivity } from '../mypage/activity';
import DifficultyTag from '../problems/DifficultyTag';

const HEAT = ['bg-heat-0', 'bg-heat-1', 'bg-heat-2', 'bg-heat-3', 'bg-heat-4'];
const DAYS = 14;

function dayKey(date) {
  return formatDate(date, 'yyyy-MM-dd');
}

function lastDays(count, today = new Date()) {
  return Array.from({ length: count }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - (count - 1 - i)));
}

function Card({ children, className }) {
  return (
    <div className="relative">
      <pre aria-hidden className="absolute -top-[36px] right-10 select-none font-mono text-[15px] leading-[1.15] text-ink">
        {'(\\_/)\n( ._.)'}
      </pre>
      <section className={cx('relative rounded-md bg-white p-6 sm:p-7', className)}>{children}</section>
    </div>
  );
}

function RecentDays({ counts }) {
  const days = lastDays(DAYS);
  const today = counts.get(dayKey(days[days.length - 1])) ?? 0;
  return (
    <div>
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="font-medium text-ink">최근 2주</span>
        <span className="text-mute">{today ? `오늘 ${today}번 제출했어요` : '오늘은 아직 제출이 없어요'}</span>
      </div>
      <ol className="mt-2.5 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5">
        {days.map((day) => {
          const count = counts.get(dayKey(day)) ?? 0;
          const label = `${formatDate(day, 'M월 d일')} · ${count ? `${count}번 제출` : '제출 없음'}`;
          return <li key={dayKey(day)} title={label} aria-label={label} className={cx('aspect-square rounded-[4px]', HEAT[heatLevel(count)])} />;
        })}
      </ol>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-faint">
        <span>{formatDate(days[0], 'M.d')}</span>
        <span>오늘</span>
      </div>
    </div>
  );
}

function ProblemLines({ title, items, more }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="font-medium text-ink">{title}</span>
        {more && (
          <Link to={more} className="text-mute hover:text-ink">
            전체 보기
          </Link>
        )}
      </div>
      <ul className="mt-1.5">
        {items.map((problem) => (
          <li key={problem.id} className="flex items-center gap-3 border-b border-line py-2.5 last:border-b-0">
            <span className="font-mono text-[12px] text-mute">#{problemNumber(problem.id)}</span>
            <Link to={`/problem/${problem.id}`} className="min-w-0 flex-1 truncate text-[14.5px] text-ink hover:underline">
              {problem.title}
            </Link>
            <DifficultyTag level={problem.level} className="hidden sm:inline-flex" />
            <Button variant="outline" size="sm" to={`/problem/${problem.id}`}>
              열기
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 다시 볼 문제는 마지막으로 낸 때가 최근인 것부터, 없으면 아직 안 열어 본 문제 중 쉬운 것부터 보여 준다.
function pickNext({ problems, solvedIds, unsolvedIds, mine }) {
  const byId = new Map(problems.map((p) => [p.id, p]));
  const lastTried = new Map();
  for (const review of mine) {
    const time = toDate(review.createdAt)?.getTime() ?? 0;
    if (time > (lastTried.get(review.problemId) ?? 0)) lastTried.set(review.problemId, time);
  }
  const retry = [...new Set(unsolvedIds)]
    .map((id) => byId.get(id))
    .filter(Boolean)
    .sort((a, b) => (lastTried.get(b.id) ?? 0) - (lastTried.get(a.id) ?? 0));
  if (retry.length) return { title: '이어서 풀기', items: retry.slice(0, 3), more: '/mypage?tab=retry' };

  const seen = new Set([...solvedIds, ...unsolvedIds]);
  const fresh = problems.filter((p) => !seen.has(p.id)).sort((a, b) => a.level - b.level || a.id - b.id);
  return { title: seen.size ? '다음에 풀어 볼 문제' : '쉬운 문제부터', items: fresh.slice(0, 3), more: '/problems' };
}

function MyRecord({ username, problems }) {
  const stats = useApi(() => reviewsApi.myStats(), []);
  const activity = useApi(() => reviewsApi.activity(), []);
  const solved = useApi(() => reviewsApi.solvedIds(), []);
  const unsolved = useApi(() => reviewsApi.unsolvedIds(), []);
  const mine = useApi(() => reviewsApi.mine(), []);

  const summary = useMemo(() => (activity.data ? summarizeActivity(activity.data) : null), [activity.data]);
  const next = useMemo(() => {
    if (!problems || !solved.data || !unsolved.data || !mine.data) return null;
    return pickNext({ problems, solvedIds: solved.data, unsolvedIds: unsolved.data, mine: mine.data });
  }, [problems, solved.data, unsolved.data, mine.data]);

  const failed = [stats, activity, solved, unsolved, mine].some((q) => q.error);
  const ready = stats.data && summary && next;

  return (
    <Card>
      <h2 className="text-[22px] font-bold leading-tight tracking-[-0.01em] text-ink">{username} 님, 다시 오셨네요</h2>
      {stats.data && (
        <p className="mt-2 text-[14px] text-sky-ink">
          {summary?.current ? (
            <>
              지금 <b className="font-semibold">{summary.current}</b>일 연속 ·{' '}
            </>
          ) : null}
          푼 문제 <b className="font-semibold">{stats.data.totalSolved}</b> · 제출 <b className="font-semibold">{stats.data.totalSubmissions}</b>
        </p>
      )}
      {ready ? (
        <div className="mt-6 space-y-6">
          <RecentDays counts={summary.counts} />
          {next.items.length ? (
            <ProblemLines {...next} />
          ) : (
            <p className="text-[14px] text-ink-2">올라와 있는 문제를 전부 맞혔어요. 새 문제를 직접 만들어 볼까요?</p>
          )}
        </div>
      ) : failed ? (
        <p className="mt-6 text-[14px] leading-6 text-mute">
          기록을 불러오지 못했어요.{' '}
          <Link to="/mypage" className="text-ink underline underline-offset-2">
            마이페이지
          </Link>
          에서 다시 볼 수 있어요.
        </p>
      ) : (
        <Loading className="py-12" label="기록을 불러오는 중이에요" />
      )}
    </Card>
  );
}

// 날짜마다 같은 문제가 나오도록 날짜 문자열로 고른다. 처음 오는 사람을 생각해 어려움까지만 고른다.
function todaysProblem(problems, today = new Date()) {
  if (!problems?.length) return null;
  const pool = problems.filter((p) => p.level <= 3);
  const list = (pool.length ? pool : problems).slice().sort((a, b) => a.id - b.id);
  const key = dayKey(today);
  let hash = 0;
  for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return list[hash % list.length];
}

function TodayProblem({ problems, reviews }) {
  const problem = useMemo(() => todaysProblem(problems), [problems]);
  const solvers = useMemo(() => {
    if (!problem || !reviews) return null;
    const key = dayKey(new Date());
    const people = new Set(reviews.filter((r) => r.problemId === problem.id && r.correct && dayKey(toDate(r.createdAt) ?? 0) === key).map((r) => r.author));
    return people.size;
  }, [problem, reviews]);

  if (!problem) {
    return (
      <Card>
        <Loading className="py-16" label="문제를 불러오는 중이에요" />
      </Card>
    );
  }

  const info = levelInfo(problem.level);
  return (
    <Card>
      <div className="flex items-baseline justify-between text-[13px]">
        <span className="font-medium text-ink">오늘의 문제</span>
        <span className="text-mute">{formatDate(new Date(), 'M월 d일 EEEE')}</span>
      </div>
      <Link to={`/problem/${problem.id}`} className={cx('mt-4 block rounded-md p-6 transition-[filter] duration-150 hover:brightness-[0.97]', info.card)}>
        <p className="text-[12px] opacity-70">
          <span className="font-mono">#{problemNumber(problem.id)}</span> · {info.label}
        </p>
        <h2 className="mt-3 text-[22px] font-bold leading-[1.4] tracking-[-0.02em]">{problem.title}</h2>
        <p className="mt-6 text-[13px] opacity-75">
          정답률 {formatPercent(problem.correctRate)} · {solvers ? `오늘 ${solvers}명이 풀었어요` : `북마크 ${problem.likes}`}
        </p>
      </Link>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button to={`/problem/${problem.id}`}>바로 풀기</Button>
        <Button variant="outline" to="/problems">
          다른 문제 보기
        </Button>
      </div>
      <p className="mt-5 text-[13px] leading-5 text-mute">로그인하면 이 자리에 내 연속 기록과 이어서 풀 문제가 보여요.</p>
    </Card>
  );
}

export default function HeroPanel({ authenticated, username, problems, reviews, className }) {
  return (
    <div className={className}>
      {authenticated ? <MyRecord username={username} problems={problems} /> : <TodayProblem problems={problems} reviews={reviews} />}
    </div>
  );
}
