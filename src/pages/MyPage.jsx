import { useAuth } from '../auth/AuthContext';
import Container from '../components/layout/Container';
import AccountSection from '../features/mypage/AccountSection';
import ActivitySection from '../features/mypage/ActivitySection';
import MyTabs from '../features/mypage/MyTabs';
import ProfileHeader from '../features/mypage/ProfileHeader';
import { useMyPageData } from '../features/mypage/useMyPageData';
import { useTitle } from '../lib/useTitle';

export default function MyPage() {
  useTitle('마이페이지');
  const { user } = useAuth();
  const username = user?.username ?? '';
  const data = useMyPageData();

  return (
    <Container className="pb-20 pt-10 sm:pt-14">
      <ProfileHeader username={username} stats={data.stats} />
      <ActivitySection source={data.activity} className="mt-12" />
      <MyTabs data={data} className="mt-16" />
      <AccountSection username={username} className="mt-20" />
    </Container>
  );
}
