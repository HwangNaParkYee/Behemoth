import { useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { PiEye, PiEyeSlash } from 'react-icons/pi';
import { errorMessage } from '../api';
import { useAuth } from '../auth/AuthContext';
import { Button, TextField, toast } from '../components/ui';
import AuthShell from '../features/auth/AuthShell';
import { safeNext } from '../lib/safeNext';
import { useTitle } from '../lib/useTitle';

export default function Login() {
  useTitle('로그인');
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (status === 'authenticated' && !submitting) return <Navigate to={next} replace />;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!memberId.trim() || !password) {
      setError('아이디와 비밀번호를 모두 입력해 주세요.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const me = await login(memberId.trim(), password);
      toast(`반가워요, ${me.username} 님`, { tone: 'success' });
      navigate(next, { replace: true });
    } catch (err) {
      setError(errorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <AuthShell title="로그인" description="문제를 풀고 기록을 남기려면 로그인해 주세요.">
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <TextField
          label="아이디"
          name="username"
          autoComplete="username"
          value={memberId}
          onChange={(e) => setMemberId(e.target.value)}
          autoFocus
        />
        <TextField
          label="비밀번호"
          name="password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          end={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              className="rounded p-1.5 text-faint hover:text-ink-2"
            >
              {showPassword ? <PiEyeSlash className="size-5" /> : <PiEye className="size-5" />}
            </button>
          }
        />
        {error && (
          <p role="alert" className="text-sm text-coral">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" full loading={submitting}>
          로그인
        </Button>
      </form>
      <div className="mt-8 flex items-center gap-4 text-[13px] text-mute">
        <span className="h-px flex-1 bg-line" />
        처음 오셨나요?
        <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="outline" size="lg" full to={`/signup${params.get('next') ? `?next=${encodeURIComponent(next)}` : ''}`} className="mt-4">
        회원가입
      </Button>
      <p className="mt-6 text-center text-[13px] leading-5 text-faint">비밀번호 찾기는 아직 없어요. 잊어버렸다면 운영진에게 알려 주세요.</p>
    </AuthShell>
  );
}
