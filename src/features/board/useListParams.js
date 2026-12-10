import { useCallback, useMemo } from 'react';
import { pageIndex, useQueryState } from '../problems/useQueryState';
import { FILTERS, SORTS } from './board';

const DEFAULTS = { q: '', filter: 'all', sort: 'recent', page: '1' };

const pick = (value, options) => (options.some((o) => o.value === value) ? value : options[0].value);

// 목록 상태를 주소에 담아 두면, 질문을 읽고 뒤로 왔을 때 보던 페이지와 검색어가 그대로 남는다.
export function useListParams() {
  const [values, setValues] = useQueryState(DEFAULTS);

  const state = useMemo(
    () => ({ q: values.q, filter: pick(values.filter, FILTERS), sort: pick(values.sort, SORTS), page: pageIndex(values.page, Infinity) }),
    [values],
  );

  // 검색어나 필터가 바뀌면 첫 페이지부터 다시 본다.
  const update = useCallback((patch) => setValues('page' in patch ? { ...patch, page: patch.page + 1 } : { ...patch, page: 1 }), [setValues]);

  return [state, update];
}
