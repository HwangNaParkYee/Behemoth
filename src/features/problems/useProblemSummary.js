import { problemsApi } from '../../api';
import { useApi } from '../../lib/useApi';

// 목록은 60초 동안 캐시하므로, 방금 만들어진 문제가 없으면 한 번만 새로 받아 본다.
export async function listWith(problemId) {
  const list = await problemsApi.list();
  if (list.some((p) => p.id === Number(problemId))) return list;
  return problemsApi.list({ force: true });
}

export function useProblemSummary(problemId) {
  const { data, loading, error, reload } = useApi(() => listWith(problemId), [problemId]);
  const problem = data?.find((p) => p.id === Number(problemId)) ?? null;
  return { problem, loading, error, reload, notFound: Boolean(data) && !problem };
}
