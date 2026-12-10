import { differenceInSeconds, format, formatDistanceToNowStrict, isValid, parseISO } from 'date-fns';
import { ko } from 'date-fns/locale';

export function toDate(value) {
  if (!value) return null;
  if (value instanceof Date) return isValid(value) ? value : null;
  if (Array.isArray(value)) {
    const [y, m = 1, d = 1, h = 0, mi = 0, s = 0] = value;
    return new Date(y, m - 1, d, h, mi, s);
  }
  const date = typeof value === 'string' ? parseISO(value) : new Date(value);
  return isValid(date) ? date : null;
}

export function timeAgo(value) {
  const date = toDate(value);
  if (!date) return '';
  const seconds = differenceInSeconds(new Date(), date);
  if (seconds < 60) return '방금 전';
  if (seconds < 60 * 60 * 24 * 7) return formatDistanceToNowStrict(date, { locale: ko, addSuffix: true, roundingMethod: 'floor' });
  return format(date, 'yyyy.MM.dd');
}

export function formatDate(value, pattern = 'yyyy.MM.dd') {
  const date = toDate(value);
  return date ? format(date, pattern, { locale: ko }) : '';
}

export function formatNumber(value) {
  return typeof value === 'number' ? value.toLocaleString('ko-KR') : '0';
}

export function formatPercent(value, digits = 1) {
  if (typeof value !== 'number' || Number.isNaN(value)) return '-';
  const fixed = value.toFixed(digits);
  return `${fixed.replace(/\.0+$/, '')}%`;
}

export function problemNumber(id) {
  return String(id ?? '').padStart(3, '0');
}
