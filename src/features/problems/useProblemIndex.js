import { useMemo } from 'react';
import { problemsApi } from '../../api';
import { useApi } from '../../lib/useApi';

// 문제 번호만 있는 목록에 공개 문제 목록(캐시됨)으로 제목과 난이도를 붙인다.
export function useProblemIndex() {
  const { data, loading, error, reload } = useApi(() => problemsApi.list(), []);
  const byId = useMemo(() => new Map((data ?? []).map((p) => [p.id, p])), [data]);
  return { data, problems: data, byId, loading, error, reload };
}
