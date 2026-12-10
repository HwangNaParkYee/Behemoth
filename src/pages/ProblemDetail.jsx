import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { errorMessage, problemsApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Button, EmptyState, Loading } from '../components/ui';
import { nextProblem } from '../features/problems/listing';
import { listWith } from '../features/problems/useProblemSummary';
import LoginGate from '../features/problems/LoginGate';
import { useDraft } from '../features/workspace/draft';
import { HintAndStats, SolveGuide } from '../features/workspace/ProblemNotes';
import StatementCard from '../features/workspace/StatementCard';
import SubmitPanel from '../features/workspace/SubmitPanel';
import TerminalPanel from '../features/workspace/TerminalPanel';
import { useSandbox } from '../features/workspace/useSandbox';
import WorkspaceHeader from '../features/workspace/WorkspaceHeader';
import { problemNumber } from '../lib/format';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

export default function ProblemDetail() {
  const { id } = useParams();
  if (!/^\d+$/.test(id ?? '')) return <MissingProblem />;
  // 문제를 옮겨 다니면 세션과 입력 상태를 통째로 새로 만든다(이전 문제의 세션은 언마운트 때 닫힌다).
  return <Workspace key={id} problemId={Number(id)} />;
}

function MissingProblem() {
  useTitle('없는 문제');
  return (
    <Container className="flex flex-1 items-center justify-center py-16">
      <EmptyState
        art="lost"
        title="없는 문제예요"
        action={
          <Button variant="outline" to="/problems">
            문제 목록으로
          </Button>
        }
      >
        주소가 바뀌었거나 삭제된 문제일 수 있어요.
      </EmptyState>
    </Container>
  );
}

function Workspace({ problemId }) {
  const { status } = useAuth();
  const authed = status === 'authenticated';
  const list = useApi(() => listWith(problemId), [problemId]);
  const detail = useApi(() => problemsApi.detail(problemId), [problemId], { enabled: authed });
  const summary = useMemo(() => list.data?.find((p) => p.id === problemId) ?? null, [list.data, problemId]);
  const problem = (authed && detail.data) || summary;
  useTitle(problem ? `#${problemNumber(problemId)} ${problem.title}` : `#${problemNumber(problemId)}`);

  if ((authed && detail.error?.code === 'P-40401') || (status === 'guest' && list.data && !summary)) return <MissingProblem />;

  let body;
  if (status === 'loading' || (authed && !detail.data && !detail.error)) {
    body = <Loading className="flex-1" />;
  } else if (!authed) {
    body = (
      <Container className="flex flex-1 items-center justify-center py-10">
        <LoginGate title="로그인하면 바로 풀 수 있어요">
          지문과 힌트, 이 문제용 리눅스 터미널은 로그인한 뒤에 열려요. 다른 사람들의 제출 현황은 지금도 볼 수 있어요.
        </LoginGate>
      </Container>
    );
  } else if (detail.data) {
    body = <Solve problem={detail.data} problems={list.data} onGraded={detail.reload} />;
  } else {
    body = (
      <Container className="flex flex-1 items-center justify-center py-10">
        <EmptyState
          art="error"
          title="문제를 불러오지 못했어요"
          action={
            <Button variant="outline" onClick={detail.reload}>
              다시 불러오기
            </Button>
          }
        >
          {errorMessage(detail.error)}
        </EmptyState>
      </Container>
    );
  }

  return (
    <div className="flex flex-1 flex-col lg:h-[calc(100dvh-var(--header-h))] lg:min-h-[560px] lg:flex-none">
      <Container className="shrink-0 pt-10">
        <WorkspaceHeader problemId={problemId} problem={problem} />
      </Container>
      {body}
    </div>
  );
}

function Solve({ problem, problems, onGraded }) {
  const sandbox = useSandbox(problem.id);
  const [script, setScript] = useDraft(problem.id);
  const [statsKey, setStatsKey] = useState(0);
  const next = useMemo(() => nextProblem(problems, problem.id), [problems, problem.id]);

  // 모바일에서는 지문 → 터미널 → 답안 → 풀이 안내 순서로 쌓는다. 왼쪽 칸을 contents로 풀어서 순서를 바꾼다.
  return (
    <Container className="flex min-h-0 flex-1 flex-col gap-6 pb-12 pt-6 lg:flex-row lg:gap-8 lg:pb-5 lg:pt-5">
      <div className="contents lg:block lg:w-[42%] lg:shrink-0 lg:space-y-5 lg:overflow-y-auto lg:pr-3 lg:[scrollbar-color:var(--color-edge)_transparent] lg:[scrollbar-width:thin]">
        <StatementCard problem={problem} className="order-1" />
        <HintAndStats problem={problem} statsKey={statsKey} className="order-2" />
        <SolveGuide className="order-4" />
      </div>
      <div className="order-3 flex min-h-0 flex-col gap-5 lg:order-none lg:flex-1 lg:overflow-y-auto lg:[scrollbar-color:var(--color-edge)_transparent] lg:[scrollbar-width:thin]">
        <div className="flex h-[440px] shrink-0 flex-col lg:h-auto lg:min-h-[220px] lg:flex-1 lg:shrink">
          <TerminalPanel sandbox={sandbox} className="flex-1" />
        </div>
        <SubmitPanel
          problemId={problem.id}
          script={script}
          onScriptChange={setScript}
          runs={sandbox.runs}
          nextProblem={next}
          onGraded={() => {
            setStatsKey((k) => k + 1);
            onGraded();
          }}
          className="shrink-0"
        />
      </div>
    </Container>
  );
}
