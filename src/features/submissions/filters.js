import { toDate } from '../../lib/format';

export const RESULT_OPTIONS = [
  { value: 'all', label: '전체' },
  { value: 'correct', label: '정답' },
  { value: 'wrong', label: '오답' },
];

export function newestFirst(items) {
  return items
    .map((item) => ({ item, time: toDate(item.createdAt)?.getTime() ?? 0 }))
    .sort((a, b) => b.time - a.time || b.item.id - a.item.id)
    .map(({ item }) => item);
}

export function matchesResult(submission, result, username) {
  if (result === 'correct') return submission.correct;
  if (result === 'wrong') return !submission.correct;
  if (result === 'mine') return Boolean(username) && submission.author === username;
  return true;
}

export function countResults(items, username) {
  const counts = { all: items.length, correct: 0, wrong: 0, mine: 0 };
  for (const s of items) {
    if (s.correct) counts.correct += 1;
    else counts.wrong += 1;
    if (username && s.author === username) counts.mine += 1;
  }
  return counts;
}

// 답안을 한 줄로 줄여 미리 보기로 쓴다.
export function scriptLines(answer) {
  return (answer ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}
