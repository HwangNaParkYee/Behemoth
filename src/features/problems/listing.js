export const SORTS = [
  { value: 'number', label: '번호순' },
  { value: 'rate-desc', label: '정답률 높은 순' },
  { value: 'rate-asc', label: '정답률 낮은 순' },
  { value: 'likes', label: '북마크 많은 순' },
];

const byId = (a, b) => a.id - b.id;

const comparators = {
  number: byId,
  'rate-desc': (a, b) => b.correctRate - a.correctRate || byId(a, b),
  'rate-asc': (a, b) => a.correctRate - b.correctRate || byId(a, b),
  likes: (a, b) => b.likes - a.likes || byId(a, b),
};

export function sortProblems(problems, sort) {
  return [...problems].sort(comparators[sort] ?? byId);
}

// "12", "#12", "012"처럼 숫자만 넣으면 문제 번호로 본다.
export function queryNumber(query) {
  const digits = query.trim().replace(/^#/, '');
  return /^\d+$/.test(digits) ? Number(digits) : null;
}

export function matchesQuery(problem, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (problem.id === queryNumber(q)) return true;
  return problem.title.toLowerCase().includes(q);
}

export function nextProblem(problems, id) {
  if (!problems?.length) return null;
  return [...problems].sort(byId).find((p) => p.id > id) ?? null;
}
