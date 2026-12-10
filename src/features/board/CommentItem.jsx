import { useEffect, useRef, useState } from 'react';
import { commentsApi, errorMessage } from '../../api';
import { Avatar, Button, Tag, TextArea, toast } from '../../components/ui';
import { formatDate, timeAgo } from '../../lib/format';
import { isEdited, isSubmitShortcut, isTooLong, saveErrorMessage, TOO_LONG_HINT } from './board';
import CharCount from './CharCount';
import LikeButton from './LikeButton';

export default function CommentItem({ comment, mine, byAsker, onPatch, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [liking, setLiking] = useState(false);
  const textRef = useRef(null);
  const editButtonRef = useRef(null);
  const wasEditing = useRef(false);

  useEffect(() => {
    if (editing) {
      const el = textRef.current;
      el?.focus();
      el?.setSelectionRange(el.value.length, el.value.length);
    } else if (wasEditing.current) {
      editButtonRef.current?.focus();
    }
    wasEditing.current = editing;
  }, [editing]);

  const startEdit = () => {
    setDraft(comment.content);
    setError('');
    setEditing(true);
  };

  const save = async (e) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || saving) return;
    if (text === comment.content) {
      setEditing(false);
      return;
    }
    setSaving(true);
    setError('');
    try {
      const updated = await commentsApi.update(comment.id, text);
      // 서버가 돌려주는 수정 시각은 바뀌기 전 값이라, 화면에서는 지금 시각을 쓴다.
      onPatch(comment.id, { content: updated.content || text, updatedAt: new Date().toISOString() });
      setEditing(false);
    } catch (err) {
      setError(saveErrorMessage(err, { 댓글: draft }));
    } finally {
      setSaving(false);
    }
  };

  const toggleLike = async () => {
    if (comment.liked === undefined) return;
    if (liking) return;
    const base = comment.likes - (comment.liked ? 1 : 0);
    const guess = !comment.liked;
    onPatch(comment.id, { liked: guess, likes: base + (guess ? 1 : 0) });
    setLiking(true);
    try {
      const liked = await commentsApi.toggleLike(comment.id);
      onPatch(comment.id, { liked, likes: base + (liked ? 1 : 0) });
    } catch (err) {
      onPatch(comment.id, { liked: comment.liked, likes: comment.likes });
      toast(errorMessage(err), { tone: 'error' });
    } finally {
      setLiking(false);
    }
  };

  return (
    <li className="flex gap-3 border-b border-line py-5">
      <Avatar name={comment.author ?? ''} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[14px] font-semibold text-ink">{comment.author}</span>
          {byAsker && <Tag tone="outline">질문자</Tag>}
          <time dateTime={comment.createdAt} title={formatDate(comment.createdAt, 'yyyy.MM.dd HH:mm')} className="text-[12px] text-mute">
            {timeAgo(comment.createdAt)}
          </time>
          {isEdited(comment) && <span className="text-[12px] text-faint">(수정됨)</span>}
        </div>

        {editing ? (
          <form onSubmit={save} className="mt-2">
            <TextArea
              ref={textRef}
              aria-label="댓글 고치기"
              rows={3}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError('');
              }}
              onKeyDown={(e) => {
                if (isSubmitShortcut(e)) save(e);
                else if (e.key === 'Escape' && !saving) setEditing(false);
              }}
              error={error || undefined}
              hint={isTooLong(draft) ? TOO_LONG_HINT : undefined}
            />
            <div className="mt-3 flex items-center justify-end gap-2">
              <CharCount value={draft} className="mr-1" />
              <Button variant="ghost" size="sm" onClick={() => setEditing(false)} disabled={saving}>
                취소
              </Button>
              <Button type="submit" size="sm" loading={saving} disabled={!draft.trim()}>
                저장하기
              </Button>
            </div>
          </form>
        ) : (
          <>
            <p className="mt-1.5 whitespace-pre-wrap text-[15px] leading-7 text-ink">{comment.content}</p>
            <div className="mt-1.5 flex items-center gap-4 text-[13px]">
              <LikeButton compact liked={comment.liked} count={comment.likes} onClick={toggleLike} busy={liking || comment.liked === undefined} />
              {mine && (
                <>
                  <button ref={editButtonRef} type="button" onClick={startEdit} className="text-mute transition-colors hover:text-ink">
                    수정
                  </button>
                  <button type="button" onClick={() => onDelete(comment)} className="text-mute transition-colors hover:text-coral">
                    삭제
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
    </li>
  );
}
