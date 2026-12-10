import { api } from './client';

export { ApiError, errorMessage } from './client';

const LIST_TTL = 60_000;
let problemListCache = null;

function toProblem(raw) {
  return {
    id: raw.problemId,
    title: raw.title ?? '',
    level: raw.lv ?? raw.level ?? 0,
    likes: raw.likes ?? 0,
    correctRate: raw.correct ?? raw.correctRate ?? 0,
    question: raw.question ?? null,
    hint: raw.hint ?? null,
  };
}

function toReview(raw) {
  return {
    id: raw.id,
    problemId: raw.problemId,
    author: raw.memberId,
    answer: raw.answer ?? null,
    createdAt: raw.createDate,
    correct: raw.isRight === 1,
  };
}

function toArticle(raw) {
  return {
    id: raw.id ?? raw.articleId,
    problemId: raw.problemId,
    title: raw.title ?? '',
    content: raw.content ?? '',
    code: raw.code ?? null,
    author: raw.memberId ?? raw.memberName,
    likes: raw.likes ?? 0,
    comments: raw.commentsNumber ?? raw.commentNumbers ?? null,
    updatedAt: raw.updateDate,
  };
}

function toComment(raw) {
  return {
    id: raw.id,
    articleId: raw.articleId,
    author: raw.memberId,
    content: raw.content ?? '',
    createdAt: raw.createDate ?? raw.createdAt,
    updatedAt: raw.updateDate ?? raw.updatedAt,
    likes: raw.likeCount ?? 0,
  };
}

export const authApi = {
  signUp: ({ memberId, password, name, email, schoolName }) =>
    api.post('/signUp', { memberId, password, name, email: email || null, schoolName: schoolName || null }, { auth: false }),
  login: (memberId, password) => api.post('/login', { memberId, password }, { auth: false, credentials: 'include' }),
  logout: () => api.post('/logout', undefined, { credentials: 'include' }),
  me: () => api.get('/me'),
};

export const problemsApi = {
  list({ force = false } = {}) {
    if (!force && problemListCache && Date.now() - problemListCache.at < LIST_TTL) return problemListCache.promise;
    const promise = api.get('/public/findByAllProblem', { auth: false }).then((rows) => rows.map(toProblem));
    problemListCache = { at: Date.now(), promise };
    promise.catch(() => {
      problemListCache = null;
    });
    return promise;
  },
  invalidateList() {
    problemListCache = null;
  },
  detail: (id) => api.get(`/findProblem/${id}`).then(toProblem),
  mine: () => api.get('/findMyProblem').then((rows) => rows.map(toProblem)),
  stats: (id) => api.get(`/reviews/problem-statistics/${id}`, { auth: false }),
  start: (id) => api.post(`/startProblem/${id}`),
  stop: ({ keepalive = false } = {}) => api.delete('/stopProblem', { keepalive }),
  run: (problemId, answer) => api.post('/runProblem', { problemId: Number(problemId), answer }),
  submit: (problemId, answer) => api.post('/submitProblem', { problemId: Number(problemId), answer }).then((result) => result === '맞았습니다!!'),
  toggleLike: (id) => api.post(`/problem_likes/${id}`).then((result) => result === 'Favorite added.'),
  liked: (id) => api.get(`/problem_likes/likeCheck/${id}`).then(Boolean),
  likeCount: (id) => api.get(`/problem_likes/count/${id}`),
  likedIds: () => api.get('/problem_likes/user-liked').then((rows) => rows.map((r) => r.problemId)),
};

export const generationApi = {
  request: (prompt, level) => api.post('/savePromptProblem', { prompt, level: Number(level) }).then((d) => d.taskId),
  status: (taskId) => api.get(`/problem-generations/${taskId}`),
  confirm: (taskId) => api.post(`/problem-generations/${taskId}/confirm`).then((d) => d.problemId),
  discard: (taskId) => api.delete(`/problem-generations/${taskId}`),
};

export const reviewsApi = {
  all: () => api.get('/reviews/all', { auth: false }).then((rows) => rows.map(toReview)),
  byProblem: (problemId) => api.get(`/reviews/problem/${problemId}`, { auth: false }).then((rows) => rows.map(toReview)),
  mineByProblem: (problemId) => api.get(`/reviews/problem_member/${problemId}`).then((rows) => rows.map(toReview)),
  mine: () => api.get('/reviews/member').then((rows) => rows.map(toReview)),
  detail: (id) => api.get(`/reviews/detail/${id}`).then(toReview),
  solvedIds: () => api.get('/reviews/my-page/solved-problems').then((rows) => rows.map((r) => r.problemId)),
  unsolvedIds: () => api.get('/reviews/my-page/wrong-problems').then((rows) => rows.map((r) => r.problemId)),
  activity: () => api.get('/reviews/my-page/activity-history'),
  myStats: () => api.get('/reviews/my-page/statistics'),
};

export const articlesApi = {
  list: () => api.get('/article/findByAll').then((rows) => rows.map(toArticle)),
  byProblem: (problemId) => api.get(`/article/findByProblemId/${problemId}`).then((rows) => rows.map(toArticle)),
  get: (id) => api.get(`/article/get/${id}`).then(toArticle),
  create: ({ problemId, title, content, code }) =>
    api.post('/article/save', { problemId: Number(problemId), title, content, code: code || null }),
  update: (id, { title, content, code }) => api.put(`/article/update/${id}`, { title, content, code: code || null }),
  remove: (id) => api.delete(`/article/delete/${id}`),
  toggleLike: (id) => api.post(`/article/likeUp/${id}`),
  liked: (id) => api.get(`/article/likeCheck/${id}`).then(Boolean),
};

export const commentsApi = {
  list: (articleId) => api.get(`/comments/article/${articleId}`, { auth: false }).then((rows) => rows.map(toComment)),
  create: (articleId, content) => api.post('/comments/save', { articleId: Number(articleId), content }).then(toComment),
  update: (id, content) => api.put(`/comments/update/${id}`, { content }).then(toComment),
  remove: (id) => api.delete(`/comments/delete/${id}`),
  toggleLike: (id) => api.post(`/comments_likes/${id}`).then(Boolean),
  // 서버의 likeCheck는 반대로 응답한다(true = 아직 안 누름).
  liked: (id) => api.get(`/comments_likes/likeCheck/${id}`).then((notLiked) => !notLiked),
};
