import { useState } from 'react';
import { commentsApi } from '../../api';
import { Avatar, Button, TextArea } from '../../components/ui';
import { isSubmitShortcut, isTooLong, saveErrorMessage, TOO_LONG_HINT } from './board';
import CharCount from './CharCount';

export default function CommentForm({ articleId, username, asker = false, onCreated }) {
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e?.preventDefault();
    const text = content.trim();
    if (!text || saving) return;
    setSaving(true);
    setError('');
    try {
      const created = await commentsApi.create(articleId, text);
      onCreated({
        ...created,
        author: created.author ?? username,
        createdAt: created.createdAt ?? new Date().toISOString(),
        likes: 0,
        liked: false,
      });
      setContent('');
    } catch (err) {
      setError(saveErrorMessage(err, { 댓글: content }));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex gap-3 pt-6">
      <span className="mt-1 hidden sm:block">
        <Avatar name={username} />
      </span>
      <div className="min-w-0 flex-1">
        <TextArea
          aria-label="댓글"
          rows={3}
          placeholder={asker ? '답을 보고 알게 된 것이나 해결한 방법을 남겨 주세요.' : '아는 만큼 답해 주세요. 명령어는 그대로 붙여 넣어도 돼요.'}
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError('');
          }}
          onKeyDown={(e) => {
            if (isSubmitShortcut(e)) submit(e);
          }}
          error={error || undefined}
          hint={isTooLong(content) ? TOO_LONG_HINT : undefined}
        />
        <div className="mt-3 flex items-center justify-end gap-3">
          <CharCount value={content} />
          <Button type="submit" size="sm" loading={saving} disabled={!content.trim()}>
            댓글 달기
          </Button>
        </div>
      </div>
    </form>
  );
}
