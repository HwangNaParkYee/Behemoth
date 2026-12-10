import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { articlesApi, errorMessage } from '../api';
import { useAuth } from '../auth/AuthContext';
import { Button, EmptyState, Loading } from '../components/ui';
import { sortArticles } from '../features/board/board';
import ListToolbar from '../features/board/ListToolbar';
import QuestionList from '../features/board/QuestionList';
import { useListParams } from '../features/board/useListParams';
import LoginGate from '../features/problems/LoginGate';
import ProblemFrame from '../features/problems/ProblemFrame';
import { useProblemSummary } from '../features/problems/useProblemSummary';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

function ProblemBoard({ problemId }) {
  const { data, error, reload } = useApi(() => articlesApi.byProblem(problemId), [problemId]);
  const [{ sort, page }, update] = useListParams();
  const sorted = useMemo(() => (data ? sortArticles(data, sort) : []), [data, sort]);
  const askTo = `/questions/new?problemId=${problemId}`;

  if (error && !data) {
    return (
      <EmptyState
        art="error"
        title="질문을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={reload}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(error)}
      </EmptyState>
    );
  }
  if (!data) return <Loading label="질문을 불러오는 중이에요" />;
  if (!data.length) {
    return (
      <EmptyState art="empty" title="이 문제에는 아직 질문이 없어요" action={<Button to={askTo}>이 문제 질문하기</Button>}>
        막힌 곳이 있다면 첫 질문을 남겨 보세요.
      </EmptyState>
    );
  }

  return (
    <QuestionList
      toolbar={
        <ListToolbar count={data.length} sort={sort} onSort={(value) => update({ sort: value })}>
          <Button to={askTo}>이 문제 질문하기</Button>
        </ListToolbar>
      }
      articles={sorted}
      showProblem={false}
      page={page}
      onPageChange={(next) => update({ page: next })}
    />
  );
}

export default function ProblemQuestions() {
  const { id } = useParams();
  const { status } = useAuth();
  const { problem, error } = useProblemSummary(id);
  useTitle(problem ? `${problem.title} 질문` : '질문');
  // 없는 문제면 ProblemFrame이 안내를 띄우므로, 문제가 확인된 뒤에 목록을 부른다.
  const ready = Boolean(problem || error);

  return (
    <ProblemFrame problemId={id}>
      {(status === 'loading' || (status === 'authenticated' && !ready)) && <Loading />}
      {status === 'guest' && <LoginGate title="로그인하면 질문을 볼 수 있어요">이 문제에 올라온 질문과 댓글은 로그인한 사람에게만 보여요.</LoginGate>}
      {status === 'authenticated' && ready && <ProblemBoard key={id} problemId={id} />}
    </ProblemFrame>
  );
}
