import { commentsApi, errorMessage } from '../../api';
import { toDate } from '../../lib/format';
import { TEXT_LIMIT } from '../../lib/limits';
import { queryNumber } from '../problems/listing';

export const PAGE_SIZE = 20;

export const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'mine', label: '내 질문' },
  { value: 'unanswered', label: '답변 없는 질문' },
];

export const SORTS = [
  { value: 'recent', label: '최신순' },
  { value: 'likes', label: '좋아요 많은 순' },
  { value: 'comments', label: '댓글 많은 순' },
];

const time = (value) => toDate(value)?.getTime() ?? 0;

// 글에는 작성 시각이 없어서, 화면에 보이는 수정 시각으로 줄을 세운다.
const byRecent = (a, b) => time(b.updatedAt) - time(a.updatedAt) || b.id - a.id;

const COMPARE = {
  recent: byRecent,
  likes: (a, b) => b.likes - a.likes || byRecent(a, b),
  comments: (a, b) => (b.comments ?? 0) - (a.comments ?? 0) || byRecent(a, b),
};

export function sortArticles(list, sort) {
  return [...list].sort(COMPARE[sort] ?? byRecent);
}

export function filterArticles(list, filter, username) {
  if (filter === 'mine') return list.filter((a) => a.author === username);
  if (filter === 'unanswered') return list.filter((a) => !a.comments);
  return list;
}

// 숫자는 문제 번호로 찾고, 나머지는 제목·작성자·문제 제목에서 찾는다.
export function matchArticle(article, problem, query) {
  const q = query.trim().toLowerCase();
  if (!q || q === '#') return true;
  if (article.problemId === queryNumber(q)) return true;
  return [article.title, article.author, problem?.title].some((text) => String(text ?? '').toLowerCase().includes(q));
}

// 글 번호가 숫자가 아니면 서버가 FAIL-400을 돌려주므로, 없는 글과 같게 본다.
export const isMissingArticle = (error) => ['B-40401', 'FAIL-400'].includes(error?.code);

export function isEdited({ createdAt, updatedAt }) {
  const created = time(createdAt);
  const updated = time(updatedAt);
  return Boolean(created && updated && updated - created > 1000);
}

export async function loadComments(articleId) {
  const list = await commentsApi.list(articleId);
  return list.sort((a, b) => time(a.createdAt) - time(b.createdAt) || a.id - b.id);
}

// 댓글마다 확인 요청을 따로 보내야 해서, 목록을 먼저 보여 주고 좋아요 상태는 뒤에서 채운다.
export async function loadCommentLikes(ids) {
  const entries = await Promise.all(ids.map(async (id) => [id, await commentsApi.liked(id).catch(() => undefined)]));
  return new Map(entries);
}

export function charCount(value) {
  return Array.from(value ?? '').length;
}

export function isTooLong(value) {
  return charCount(value) > TEXT_LIMIT;
}

// Ctrl/⌘ + Enter로 보낸다. 한글을 조합하는 중의 키 입력은 건너뛴다.
export const isSubmitShortcut = (e) => e.key === 'Enter' && (e.metaKey || e.ctrlKey) && !e.nativeEvent.isComposing;

export const TOO_LONG_HINT = `${TEXT_LIMIT}자를 넘으면 저장되지 않을 수 있어요. 조금 줄여 주세요.`;

// 서버는 긴 글을 받으면 이유 없이 500을 돌려준다. fields는 { 화면에 보일 이름: 값 }.
export function saveErrorMessage(error, fields) {
  if (error?.code !== 'FAIL-500') return errorMessage(error);
  const long = Object.entries(fields)
    .filter(([, value]) => isTooLong(value))
    .map(([label]) => label);
  if (long.length) return `${long.join(', ')} 글자 수가 ${TEXT_LIMIT}자를 넘어서 저장하지 못한 것 같아요. 줄인 뒤 다시 시도해 주세요.`;
  return '저장하지 못했어요. 글이 너무 길면 이럴 때가 있어요. 조금 줄여서 다시 시도해 주세요.';
}
