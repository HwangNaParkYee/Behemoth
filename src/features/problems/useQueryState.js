import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

// 목록 화면의 검색어·필터·페이지를 주소에 담아 둔다. 기본값과 같은 값은 주소에서 뺀다.
// defaults는 렌더마다 새로 만들지 말고 모듈 상수로 넘긴다.
export function useQueryState(defaults) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(() => {
    const out = {};
    for (const [key, fallback] of Object.entries(defaults)) out[key] = params.get(key) ?? fallback;
    return out;
  }, [params, defaults]);

  const update = useCallback(
    (patch, { push = false } = {}) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            if (value === undefined || value === null || value === '' || String(value) === String(defaults[key])) next.delete(key);
            else next.set(key, String(value));
          }
          return next;
        },
        { replace: !push },
      );
    },
    [setParams, defaults],
  );

  return [values, update];
}

export function pageIndex(raw, totalPages) {
  const page = Number.parseInt(raw, 10);
  if (!Number.isFinite(page) || page < 1) return 0;
  return Math.min(page - 1, Math.max(0, totalPages - 1));
}

export function pageSlice(items, page, size) {
  return items.slice(page * size, page * size + size);
}

// 페이지를 넘기면 목록 머리로 올려 준다. 고정 헤더(64px)에 가리지 않게 여유를 둔다.
export function scrollToList(element) {
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 96;
  if (window.scrollY > top) window.scrollTo({ top });
}
