import { useMemo } from 'react';
import { problemsApi, reviewsApi } from '../../api';
import { useProblemIndex } from '../problems/useProblemIndex';
import { toDate } from '../../lib/format';
import { useApi } from '../../lib/useApi';

function oldestFirst(a, b) {
  const diff = (toDate(a.createdAt)?.getTime() ?? 0) - (toDate(b.createdAt)?.getTime() ?? 0);
  return diff || a.id - b.id;
}

// ID만 주는 목록을 공개 문제 목록과 이어 붙인다. 둘 중 하나가 실패하면 탭 전체를 오류로 본다.
function joinIds(ids, problems, byId, { newestFirst = false, sort } = {}) {
  let items;
  if (ids.data && problems.data) {
    items = [...new Set(ids.data)].map((id) => byId.get(id)).filter(Boolean);
    if (newestFirst) items.reverse();
    if (sort) items.sort(sort);
  }
  return {
    items,
    error: items ? null : ids.error || problems.error,
    count: items?.length ?? (ids.data ? new Set(ids.data).size : undefined),
    reload: () => {
      if (!ids.data) ids.reload();
      if (!problems.data) problems.reload();
    },
  };
}

export function useMyPageData() {
  const stats = useApi(() => reviewsApi.myStats(), []);
  const activity = useApi(() => reviewsApi.activity(), []);
  const problems = useProblemIndex();
  const liked = useApi(() => problemsApi.likedIds(), []);
  const solved = useApi(() => reviewsApi.solvedIds(), []);
  const unsolved = useApi(() => reviewsApi.unsolvedIds(), []);
  const created = useApi(() => problemsApi.mine(), []);
  const submissions = useApi(() => reviewsApi.mine(), []);

  const { byId } = problems;

  const ordered = useMemo(() => [...(submissions.data ?? [])].sort(oldestFirst), [submissions.data]);

  // 문제마다 몇 번 냈는지, 몇 번째에 처음 맞혔는지, 마지막으로 낸 때를 모은다.
  const history = useMemo(() => {
    const map = new Map();
    for (const submission of ordered) {
      const entry = map.get(submission.problemId) ?? { count: 0, solvedOn: null, last: null };
      entry.count += 1;
      entry.last = toDate(submission.createdAt) ?? entry.last;
      if (submission.correct && !entry.solvedOn) entry.solvedOn = entry.count;
      map.set(submission.problemId, entry);
    }
    return map;
  }, [ordered]);

  const createdItems = useMemo(
    () => (created.data ? [...created.data].sort((a, b) => b.id - a.id).map((p) => ({ ...p, ...byId.get(p.id) })) : undefined),
    [created.data, byId],
  );

  const submissionItems = useMemo(() => (submissions.data ? [...ordered].reverse() : undefined), [submissions.data, ordered]);

  return {
    stats,
    activity,
    problems,
    byId,
    history,
    // 좋아요 기록은 쌓인 순서(대개 PK 순)로 오므로 뒤집어서 최근에 담은 것부터 보여 준다.
    bookmarks: joinIds(liked, problems, byId, { newestFirst: true }),
    solved: joinIds(solved, problems, byId, { sort: (a, b) => a.id - b.id }),
    // 다시 볼 문제는 할 일 목록에 가까워서 최근에 붙잡았던 문제부터 보여 준다.
    retry: joinIds(unsolved, problems, byId, {
      sort: (a, b) => (history.get(b.id)?.last?.getTime() ?? 0) - (history.get(a.id)?.last?.getTime() ?? 0) || a.id - b.id,
    }),
    created: { items: createdItems, error: created.data ? null : created.error, count: createdItems?.length, reload: created.reload },
    submissions: {
      items: submissionItems,
      error: submissions.data ? null : submissions.error,
      count: submissionItems?.length,
      reload: submissions.reload,
    },
  };
}
