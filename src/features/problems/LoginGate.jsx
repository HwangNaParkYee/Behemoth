import { useLocation } from 'react-router-dom';
import { loginPath } from '../../auth/RequireAuth';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

export default function LoginGate({ title = '로그인하면 볼 수 있어요', children, className }) {
  const location = useLocation();
  return (
    <EmptyState
      art="locked"
      title={title}
      className={className}
      action={
        <div className="flex gap-2">
          <Button to={loginPath(location)}>로그인</Button>
          <Button variant="outline" to="/signup">
            회원가입
          </Button>
        </div>
      }
    >
      {children}
    </EmptyState>
  );
}
