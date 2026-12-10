import { Fragment, useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { errorMessage, reviewsApi } from '../api';
import { Button, EmptyState, Loading, Pagination } from '../components/ui';
import ProblemFrame from '../features/problems/ProblemFrame';
import { useProblemSummary } from '../features/problems/useProblemSummary';
import { pageIndex, pageSlice, scrollToList, useQueryState } from '../features/problems/useQueryState';
import { newestFirst, scriptLines } from '../features/submissions/filters';
import SubmissionRow from '../features/submissions/SubmissionRow';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

const PAGE_SIZE = 20;
const DEFAULTS = { page: '1' };

function ScriptPreview({ answer }) {
  const lines = scriptLines(answer);
  if (!lines.length) return <span className="text-[14px] text-faint">빈 답안</span>;
  return (
    <code className="block truncate font-mono text-[13px] leading-6 text-ink">
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="text-faint"> ↵ </span>}
          {line}
        </Fragment>
      ))}
    </code>
  );
}

export default function ProblemMySubmissions() {
  const { id } = useParams();
  const valid = /^\d+$/.test(id ?? '');
  const listRef = useRef(null);
  const [query, setQuery] = useQueryState(DEFAULTS);
  const { problem } = useProblemSummary(id);
  const submissions = useApi(() => reviewsApi.mineByProblem(id), [id], { enabled: valid });
  useTitle(problem ? `${problem.title} 내 제출` : '내 제출');

  const sorted = useMemo(() => newestFirst(submissions.data ?? []), [submissions.data]);
  const correct = sorted.filter((s) => s.correct).length;
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = pageIndex(query.page, totalPages);

  let content;
  if (!submissions.data) {
    content = submissions.error ? (
      <EmptyState
        art="error"
        title="내 제출 기록을 불러오지 못했어요"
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
        title="이 문제에 낸 답안이 아직 없어요"
        action={
          <Button variant="outline" to={`/problem/${id}`}>
            문제 풀러 가기
          </Button>
        }
      >
        터미널에서 해 보고 답안 스크립트를 제출하면 여기에 쌓여요.
      </EmptyState>
    );
  } else {
    content = (
      <>
        <div ref={listRef} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-[15px] text-ink-2">
            <span className="font-mono">{sorted.length}</span>번 제출
            {correct ? (
              <>
                해서 <span className="font-mono text-moss">{correct}</span>번 맞혔어요.
              </>
            ) : (
              '했는데 아직 정답은 없어요.'
            )}
          </p>
          <Button variant="outline" size="sm" to={`/problem/${id}`}>
            문제로 돌아가기
          </Button>
        </div>
        <ul className="mt-6 border-t border-line">
          {pageSlice(sorted, page, PAGE_SIZE).map((s) => (
            <SubmissionRow key={s.id} submission={s} to={`/submission/${s.id}`}>
              <ScriptPreview answer={s.answer} />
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
      <div className="pb-12">{content}</div>
    </ProblemFrame>
  );
}
