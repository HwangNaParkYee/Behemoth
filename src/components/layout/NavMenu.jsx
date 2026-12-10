import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PiCaretRight } from 'react-icons/pi';
import { useAuth } from '../../auth/AuthContext';
import { useProblemIndex } from '../../features/problems/useProblemIndex';
import { cx } from '../../lib/cx';
import { LEVELS } from '../../lib/difficulty';
import Container from './Container';

function useMenus() {
  const { status } = useAuth();
  const authed = status === 'authenticated';
  const navigate = useNavigate();
  const { data: problems } = useProblemIndex();
  const countOf = (level) => problems?.filter((p) => p.level === level).length;

  const openRandom = () => {
    if (!problems?.length) {
      navigate('/problems');
      return;
    }
    navigate(`/problem/${problems[Math.floor(Math.random() * problems.length)].id}`);
  };

  return [
    {
      to: '/problems',
      label: '문제',
      match: (path) => path === '/problems' || path.startsWith('/problem/'),
      columns: [
        {
          title: '문제',
          items: [
            { to: '/problems', label: '전체 문제', meta: problems?.length },
            { onClick: openRandom, label: '아무거나 하나 풀기' },
            { to: '/problems?sort=rate-asc', label: '정답률 낮은 문제' },
            { to: '/problems?sort=likes', label: '북마크 많은 문제' },
          ],
        },
        {
          title: '난이도별로 풀기',
          items: LEVELS.map((l) => ({ to: `/problems?level=${l.level}`, label: l.label, swatch: l.card, meta: countOf(l.level) })),
        },
        authed
          ? {
              title: '내 문제',
              items: [
                { to: '/problems?tab=solved', label: '푼 문제' },
                { to: '/problems?tab=unsolved', label: '아직 못 푼 문제' },
                { to: '/problems?tab=bookmarked', label: '북마크한 문제' },
                { to: '/mypage?tab=created', label: '내가 만든 문제' },
              ],
            }
          : { title: '내 문제', note: '로그인하면 푼 문제, 못 푼 문제, 북마크한 문제를 따로 모아 볼 수 있어요.' },
        {
          title: '최근',
          items: [
            { to: '/submissions', label: '최근 제출된 문제' },
            { to: '/submissions?result=correct', label: '최근에 맞힌 제출' },
          ],
        },
      ],
    },
    {
      to: '/questions',
      label: '질문',
      match: (path) => path.startsWith('/questions'),
      columns: [
        {
          title: '질문',
          items: [
            { to: '/questions', label: '전체 질문' },
            { to: '/questions?filter=unanswered', label: '답변을 기다리는 질문' },
            ...(authed ? [{ to: '/questions?filter=mine', label: '내 질문' }] : []),
          ],
        },
        { title: '쓰기', items: [{ to: '/questions/new', label: '질문하기' }] },
      ],
    },
    {
      to: '/submissions',
      label: '제출 현황',
      match: (path) => path === '/submissions' || path.startsWith('/submission/'),
      columns: [
        {
          title: '제출 현황',
          items: [
            { to: '/submissions', label: '전체 제출' },
            { to: '/submissions?result=correct', label: '정답만 보기' },
            { to: '/submissions?result=wrong', label: '오답만 보기' },
            ...(authed ? [{ to: '/submissions?result=mine', label: '내 제출' }] : []),
          ],
        },
      ],
    },
    {
      to: '/problem-create',
      label: '문제 만들기',
      match: (path) => path === '/problem-create',
      columns: [
        {
          title: '문제 만들기',
          items: [
            { to: '/problem-create', label: '새 문제 만들기' },
            ...(authed ? [{ to: '/mypage?tab=created', label: '내가 만든 문제' }] : []),
          ],
        },
      ],
    },
  ];
}

function MenuItem({ item, onPick }) {
  const classes = 'group/item flex w-full items-center gap-2.5 py-1.5 text-left text-[14.5px] text-ink-2 transition-colors hover:text-moss';
  const inner = (
    <>
      {item.swatch ? (
        <span aria-hidden className={cx('size-2.5 shrink-0 rounded-[3px]', item.swatch)} />
      ) : (
        <PiCaretRight aria-hidden className="size-3 shrink-0 text-faint transition-colors group-hover/item:text-moss" />
      )}
      <span className="flex-1">{item.label}</span>
      {item.meta !== undefined && <span className="font-mono text-[12px] text-faint">{item.meta}</span>}
    </>
  );
  if (item.to) {
    return (
      <Link to={item.to} onClick={onPick} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        onPick();
        item.onClick();
      }}
      className={classes}
    >
      {inner}
    </button>
  );
}

function MenuPanel({ menu, hidden, onPick }) {
  return (
    <div
      className={cx(
        'absolute inset-x-0 top-[calc(100%+1px)] border-b border-line bg-white shadow-float transition-[opacity,visibility] duration-150',
        hidden ? 'invisible opacity-0' : 'invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100',
      )}
    >
      <Container className="flex py-6">
        {menu.columns.map((column) => (
          <div key={column.title} className="w-60 border-l border-line px-6 first:border-l-0 first:pl-0">
            <p className="text-[13px] font-semibold text-ink">{column.title}</p>
            {column.note ? (
              <p className="mt-3 text-[13px] leading-6 text-mute">{column.note}</p>
            ) : (
              <ul className="mt-2">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <MenuItem item={item} onPick={onPick} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </Container>
    </div>
  );
}

// 백준처럼 메뉴에 올리면 글자와 아래 막대가 초록으로 바뀌고, 아래로 하위 메뉴가 펼쳐진다.
export default function NavMenu() {
  const menus = useMenus();
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(null);

  // 누른 뒤에도 포커스가 남아 있으면 focus-within 때문에 메뉴가 다시 열리므로 포커스를 놓아 준다.
  const pick = (to) => {
    setClosed(to);
    document.activeElement?.blur?.();
  };

  return (
    <nav className="hidden h-full items-stretch md:flex">
      {menus.map((menu) => {
        const active = menu.match(pathname);
        return (
          <div key={menu.to} className="group flex" onMouseLeave={() => setClosed(null)}>
            <Link
              to={menu.to}
              onClick={() => pick(menu.to)}
              className={cx(
                'relative flex items-center px-3.5 text-[15px] transition-colors',
                active ? 'font-semibold text-moss' : 'text-ink-2 group-hover:text-moss group-focus-within:text-moss',
              )}
            >
              {menu.label}
              <span
                aria-hidden
                className={cx(
                  'absolute inset-x-2 -bottom-px h-[3px] bg-moss transition-opacity duration-150',
                  active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100',
                )}
              />
            </Link>
            <MenuPanel menu={menu} hidden={closed === menu.to} onPick={() => pick(menu.to)} />
          </div>
        );
      })}
    </nav>
  );
}
