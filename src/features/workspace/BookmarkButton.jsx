import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PiBookmarkSimple, PiBookmarkSimpleFill } from 'react-icons/pi';
import { errorMessage, problemsApi } from '../../api';
import { useAuth } from '../../auth/AuthContext';
import { loginPath } from '../../auth/RequireAuth';
import { Button, toast } from '../../components/ui';
import { useApi } from '../../lib/useApi';

async function loadBookmark(problemId) {
  const [liked, count] = await Promise.all([problemsApi.liked(problemId), problemsApi.likeCount(problemId)]);
  return { liked, count: Number(count) || 0 };
}

export default function BookmarkButton({ problemId, fallbackCount = 0 }) {
  const { status } = useAuth();
  const location = useLocation();
  const authed = status === 'authenticated';
  const state = useApi(() => loadBookmark(problemId), [problemId], { enabled: authed });
  const [pending, setPending] = useState(false);

  const liked = authed && Boolean(state.data?.liked);
  const count = authed && state.data ? state.data.count : fallbackCount;
  const label = (
    <>
      {liked ? <PiBookmarkSimpleFill aria-hidden className="size-4" /> : <PiBookmarkSimple aria-hidden className="size-4" />}
      북마크
      <span className="font-mono">{count}</span>
    </>
  );

  if (!authed) {
    return (
      <Button variant="outline" size="sm" pill to={loginPath(location)} title="로그인하면 북마크할 수 있어요">
        {label}
      </Button>
    );
  }

  const toggle = async () => {
    if (pending) return;
    if (!state.data) {
      state.reload();
      return;
    }
    const before = state.data;
    setPending(true);
    state.setData({ liked: !before.liked, count: Math.max(0, before.count + (before.liked ? -1 : 1)) });
    try {
      const nowLiked = await problemsApi.toggleLike(problemId);
      const delta = nowLiked === before.liked ? 0 : nowLiked ? 1 : -1;
      state.setData({ liked: nowLiked, count: Math.max(0, before.count + delta) });
      problemsApi.invalidateList();
      toast(nowLiked ? '북마크에 담았어요' : '북마크에서 뺐어요', { tone: nowLiked ? 'success' : 'default' });
    } catch (err) {
      state.setData(before);
      toast(errorMessage(err), { tone: 'error' });
    } finally {
      setPending(false);
    }
  };

  return (
    <Button variant={liked ? 'lime' : 'outline'} size="sm" pill onClick={toggle} aria-pressed={liked} disabled={!state.data && !state.error}>
      {label}
    </Button>
  );
}
