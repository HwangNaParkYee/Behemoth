import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { PiCheckCircleFill } from 'react-icons/pi';
import { authApi, errorMessage } from '../api';
import { useAuth } from '../auth/AuthContext';
import { Button, TextField, toast } from '../components/ui';
import AuthShell from '../features/auth/AuthShell';
import { cx } from '../lib/cx';
import { PASSWORD_RULES, passwordValid } from '../lib/password';
import { safeNext } from '../lib/safeNext';
import { useTitle } from '../lib/useTitle';

const ID_PATTERN = /^[A-Za-z0-9._-]{3,20}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};
  if (!ID_PATTERN.test(form.memberId)) errors.memberId = '영문, 숫자, 점(.), 밑줄(_), 하이픈(-)으로 3–20자를 써 주세요.';
  if (!passwordValid(form.password)) errors.password = '아래 조건을 모두 맞춰 주세요.';
  if (form.password && form.confirm !== form.password) errors.confirm = '비밀번호가 서로 달라요.';
  if (!form.name.trim()) errors.name = '이름을 적어 주세요.';
  if (form.email && !EMAIL_PATTERN.test(form.email)) errors.email = '이메일 주소 형식을 확인해 주세요.';
  return errors;
}

export default function SignUp() {
  useTitle('회원가입');
  const { status, login } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [form, setForm] = useState({ memberId: '', password: '', confirm: '', name: '', email: '', schoolName: '' });
  const [touched, setTouched] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (status === 'authenticated' && !submitting) return <Navigate to={next} replace />;

  const errors = validate(form);
  const shown = touched ? errors : {};
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    setServerError('');
    if (Object.keys(errors).length) return;
    setSubmitting(true);
    try {
      await authApi.signUp({ ...form, memberId: form.memberId.trim(), name: form.name.trim() });
    } catch (err) {
      setServerError(err.code === 'A-409206' ? '이미 쓰고 있는 아이디나 이메일이에요. 다른 걸로 바꿔 주세요.' : errorMessage(err));
      setSubmitting(false);
      return;
    }
    try {
      await login(form.memberId.trim(), form.password);
      toast('가입을 마쳤어요. 첫 문제부터 열어 볼까요?', { tone: 'success' });
      navigate(next === '/' ? '/problems' : next, { replace: true });
    } catch {
      toast('가입을 마쳤어요. 로그인해 주세요.', { tone: 'success' });
      navigate('/login', { replace: true });
    }
  };

  return (
    <AuthShell title="회원가입" description="아이디와 비밀번호만 있으면 바로 시작할 수 있어요.">
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <TextField
          label="아이디"
          name="username"
          autoComplete="username"
          value={form.memberId}
          onChange={set('memberId')}
          error={shown.memberId}
          hint="로그인할 때 쓰고, 질문과 제출 기록에 이 이름으로 보여요."
          autoFocus
        />
        <div>
          <TextField
            label="비밀번호"
            name="new-password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set('password')}
            error={shown.password}
          />
          <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2" aria-label="비밀번호 조건">
            {PASSWORD_RULES.map((rule) => {
              const ok = rule.test(form.password);
              return (
                <li key={rule.id} className={cx('flex items-center gap-1.5 text-[13px]', ok ? 'text-ink-2' : 'text-faint')}>
                  <PiCheckCircleFill aria-hidden className={cx('size-4 shrink-0', ok ? 'text-moss' : 'text-edge')} />
                  {rule.label}
                  <span className="sr-only">{ok ? '충족' : '미충족'}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <TextField
          label="비밀번호 확인"
          name="confirm-password"
          type="password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={set('confirm')}
          error={shown.confirm}
        />
        <TextField label="이름" name="name" autoComplete="name" value={form.name} onChange={set('name')} error={shown.name} hint="다른 사람에게는 보이지 않아요." />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <TextField
            label="이메일"
            trailing={<span className="text-[12px] text-faint">선택</span>}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
            error={shown.email}
          />
          <TextField
            label="학교"
            trailing={<span className="text-[12px] text-faint">선택</span>}
            name="school"
            autoComplete="organization"
            value={form.schoolName}
            onChange={set('schoolName')}
          />
        </div>
        {serverError && (
          <p role="alert" className="text-sm text-coral">
            {serverError}
          </p>
        )}
        <Button type="submit" size="lg" full loading={submitting}>
          가입하기
        </Button>
      </form>
      <p className="mt-6 text-center text-[13px] text-mute">
        이미 계정이 있다면{' '}
        <Link to={`/login${params.get('next') ? `?next=${encodeURIComponent(next)}` : ''}`} className="font-medium text-ink underline underline-offset-2">
          로그인
        </Link>
      </p>
    </AuthShell>
  );
}
