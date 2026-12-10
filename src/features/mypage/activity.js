import { differenceInCalendarDays, format, parseISO } from 'date-fns';

const dayKey = (date) => format(date, 'yyyy-MM-dd');

function runLength(run) {
  return differenceInCalendarDays(run.end, run.start) + 1;
}

// 서버는 제출이 있었던 날만 [{ date: 'YYYY-MM-DD', count }]로 준다(날짜 오름차순, 전체 기간).
export function summarizeActivity(rows, today = new Date()) {
  const counts = new Map();
  for (const row of rows ?? []) {
    const key = typeof row?.date === 'string' ? row.date.slice(0, 10) : null;
    const count = Number(row?.count) || 0;
    if (key && count > 0) counts.set(key, (counts.get(key) ?? 0) + count);
  }

  const runs = [];
  let run = null;
  for (const key of [...counts.keys()].sort()) {
    const day = parseISO(key);
    if (run && differenceInCalendarDays(day, run.end) === 1) {
      run.end = day;
    } else {
      run = { start: day, end: day };
      runs.push(run);
    }
  }

  // 오늘 아직 안 풀었어도 어제까지 이어졌으면 끊긴 게 아니다.
  const last = runs[runs.length - 1];
  const current = last && differenceInCalendarDays(today, last.end) <= 1 ? runLength(last) : 0;

  const years = new Set([today.getFullYear()]);
  for (const key of counts.keys()) years.add(Number(key.slice(0, 4)));

  return { counts, runs, current, years: [...years].filter(Boolean).sort((a, b) => b - a) };
}

// 해를 넘겨 이어진 연속 기록은 걸친 두 해 모두에서 전체 길이로 센다.
export function yearSummary(activity, year) {
  let total = 0;
  for (const [key, count] of activity.counts) {
    if (key.startsWith(`${year}-`)) total += count;
  }
  const first = new Date(year, 0, 1);
  const last = new Date(year, 11, 31);
  let longest = 0;
  for (const run of activity.runs) {
    if (run.start <= last && run.end >= first) longest = Math.max(longest, runLength(run));
  }
  return { total, longest };
}

// 라이브러리가 날짜 차이를 밀리초로 나눠 칸을 고르기 때문에, 서머타임이 있는 곳에서도 밀리지 않게 정오로 둔다.
export function yearValues(activity, year, today = new Date()) {
  const todayKey = dayKey(today);
  const values = [];
  for (let day = new Date(year, 0, 1, 12); day.getFullYear() === year; day = new Date(year, day.getMonth(), day.getDate() + 1, 12)) {
    const key = dayKey(day);
    values.push({ date: day, count: activity.counts.get(key) ?? 0, future: key > todayKey });
  }
  return values;
}

export function heatLevel(count) {
  if (count >= 7) return 4;
  if (count >= 4) return 3;
  if (count >= 2) return 2;
  return count > 0 ? 1 : 0;
}

export function weekColumns(year) {
  const first = new Date(year, 0, 1);
  const last = new Date(year, 11, 31);
  const days = differenceInCalendarDays(last, first) + 1;
  return Math.ceil((first.getDay() + days + (6 - last.getDay())) / 7);
}
