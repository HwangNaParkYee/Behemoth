import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '../components/ui/toast';
import { useAuth } from './AuthContext';

export function useLogout() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);

  const run = useCallback(async () => {
    if (pendingRef.current) return;
    pendingRef.current = true;
    setPending(true);
    await logout();
    toast('로그아웃했어요');
    navigate('/');
    pendingRef.current = false;
    setPending(false);
  }, [logout, navigate]);

  return { logout: run, pending };
}
