import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PiList, PiX } from 'react-icons/pi';
import { useAuth } from '../../auth/AuthContext';
import { useLogout } from '../../auth/useLogout';
import { cx } from '../../lib/cx';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Wordmark from '../ui/Wordmark';
import Container from './Container';

const links = [
  { to: '/problems', label: '문제' },
  { to: '/questions', label: '질문' },
  { to: '/submissions', label: '제출 현황' },
  { to: '/problem-create', label: '문제 만들기' },
];

function useOutsideClose(open, close) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) close();
    };
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);
  return ref;
}

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm text-ink-2 hover:bg-oat"
      >
        <Avatar name={user.username} size="sm" />
        <span className="max-w-32 truncate">{user.username}</span>
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-md border border-line bg-white py-1 shadow-float">
          <Link role="menuitem" to="/mypage" onClick={() => setOpen(false)} className="block px-4 py-2.5 text-sm text-ink hover:bg-paper">
            마이페이지
          </Link>
          <button role="menuitem" type="button" onClick={onLogout} className="block w-full px-4 py-2.5 text-left text-sm text-coral hover:bg-paper">
            로그아웃
          </button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { user, status } = useAuth();
  const { logout: onLogout } = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const loginTo = { pathname: '/login', search: location.pathname === '/' ? '' : `?next=${encodeURIComponent(location.pathname + location.search)}` };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-16 items-center gap-10">
        <Wordmark className="text-[24px]" />
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cx('relative py-1 text-[15px] transition-colors', isActive ? 'font-semibold text-ink' : 'text-ink-2 hover:text-ink')
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && <span aria-hidden className="absolute -bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-lime" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          {status === 'authenticated' && user ? (
            <UserMenu user={user} onLogout={onLogout} />
          ) : status === 'guest' ? (
            <>
              <Button variant="ghost" size="sm" to={loginTo}>
                로그인
              </Button>
              <Button size="sm" pill to="/signup">
                회원가입
              </Button>
            </>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={menuOpen}
          className="-mr-2 ml-auto rounded-md p-2 text-ink md:hidden"
        >
          {menuOpen ? <PiX className="size-6" /> : <PiList className="size-6" />}
        </button>
      </Container>
      {menuOpen && (
        <div className="border-t border-line bg-white md:hidden">
          <Container className="py-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => cx('block border-b border-line py-3.5 text-[16px]', isActive ? 'font-semibold text-ink' : 'text-ink-2')}
              >
                {link.label}
              </NavLink>
            ))}
            {status === 'authenticated' && user ? (
              <>
                <NavLink to="/mypage" className="block border-b border-line py-3.5 text-[16px] text-ink-2">
                  마이페이지 <span className="text-mute">· {user.username}</span>
                </NavLink>
                <button type="button" onClick={onLogout} className="block w-full py-3.5 text-left text-[16px] text-coral">
                  로그아웃
                </button>
              </>
            ) : (
              <div className="flex gap-2 py-4">
                <Button variant="outline" full to={loginTo}>
                  로그인
                </Button>
                <Button full to="/signup">
                  회원가입
                </Button>
              </div>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
