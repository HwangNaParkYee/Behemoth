import { useEffect, useState } from 'react';

// 쓰던 답안 스크립트를 문제별로 이 브라우저에만 남겨 둔다. 새로고침해도 잃지 않게.
const keyOf = (problemId) => `cq.draft.${problemId}`;

export function readDraft(problemId) {
  try {
    return localStorage.getItem(keyOf(problemId)) ?? '';
  } catch {
    return '';
  }
}

export function saveDraft(problemId, text) {
  try {
    if (text) localStorage.setItem(keyOf(problemId), text);
    else localStorage.removeItem(keyOf(problemId));
  } catch {
    // 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 화면에만 둔다.
  }
}

export function useDraft(problemId) {
  const [value, setValue] = useState(() => readDraft(problemId));

  useEffect(() => {
    saveDraft(problemId, value);
  }, [problemId, value]);

  return [value, setValue];
}
