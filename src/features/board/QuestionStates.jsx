import { errorMessage } from '../../api';
import Container from '../../components/layout/Container';
import { Button, EmptyState } from '../../components/ui';

export function QuestionMissing() {
  return (
    <Container className="py-16">
      <EmptyState
        art="lost"
        title="없는 질문이에요"
        action={
          <Button variant="outline" to="/questions">
            질문 목록 보기
          </Button>
        }
      >
        삭제됐거나 주소가 바뀌었을 수 있어요.
      </EmptyState>
    </Container>
  );
}

export function QuestionLoadError({ error, onRetry }) {
  return (
    <Container className="py-16">
      <EmptyState
        art="error"
        title="질문을 불러오지 못했어요"
        action={
          <Button variant="outline" onClick={onRetry}>
            다시 불러오기
          </Button>
        }
      >
        {errorMessage(error)}
      </EmptyState>
    </Container>
  );
}
