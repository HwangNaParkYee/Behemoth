import { useNavigate, useSearchParams } from 'react-router-dom';
import { articlesApi } from '../api';
import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { PageTitle, toast } from '../components/ui';
import QuestionForm from '../features/board/QuestionForm';
import WritingTips from '../features/board/WritingTips';
import { useTitle } from '../lib/useTitle';

export default function QuestionCreate() {
  useTitle('질문하기');
  const navigate = useNavigate();
  const { user } = useAuth();
  const [params] = useSearchParams();
  const fromProblem = Number(params.get('problemId')) || null;

  const create = async (values) => {
    await articlesApi.create(values);
    toast('질문을 올렸어요', { tone: 'success' });
    // 저장 응답에 글 번호가 없어서, 이 문제의 질문 중 방금 쓴 글을 찾아 연다.
    let target = `/problem/${values.problemId}/questions`;
    try {
      const list = await articlesApi.byProblem(values.problemId);
      const created = list.filter((a) => a.author === user.username && a.title === values.title).sort((a, b) => b.id - a.id)[0];
      if (created) target = `/questions/${created.id}`;
    } catch {
      // 글은 이미 올라갔으니 문제의 질문 목록으로 보낸다.
    }
    navigate(target, { replace: true });
  };

  return (
    <Container className="py-12 sm:py-16">
      <PageTitle title="Ask">
        어느 문제에서 막혔는지 고르고,{' '}
        <br className="sm:hidden" />
        무엇을 해 봤는지 적어 주세요.
      </PageTitle>
      <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <QuestionForm
          key={fromProblem ?? 'new'}
          initial={{ problemId: fromProblem }}
          submitLabel="질문 올리기"
          cancelTo={fromProblem ? `/problem/${fromProblem}/questions` : '/questions'}
          onSubmit={create}
        />
        <WritingTips className="lg:sticky lg:top-24 lg:self-start" />
      </div>
    </Container>
  );
}
