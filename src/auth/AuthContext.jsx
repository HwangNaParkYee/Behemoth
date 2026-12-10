import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { authApi } from '../api';
import { clearSession, getAccessToken, maybeSignedIn, onSessionChange, reissue, setAccessToken } from '../api/session';
import { toast } from '../components/ui/toast';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const statusRef = useRef(status);
  statusRef.current = status;

  const loadMe = useCallback(async () => {
    const me = await authApi.me();
    setUser({ username: me.username });
    setStatus('authenticated');
    return me;
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!getAccessToken()) {
          if (!maybeSignedIn()) throw new Error('guest');
          const token = await reissue();
          if (!token) throw new Error('guest');
        }
        if (!cancelled) await loadMe();
      } catch {
        if (!cancelled) {
          setUser(null);
          setStatus('guest');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadMe]);

  useEffect(
    () =>
      onSessionChange((event) => {
        if (event.type !== 'cleared') return;
        const wasAuthenticated = statusRef.current === 'authenticated';
        setUser(null);
        setStatus('guest');
        if (wasAuthenticated && event.reason === 'expired') toast('로그인이 만료됐어요. 다시 로그인해 주세요.');
        if (wasAuthenticated && event.reason === 'logout-elsewhere') toast('다른 탭에서 로그아웃했어요.');
      }),
    [],
  );

  const login = useCallback(
    async (memberId, password) => {
      const { accessToken } = await authApi.login(memberId, password);
      setAccessToken(accessToken);
      return loadMe();
    },
    [loadMe],
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // 토큰이 이미 만료됐어도 이 브라우저에서는 로그아웃 상태로 만든다.
    }
    clearSession({ reason: 'logout' });
  }, []);

  const value = useMemo(() => ({ user, status, login, logout, reload: loadMe }), [user, status, login, logout, loadMe]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
