import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { articlesApi, errorMessage, problemsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Avatar, Button, ConfirmDialog, Loading, toast } from '../components/ui';
import { isMissingArticle, loadCommentLikes, loadComments } from '../features/board/board';
import CodeBlock from '../features/board/CodeBlock';
import CommentSection from '../features/board/CommentSection';
import LikeButton from '../features/board/LikeButton';
import ProblemAside, { ProblemRow } from '../features/board/QuestionProblem';
import { QuestionLoadError, QuestionMissing } from '../features/board/QuestionStates';
import { useProblemIndex } from '../features/problems/useProblemIndex';
import LoginGate from '../features/problems/LoginGate';
import { formatDate, problemNumber, timeAgo } from '../lib/format';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

function QuestionThread({ rawId, user }) {
  const valid = /^\d+$/.test(rawId);
  const id = Number(rawId);
  const navigate = useNavigate();
  const articleQuery = useApi(() => articlesApi.get(id), [id], { enabled: valid });
  const likedQuery = useApi(() => articlesApi.liked(id).catch(() => false), [id], { enabled: valid });
  const commentsQuery = useApi(() => loadComments(id), [id], { enabled: valid });
  const commentIds = commentsQuery.data?.filter((c) => c.liked === undefined).map((c) => c.id).join(',') ?? '';
  const { setData: setComments } = commentsQuery;
  useEffect(() => {
    if (!commentIds) return undefined;
    let cancelled = false;
    loadCommentLikes(commentIds.split(',').map(Number)).then((likes) => {
      if (cancelled) return;
      setComments((list) => list?.map((c) => (c.liked === undefined && likes.has(c.id) ? { ...c, liked: likes.get(c.id) } : c)));
    });
    return () => {
      cancelled = true;
    };
  }, [commentIds, setComments]);
  const { byId } = useProblemIndex();
  const article = articleQuery.data;
  const problemId = article?.problemId;
  const detailQuery = useApi(() => problemsApi.detail(problemId), [problemId], { enabled: Boolean(problemId) });
  const [liking, setLiking] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const missing = !valid || isMissingArticle(articleQuery.error);
  useTitle(article?.title ?? (missing ? '없는 질문' : '질문'));

  if (missing) return <QuestionMissing />;
  if (articleQuery.error && !article) return <QuestionLoadError error={articleQuery.error} onRetry={articleQuery.reload} />;
  if (!article) return <Loading className="flex-1" />;

  const mine = article.author === user.username;
  const liked = likedQuery.data;
  const problem = detailQuery.data ?? byId.get(problemId) ?? null;
  const problemPending = detailQuery.data === undefined && !detailQuery.error;

  const toggleLike = async () => {
    if (liking || liked === undefined) return;
    // 좋아요 API는 바뀐 상태를 돌려주지 않아서, 내 좋아요를 뺀 수에서 다시 센다.
    const base = article.likes - (liked ? 1 : 0);
    const next = !liked;
    likedQuery.setData(next);
    articleQuery.setData((a) => ({ ...a, likes: base + (next ? 1 : 0) }));
    setLiking(true);
    try {
      await articlesApi.toggleLike(id);
      // 토글 응답에 결과가 없고 처음 확인이 틀렸을 수도 있어서, 실제 상태와 수를 다시 읽어 맞춘다.
      const [actual, fresh] = await Promise.all([articlesApi.liked(id), articlesApi.get(id)]).catch(() => [next, null]);
      likedQuery.setData(actual);
      if (fresh) articleQuery.setData((a) => ({ ...a, likes: fresh.likes }));
    } catch (err) {
      likedQuery.setData(liked);
      articleQuery.setData((a) => ({ ...a, likes: base + (liked ? 1 : 0) }));
      toast(errorMessage(err), { tone: 'error' });
    } finally {
      setLiking(false);
    }
  };

  const remove = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await articlesApi.remove(id);
      toast('질문을 삭제했어요');
      navigate('/questions', { replace: true });
    } catch (err) {
      setDeleteError(errorMessage(err, '질문을 지우지 못했어요. 댓글이나 좋아요가 달린 질문은 지워지지 않을 수 있어요. 대신 내용을 고쳐 둘 수 있어요.'));
      setDeleting(false);
    }
  };

  return (
    <Container className="py-10 sm:py-14">
      <div className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <article>
            <nav aria-label="위치" className="flex items-center gap-2 font-mono text-[13px] text-mute">
              <Link to="/questions" className="hover:text-ink">
                questions
              </Link>
              <span aria-hidden>/</span>
              <Link to={`/problem/${problemId}/questions`} className="hover:text-ink">
                #{problemNumber(problemId)}
              </Link>
            </nav>
            <h1 className="mt-3 text-[26px] font-bold leading-[1.35] tracking-[-0.01em] text-ink sm:text-[28px]">{article.title}</h1>
            <div className="mt-5 flex items-center gap-3">
              <Avatar name={article.author ?? ''} />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-5 text-ink">{article.author}</p>
                <time
                  dateTime={article.updatedAt}
                  title={formatDate(article.updatedAt, 'yyyy.MM.dd HH:mm')}
                  className="mt-0.5 block text-[12px] leading-4 text-mute"
                >
                  {timeAgo(article.updatedAt)}
                </time>
              </div>
            </div>

            <div className="mt-6 rounded-md bg-oat p-6 sm:p-7">
              <p className="whitespace-pre-wrap text-[16px] leading-8 text-ink">{article.content}</p>
              {article.code && <CodeBlock className="mt-6" code={article.code} />}
              <div className="mt-6 border-t border-line pt-5 lg:hidden">
                <ProblemRow problemId={problemId} problem={problem} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <LikeButton liked={liked} count={article.likes} onClick={toggleLike} busy={liking || liked === undefined} />
              {mine && (
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" to={`/questions/${id}/edit`}>
                    수정하기
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setDeleteError('');
                      setConfirming(true);
                    }}
                  >
                    삭제하기
                  </Button>
                </div>
              )}
            </div>
          </article>

          <CommentSection
            className="mt-14"
            articleId={id}
            asker={article.author}
            username={user.username}
            comments={commentsQuery.data}
            error={commentsQuery.error}
            onRetry={commentsQuery.reload}
            onAdd={(comment) => commentsQuery.setData((list) => [...(list ?? []), { ...comment, liked: false }])}
            onPatch={(commentId, patch) => commentsQuery.setData((list) => list?.map((c) => (c.id === commentId ? { ...c, ...patch } : c)))}
            onRemove={(commentId) => commentsQuery.setData((list) => list?.filter((c) => c.id !== commentId))}
          />
        </div>

        <ProblemAside problemId={problemId} problem={problem} pending={problemPending} />
      </div>

      <ConfirmDialog
        open={confirming}
        onClose={() => setConfirming(false)}
        onConfirm={remove}
        title="질문을 삭제할까요?"
        tone="danger"
        confirmLabel="삭제"
        loading={deleting}
      >
        <p>삭제한 질문은 되돌릴 수 없어요.</p>
        {deleteError && (
          <p role="alert" className="mt-3 text-[14px] leading-6 text-coral">
            {deleteError}
          </p>
        )}
      </ConfirmDialog>
    </Container>
  );
}

function GuestView() {
  useTitle('질문');
  return (
    <Container className="py-16">
      <LoginGate title="로그인하면 질문을 볼 수 있어요">질문과 댓글은 로그인한 사람에게만 보여요.</LoginGate>
    </Container>
  );
}

export default function QuestionDetail() {
  const { questionId } = useParams();
  const { user, status } = useAuth();

  if (status === 'loading') return <Loading className="flex-1" />;
  if (status === 'guest') return <GuestView />;
  return <QuestionThread key={questionId} rawId={questionId} user={user} />;
}
