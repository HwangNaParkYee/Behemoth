import { useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { errorMessage, reviewsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import { Button, EmptyState, Loading, Pagination } from '../components/ui';
import ProblemFrame from '../features/problems/ProblemFrame';
import { useProblemSummary } from '../features/problems/useProblemSummary';
import { pageIndex, pageSlice, scrollToList, useQueryState } from '../features/problems/useQueryState';
import { countResults, matchesResult, newestFirst, RESULT_OPTIONS } from '../features/submissions/filters';
import ResultChips from '../features/submissions/ResultChips';
import SubmissionRow, { Author } from '../features/submissions/SubmissionRow';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const PAGE_SIZE = 20;
const DEFAULTS = { result: 'all', page: '1' };

export default function ProblemSubmissions() {
  const { id } = useParams();
  const valid = /^\d+$/.test(id ?? '');
  const { user, status } = useAuth();
  const authed = status === 'authenticated';
  const username = authed ? user?.username : null;
  const listRef = useRef(null);
  const [query, setQuery] = useQueryState(DEFAULTS);
  const { problem } = useProblemSummary(id);
  const submissions = useApi(() => reviewsApi.byProblem(id), [id], { enabled: valid });
  useTitle(problem ? `${problem.title} 제출 현황` : '제출 현황');

  const sorted = useMemo(() => newestFirst(submissions.data ?? []), [submissions.data]);
  const counts = useMemo(() => countResults(sorted, username), [sorted, username]);
  const result = RESULT_OPTIONS.some((o) => o.value === query.result) ? query.result : 'all';
  const filtered = useMemo(() => sorted.filter((s) => matchesResult(s, result)), [sorted, result]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = pageIndex(query.page, totalPages);

  let content;
  if (!submissions.data) {
    content = submissions.error ? (
      <EmptyState
        art="error"
        title="제출 기록을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={submissions.reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(submissions.error)}
      </EmptyState>
    ) : (
      <Loading />
    );
  } else if (!sorted.length) {
    content = (
      <EmptyState
        art="empty"
        title="아직 아무도 제출하지 않았어요"
        action={
          <Button variant="outline" to={`/problem/${id}`}>
            문제 풀러 가기
          </Button>
        }
      >
        첫 제출이 여기에 올라와요.
      </EmptyState>
    );
  } else if (!filtered.length) {
    content = (
      <EmptyState art="search" title={result === 'correct' ? '아직 정답이 나오지 않았어요' : '틀린 제출이 없어요'}>
        {result === 'correct' ? '정답을 받은 제출이 생기면 여기에 모여요.' : '지금까지 들어온 답안이 모두 정답이었어요.'}
      </EmptyState>
    );
  } else {
    content = (
      <>
        <ul className="border-t border-line">
          {pageSlice(filtered, page, PAGE_SIZE).map((s) => (
            <SubmissionRow key={s.id} submission={s} to={authed ? `/submission/${s.id}` : undefined}>
              <Author name={s.author} mine={s.author === username} />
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
    <ProblemFrame problemId={id}>
      <div ref={listRef} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <ResultChips options={RESULT_OPTIONS} value={result} onChange={(value) => setQuery({ result: value, page: 1 })} counts={submissions.data ? counts : {}} />
        <p className="text-[13px] text-mute">{authed ? '답안 내용은 제출한 사람만 볼 수 있어요.' : '로그인하면 제출 기록을 하나씩 열어 볼 수 있어요.'}</p>
      </div>
      <div className="mt-6 pb-12">{content}</div>
    </ProblemFrame>
  );
}
