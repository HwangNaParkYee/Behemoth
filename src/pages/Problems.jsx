import { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { PiShuffle } from 'react-icons/pi';
import { errorMessage, problemsApi, reviewsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Button, Chip, EmptyState, Loading, PageTitle, Pagination, SearchField, Select, Tabs } from '../components/ui';
import { matchesQuery, sortProblems, SORTS } from '../features/problems/listing';
import ProblemRow, { ProblemListHeader } from '../features/problems/ProblemRow';
import { pageIndex, pageSlice, scrollToList, useQueryState } from '../features/problems/useQueryState';
import { LEVELS, levelInfo } from '../lib/difficulty';
import { SESSION_MINUTES } from '../lib/limits';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const PAGE_SIZE = 20;
const DEFAULTS = { q: '', level: 'all', sort: 'number', tab: 'all', page: '1' };
const TABS = [
  { value: 'all', label: '전체' },
  { value: 'solved', label: '푼 문제' },
  { value: 'unsolved', label: '아직 못 푼 문제' },
  { value: 'bookmarked', label: '북마크' },
];

async function loadMine() {
  const [solved, unsolved, bookmarked] = await Promise.all([reviewsApi.solvedIds(), reviewsApi.unsolvedIds(), problemsApi.likedIds()]);
  return { solved: new Set(solved), unsolved: new Set(unsolved), bookmarked: new Set(bookmarked) };
}

export default function Problems() {
  useTitle('문제');
  const navigate = useNavigate();
  const { status } = useAuth();
  const authed = status === 'authenticated';
  const listRef = useRef(null);
  const [query, setQuery] = useQueryState(DEFAULTS);
  const problems = useApi(() => problemsApi.list(), []);
  const mineState = useApi(loadMine, [], { enabled: authed });
  const mine = authed ? mineState.data : null;

  const tab = authed && TABS.some((t) => t.value === query.tab) ? query.tab : 'all';
  const level = LEVELS.some((l) => String(l.level) === query.level) ? Number(query.level) : null;
  const sort = SORTS.some((s) => s.value === query.sort) ? query.sort : 'number';
  const searching = Boolean(query.q.trim()) || level !== null;

  // 검색어와 난이도를 먼저 거르고, 탭 개수도 그 안에서 센다.
  const narrowed = useMemo(() => {
    if (!problems.data) return [];
    let rows = problems.data;
    if (level) rows = rows.filter((p) => p.level === level);
    if (query.q.trim()) rows = rows.filter((p) => matchesQuery(p, query.q));
    return rows;
  }, [problems.data, level, query.q]);

  const counts = useMemo(() => {
    if (!problems.data || !mine) return {};
    const count = (set) => narrowed.filter((p) => set.has(p.id)).length;
    return { all: narrowed.length, solved: count(mine.solved), unsolved: count(mine.unsolved), bookmarked: count(mine.bookmarked) };
  }, [problems.data, narrowed, mine]);

  const filtered = useMemo(() => {
    const rows = tab !== 'all' && mine ? narrowed.filter((p) => mine[tab].has(p.id)) : narrowed;
    return sortProblems(rows, sort);
  }, [narrowed, mine, tab, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = pageIndex(query.page, totalPages);

  const setFilter = (patch) => setQuery({ ...patch, page: 1 });
  const changePage = (next) => {
    setQuery({ page: next + 1 }, { push: true });
    scrollToList(listRef.current);
  };

  const pickRandom = () => {
    const all = problems.data ?? [];
    const pool = level ? all.filter((p) => p.level === level) : all;
    const fresh = mine ? pool.filter((p) => !mine.solved.has(p.id)) : pool;
    const candidates = fresh.length ? fresh : pool.length ? pool : all;
    if (!candidates.length) return;
    navigate(`/problem/${candidates[Math.floor(Math.random() * candidates.length)].id}`);
  };

  let content;
  if (!problems.data) {
    content = problems.error ? (
      <EmptyState
        art="error"
        title="문제 목록을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={problems.reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(problems.error)}
      </EmptyState>
    ) : (
      <Loading />
    );
  } else if (tab !== 'all' && !mine) {
    content = mineState.error ? (
      <EmptyState
        art="error"
        title="내 풀이 기록을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={mineState.reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(mineState.error)}
      </EmptyState>
    ) : (
      <Loading />
    );
  } else if (!problems.data.length) {
    content = (
      <EmptyState
        art="empty"
        title="아직 등록된 문제가 없어요"
        action={
          <Button variant="outline" to="/problem-create">
            문제 만들기
          </Button>
        }
      >
        만들고 싶은 문제를 적으면 AI가 채점 환경까지 같이 만들어 줘요.
      </EmptyState>
    );
  } else if (!filtered.length) {
    content = searching ? (
      <EmptyState
        art="search"
        title={query.q.trim() ? `‘${query.q.trim()}’에 맞는 문제가 없어요` : `${levelInfo(level).label} 문제가 없어요`}
        action={
          <Button variant="outline" onClick={() => setFilter({ q: '', level: 'all' })}>
            검색 조건 지우기
          </Button>
        }
      >
        {query.q.trim() && level
          ? '제목의 다른 낱말로 찾거나 난이도를 전체로 바꿔 보세요.'
          : query.q.trim()
            ? '제목의 다른 낱말이나 문제 번호로 찾아보세요.'
            : '다른 난이도를 골라 보세요.'}
      </EmptyState>
    ) : (
      <TabEmpty tab={tab} onShowEasy={() => setFilter({ tab: 'all', level: 1 })} />
    );
  } else {
    content = (
      <>
        <ProblemListHeader>
          {query.q.trim() ? `‘${query.q.trim()}’ 검색 결과 ` : '문제 '}
          <span className="font-mono">{filtered.length.toLocaleString()}</span>개
        </ProblemListHeader>
        <ul>
          {pageSlice(filtered, page, PAGE_SIZE).map((problem) => (
            <ProblemRow
              key={problem.id}
              problem={problem}
              solved={mine?.solved.has(problem.id)}
              bookmarked={mine?.bookmarked.has(problem.id)}
            />
          ))}
        </ul>
        <Pagination className="mt-8" page={page} totalPages={totalPages} onChange={changePage} />
      </>
    );
  }

  return (
    <Container className="pb-20 pt-12 sm:pt-16">
      <PageTitle
        title="Problems"
        aside={
          <Button variant="outline" pill size="sm" onClick={pickRandom} disabled={!problems.data?.length}>
            <PiShuffle aria-hidden className="size-4" />
            아무거나 하나 풀기
          </Button>
        }
      >
        {problems.data
          ? `리눅스 명령어로 푸는 문제 ${problems.data.length.toLocaleString()}개. 문제마다 ${SESSION_MINUTES}분 동안 쓸 수 있는 셸이 붙어 있어요.`
          : '리눅스 명령어로 푸는 문제를 모아 뒀어요.'}
      </PageTitle>

      <div className="mt-10 space-y-4">
        <SearchField value={query.q} onChange={(q) => setFilter({ q })} placeholder="제목이나 번호로 찾아보세요" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="난이도"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <Chip selected={!level} onClick={() => setFilter({ level: 'all' })}>
              전체
            </Chip>
            {LEVELS.map((l) => (
              <Chip key={l.level} selected={level === l.level} onClick={() => setFilter({ level: l.level })}>
                {l.label}
              </Chip>
            ))}
          </div>
          <Select size="md" aria-label="정렬 순서" value={sort} onChange={(e) => setFilter({ sort: e.target.value })} className="sm:w-44">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {authed && (
        <Tabs
          className="mt-8"
          value={tab}
          onChange={(value) => setFilter({ tab: value })}
          items={TABS.map((t) => ({ ...t, count: counts[t.value] }))}
        />
      )}

      <div ref={listRef} className={authed ? 'mt-6' : 'mt-10'}>
        {content}
      </div>
    </Container>
  );
}

function TabEmpty({ tab, onShowEasy }) {
  if (tab === 'solved') {
    return (
      <EmptyState
        art="empty"
        title="아직 푼 문제가 없어요"
        action={
          <Button variant="outline" onClick={onShowEasy}>
            쉬운 문제 보기
          </Button>
        }
      >
        정답을 받은 문제가 여기에 모여요. 쉬운 문제부터 풀어 볼까요?
      </EmptyState>
    );
  }
  if (tab === 'unsolved') {
    return (
      <EmptyState art="done" title="틀린 채로 남은 문제가 없어요">
        제출했는데 아직 정답을 받지 못한 문제가 여기에 모여요.
      </EmptyState>
    );
  }
  if (tab === 'bookmarked') {
    return (
      <EmptyState art="empty" title="북마크한 문제가 없어요">
        나중에 풀 문제는 문제 화면 위쪽의 북마크 버튼으로 담아 두세요.
      </EmptyState>
    );
  }
  return null;
}
