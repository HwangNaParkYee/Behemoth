import { Navigate, useLocation } from 'react-router-dom';
import { Loading } from '../components/ui/Spinner';
import { useAuth } from './AuthContext';

export function loginPath(location) {
  const next = `${location.pathname}${location.search}`;
  return next === '/' ? '/login' : `/login?next=${encodeURIComponent(next)}`;
}

export default function RequireAuth({ children }) {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') return <Loading className="flex-1" />;
  if (status === 'guest') return <Navigate to={loginPath(location)} replace />;
  return children;
}
