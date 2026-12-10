import { useNavigate, useParams } from 'react-router-dom';
import { articlesApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Button, EmptyState, Loading, PageTitle, toast } from '../components/ui';
import { isMissingArticle } from '../features/board/board';
import QuestionForm from '../features/board/QuestionForm';
import { QuestionLoadError, QuestionMissing } from '../features/board/QuestionStates';
import WritingTips from '../features/board/WritingTips';
import { useApi } from '../lib/useApi';
import { useTitle } from '../lib/useTitle';

export default function QuestionEdit() {
  useTitle('질문 고치기');
  const { questionId } = useParams();
  const valid = /^\d+$/.test(questionId);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: article, error, reload } = useApi(() => articlesApi.get(questionId), [questionId], { enabled: valid });

  if (!valid || isMissingArticle(error)) return <QuestionMissing />;
  if (error && !article) return <QuestionLoadError error={error} onRetry={reload} />;
  if (!article) return <Loading className="flex-1" />;

  // 서버는 관리자에게도 남의 글 수정을 막는다. 고칠 수 있는 사람은 쓴 사람뿐이다.
  if (article.author !== user?.username) {
    return (
      <Container className="py-16">
        <EmptyState
          art="locked"
          title="내가 쓴 질문만 고칠 수 있어요"
          action={
            <Button variant="outline" to={`/questions/${article.id}`}>
              질문으로 돌아가기
            </Button>
          }
        >
          {article.author}님이 쓴 질문이에요. 덧붙이고 싶은 내용은 댓글로 남겨 주세요.
        </EmptyState>
      </Container>
    );
  }

  const save = async (values) => {
    await articlesApi.update(article.id, values);
    toast('질문을 고쳤어요', { tone: 'success' });
    navigate(`/questions/${article.id}`, { replace: true });
  };

  return (
    <Container className="py-12 sm:py-16">
      <PageTitle title="Edit">제목과 내용, 관련 명령어를 고칠 수 있어요.</PageTitle>
      <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <QuestionForm key={article.id} initial={article} problemLocked submitLabel="저장하기" cancelTo={`/questions/${article.id}`} onSubmit={save} />
        <WritingTips className="lg:sticky lg:top-24 lg:self-start" />
      </div>
    </Container>
  );
}
