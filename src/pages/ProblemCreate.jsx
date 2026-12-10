import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import { Loading, PageTitle } from '../components/ui';
import Composer from '../features/create/Composer';
import { FLOW } from '../features/create/content';
import Steps from '../features/create/Steps';
import LoginGate from '../features/problems/LoginGate';
import { useTitle } from '../lib/useTitle';

function GuestIntro() {
  useTitle('문제 만들기');
  return (
    <>
      <Steps items={FLOW} className="mt-12 sm:mt-14" />
      <LoginGate title="로그인하면 문제를 만들 수 있어요" className="mt-6">
        만든 문제는 문제 목록에 올라가서 누구나 풀 수 있어요.
      </LoginGate>
    </>
  );
}

export default function ProblemCreate() {
  const { user, status } = useAuth();

  return (
    <Container className="pb-20 pt-10 sm:pt-14">
      <PageTitle title="Create">설명을 적으면 문제와 실습 환경, 채점까지 준비해요. 읽어 보고 괜찮을 때 등록하면 돼요.</PageTitle>
      {status === 'loading' ? (
        <Loading />
      ) : status === 'authenticated' && user ? (
        <Composer key={user.username} username={user.username} />
      ) : (
        <GuestIntro />
      )}
    </Container>
  );
}
