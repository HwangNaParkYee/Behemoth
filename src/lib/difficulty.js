export const LEVELS = [
  { level: 1, label: '쉬움', card: 'bg-card-butter text-ink', tag: 'butter' },
  { level: 2, label: '보통', card: 'bg-card-mint text-ink', tag: 'mint' },
  { level: 3, label: '어려움', card: 'bg-card-sky text-ink', tag: 'sky' },
  { level: 4, label: '매우 어려움', card: 'bg-card-slate text-white', tag: 'slate' },
  { level: 5, label: '전문가', card: 'bg-ink text-paper', tag: 'ink' },
];

const UNKNOWN = { level: 0, label: '난이도 없음', card: 'bg-card-oat text-ink', tag: 'neutral' };

export function levelInfo(level) {
  return LEVELS.find((l) => l.level === Number(level)) ?? UNKNOWN;
}
