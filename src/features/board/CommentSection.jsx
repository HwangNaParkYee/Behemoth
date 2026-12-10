import { useState } from 'react';
import { commentsApi, errorMessage } from '../../api';
import { Button, ConfirmDialog, Loading, toast } from '../../components/ui';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';

export default function CommentSection({ articleId, asker, username, comments, error, onRetry, onAdd, onPatch, onRemove, className }) {
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const isAsker = username === asker;

  const askDelete = (comment) => {
    setDeleteError('');
    setTarget(comment);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    setDeleteError('');
    try {
      await commentsApi.remove(target.id);
      onRemove(target.id);
      setTarget(null);
      toast('댓글을 삭제했어요');
    } catch (err) {
      setDeleteError(errorMessage(err, '댓글을 지우지 못했어요. 좋아요가 달린 댓글은 지워지지 않을 수 있어요.'));
    } finally {
      setDeleting(false);
    }
  };

  let body;
  if (error && !comments) {
    body = (
      <div className="flex flex-wrap items-center justify-between gap-3 py-8">
        <div>
          <p className="text-[15px] font-medium text-ink">댓글을 불러오지 못했어요</p>
          <p className="mt-1 text-[14px] text-mute">{errorMessage(error)}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onRetry}>
          다시 불러오기
        </Button>
      </div>
    );
  } else if (!comments) {
    body = <Loading label="댓글을 불러오는 중이에요" />;
  } else if (!comments.length) {
    body = (
      <p className="py-10 text-center text-[14px] leading-6 text-mute">
        {isAsker ? '아직 댓글이 없어요. 답이 달리면 여기에 보여요.' : '아직 댓글이 없어요. 풀어 봤다면 어떻게 했는지 남겨 주세요.'}
      </p>
    );
  } else {
    body = (
      <ul>
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            mine={comment.author === username}
            byAsker={comment.author === asker}
            onPatch={onPatch}
            onDelete={askDelete}
          />
        ))}
      </ul>
    );
  }

  return (
    <section aria-labelledby="comments-title" className={className}>
      <h2 id="comments-title" className="flex items-baseline gap-2 text-[18px] font-semibold text-ink">
        댓글
        {comments && <span className="font-mono text-[14px] font-normal text-mute">{comments.length}</span>}
      </h2>
      <div className="mt-4 border-t border-line">{body}</div>
      {comments && <CommentForm articleId={articleId} username={username} asker={isAsker} onCreated={onAdd} />}

      <ConfirmDialog
        open={Boolean(target)}
        onClose={() => setTarget(null)}
        onConfirm={confirmDelete}
        title="댓글을 삭제할까요?"
        tone="danger"
        confirmLabel="삭제"
        loading={deleting}
      >
        <p>삭제한 댓글은 되돌릴 수 없어요.</p>
        {deleteError && (
          <p role="alert" className="mt-3 text-[14px] leading-6 text-coral">
            {deleteError}
          </p>
        )}
      </ConfirmDialog>
    </section>
  );
}
