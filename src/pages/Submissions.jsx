import { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { errorMessage, reviewsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Button, EmptyState, Loading, PageTitle, Pagination, SearchField } from '../components/ui';
import { queryNumber } from '../features/problems/listing';
import { useProblemIndex } from '../features/problems/useProblemIndex';
import { pageIndex, pageSlice, scrollToList, useQueryState } from '../features/problems/useQueryState';
import { countResults, matchesResult, newestFirst, RESULT_OPTIONS } from '../features/submissions/filters';
import ResultChips from '../features/submissions/ResultChips';
import SubmissionRow from '../features/submissions/SubmissionRow';
import { problemNumber } from '../lib/format';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const PAGE_SIZE = 30;
const DEFAULTS = { q: '', result: 'all', page: '1' };
const WITH_MINE = [...RESULT_OPTIONS, { value: 'mine', label: '내 제출' }];

function ProblemLabel({ id, title, link }) {
  const content = (
    <>
      <span className="font-mono text-[13px] text-mute">#{problemNumber(id)}</span> <span className="text-[15px] text-ink">{title}</span>
    </>
  );
  return link ? (
    <Link to={`/problem/${id}`} className="block truncate hover:underline">
      {content}
    </Link>
  ) : (
    <span className="block truncate">{content}</span>
  );
}

export default function Submissions() {
  useTitle('제출 현황');
  const { user, status } = useAuth();
  const authed = status === 'authenticated';
  const username = authed ? user?.username : null;
  const listRef = useRef(null);
  const [query, setQuery] = useQueryState(DEFAULTS);
  const reviews = useApi(() => reviewsApi.all(), []);
  const problems = useProblemIndex();

  const options = authed ? WITH_MINE : RESULT_OPTIONS;
  const result = options.some((o) => o.value === query.result) ? query.result : 'all';
  const q = query.q.trim().toLowerCase();
  const sorted = useMemo(() => newestFirst(reviews.data ?? []), [reviews.data]);

  const searched = useMemo(() => {
    if (!q) return sorted;
    const number = queryNumber(q);
    return sorted.filter(
      (s) =>
        String(s.author ?? '').toLowerCase().includes(q) ||
        (problems.byId.get(s.problemId)?.title ?? '').toLowerCase().includes(q) ||
        (number !== null && (s.problemId === number || s.id === number)),
    );
  }, [sorted, problems.byId, q]);

  const counts = useMemo(() => countResults(searched, username), [searched, username]);
  const filtered = useMemo(() => searched.filter((s) => matchesResult(s, result, username)), [searched, result, username]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = pageIndex(query.page, totalPages);
  const titleOf = (id) => (problems.data ? (problems.byId.get(id)?.title ?? '목록에 없는 문제') : '');

  let content;
  if (!reviews.data) {
    content = reviews.error ? (
      <EmptyState
        art="error"
        title="제출 기록을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={reviews.reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(reviews.error)}
      </EmptyState>
    ) : (
      <Loading />
    );
  } else if (!sorted.length) {
    content = (
      <EmptyState
        art="empty"
        title="아직 들어온 제출이 없어요"
        action={
          <Button variant="outline" to="/problems">
            문제 보러 가기
          </Button>
        }
      >
        누군가 답안을 제출하면 여기에 차례로 올라와요.
      </EmptyState>
    );
  } else if (!filtered.length) {
    content =
      result === 'mine' && !q ? (
        <EmptyState
          art="empty"
          title="아직 낸 답안이 없어요"
          action={
            <Button variant="outline" to="/problems">
              문제 보러 가기
            </Button>
          }
        >
          문제를 풀고 답안을 제출하면 여기에서 모아 볼 수 있어요.
        </EmptyState>
      ) : (
        <EmptyState
          art="search"
          title={q ? `‘${query.q.trim()}’에 맞는 제출이 없어요` : '조건에 맞는 제출이 없어요'}
          action={
            <Button variant="outline" onClick={() => setQuery({ q: '', result: 'all', page: 1 })}>
              검색 조건 지우기
            </Button>
          }
        >
          문제 제목의 다른 낱말이나 아이디로 찾아보세요.
        </EmptyState>
      );
  } else {
    content = (
      <>
        <ul className="border-t border-line">
          {pageSlice(filtered, page, PAGE_SIZE).map((s) => (
            <SubmissionRow
              key={s.id}
              submission={s}
              to={authed ? `/submission/${s.id}` : undefined}
              author={s.author}
              mine={Boolean(username) && s.author === username}
            >
              <ProblemLabel id={s.problemId} title={titleOf(s.problemId)} link={!authed} />
            </SubmissionRow>
          ))}
        </ul>
        <Pagination
          className="mt-8"
          page={page}
          totalPages={totalPages}
          onChange={(next) => {
            setQuery({ page: next + 1 }, { push: true });
            scrollToList(listRef.current);
          }}
        />
      </>
    );
  }

  return (
    <Container className="pb-20 pt-12 sm:pt-16">
      <PageTitle title="Submissions">
        {reviews.data
          ? `지금까지 들어온 제출 ${reviews.data.length.toLocaleString()}개. 답안 내용은 제출한 사람만 볼 수 있어요.`
          : '모두가 낸 답안의 채점 결과를 모아 보여 줘요.'}
      </PageTitle>
      <div className="mt-10 space-y-4">
        <SearchField value={query.q} onChange={(value) => setQuery({ q: value, page: 1 })} placeholder="문제 제목이나 아이디로 찾아보세요" />
        <ResultChips
          options={options}
          value={result}
          onChange={(value) => setQuery({ result: value, page: 1 })}
          counts={reviews.data ? counts : {}}
        />
      </div>
      <div ref={listRef} className="mt-8">
        {content}
      </div>
    </Container>
  );
}
