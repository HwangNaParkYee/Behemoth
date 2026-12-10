import { useMemo } from 'react';
import { problemsApi, reviewsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import HeroPanel from '../features/home/HeroPanel';
import { Activity, CreateBanner, Discover, Hero } from '../features/home/HomeSections';
import { toDate } from '../lib/format';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const DAY = 24 * 60 * 60 * 1000;

function pickFeatured(problems) {
  const byLikes = [...problems].sort((a, b) => b.likes - a.likes);
  const picked = [];
  for (const problem of byLikes) {
    if (picked.length === 3) break;
    if (!picked.some((p) => p.level === problem.level)) picked.push(problem);
  }
  for (const problem of byLikes) {
    if (picked.length === 3) break;
    if (!picked.includes(problem)) picked.push(problem);
  }
  return picked;
}

export default function Home() {
  useTitle(null);
  const { status, user } = useAuth();
  const authenticated = status === 'authenticated';
  const problems = useApi(() => problemsApi.list(), []);
  const reviews = useApi(() => reviewsApi.all(), []);

  const featuredIds = useMemo(() => (problems.data ? pickFeatured(problems.data).map((p) => p.id) : []), [problems.data]);
  const details = useApi(() => Promise.all(featuredIds.map((id) => problemsApi.detail(id))), [featuredIds.join(','), authenticated], {
    enabled: authenticated && featuredIds.length > 0,
  });

  const featured = useMemo(() => {
    if (!problems.data) return [];
    const base = featuredIds.map((id) => problems.data.find((p) => p.id === id)).filter(Boolean);
    if (!authenticated || !details.data) return base;
    return base.map((p) => details.data.find((d) => d.id === p.id) ?? p);
  }, [problems.data, featuredIds, authenticated, details.data]);

  const activity = useMemo(() => {
    if (!reviews.data) return null;
    const sorted = [...reviews.data].sort((a, b) => (toDate(b.createdAt)?.getTime() ?? 0) - (toDate(a.createdAt)?.getTime() ?? 0));
    const since = Date.now() - 30 * DAY;
    const counts = new Map();
    for (const review of sorted) {
      if ((toDate(review.createdAt)?.getTime() ?? 0) < since) break;
      counts.set(review.problemId, (counts.get(review.problemId) ?? 0) + 1);
    }
    const popular = [...counts.entries()]
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    return { recent: sorted.slice(0, 6), popular, total: sorted.length, correct: sorted.filter((r) => r.correct).length };
  }, [reviews.data]);

  const titleOf = (id) => problems.data?.find((p) => p.id === id)?.title ?? `문제 ${id}`;
  const counts = problems.data && activity ? { problems: problems.data.length, submissions: activity.total, correct: activity.correct } : null;

  return (
    <>
      <Hero
        authenticated={authenticated}
        counts={counts}
        panel={
          status === 'loading' ? null : (
            <HeroPanel
              authenticated={authenticated}
              username={user?.username}
              problems={problems.data}
              reviews={reviews.data}
              className="mt-10 md:mt-0"
            />
          )
        }
      />
      <Discover problems={featured} />
      {activity && problems.data && <Activity popular={activity.popular} recent={activity.recent} titleOf={titleOf} />}
      <CreateBanner />
    </>
  );
}
