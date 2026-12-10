import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { useTitle } from '../lib/useTitle';

export default function NotFound() {
  useTitle('찾을 수 없는 페이지');
  return (
    <Container className="flex flex-1 items-center justify-center py-20">
      <EmptyState
        art="lost"
        title="여기는 아무것도 없어요"
        action={
          <div className="flex gap-2">
            <Button to="/">처음으로</Button>
            <Button variant="outline" to="/problems">
              문제 보러 가기
            </Button>
          </div>
        }
      >
        <span className="font-mono text-[13px]">cd: {window.location.pathname}: No such file or directory</span>
      </EmptyState>
    </Container>
  );
}
