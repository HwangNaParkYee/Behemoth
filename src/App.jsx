import React, { useEffect } from 'react';  // useEffect 추가
import { Route, Routes, useLocation } from 'react-router-dom';  // useLocation 추가
import Header from './components/PublicComponents/Header';  // HeaderBar 임포트
import ProtectedRoute from './components/ProtectedRoute';  // 보호된 라우트 컴포넌트
import Home from "./pages/Home"; // 추가된 메인 페이지
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Problems from "./pages/Problems";
import ProblemDetail from "./pages/ProblemDetail";
import ProblemSubmissions from "./pages/ProblemSubmissions";
import ProblemMySubmissions from "./pages/ProblemMySubmissions";
import ProblemQuestions from "./pages/ProblemQuestions";
import SubmissionDetail from "./pages/SubmissionDetail";
import QuestionDetail from "./pages/QuestionDetail";
import AllQuestions from './pages/AllQuestions';
import QuestionCreate from "./pages/QuestionCreate";
import MyPage from "./pages/MyPage"; // 꼭 import 해주세요!
import ProblemCreate from "./pages/ProblemCreate"; // 문제 만들기 페이지 임포트

// ScrollToTop 컴포넌트 추가
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <div>
      {/* HeaderBar를 모든 페이지에 추가 */}
      <Header />
      <ScrollToTop /> {/* ScrollToTop 컴포넌트 추가 */}
      {/* 상단에 고정된 헤더 아래에 다른 페이지 렌더링 */}
      <div className="pt-20"> {/* pt-20: 상단 네비게이션 바 아래로 여백을 줍니다 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problems" element={<Problems />} />  {/* 문제 게시판*/}
          <Route path="/login" element={<Login />} /> {/*로그인 페이지*/}
          <Route path="/signup" element={<SignUp />} /> {/*회원가입 페이지*/}
          <Route path="/problem/:id" element={<ProblemDetail />} /> {/* 문제 상세 페이지 */}
          <Route path="/problem/:id/submissions" element={<ProblemSubmissions />} /> {/* 문제로 필터링 된 제출현황황 */}
          <Route path="/problem/:id/my-submissions" element={
            <ProtectedRoute>
              <ProblemMySubmissions />
            </ProtectedRoute>
          } />  {/* 문제+유저로 필터링 된 제출현황 */}
          <Route path="/submission/:submissionId" element={<SubmissionDetail />} /> {/* 제출답안 자세히 보기기 */}
          <Route path="/problem/:id/questions" element={<ProblemQuestions />} /> {/* 문제로 필터링 된 질문게시판 */}
          <Route path="/questions/:questionId" element={<QuestionDetail />} /> {/* 질문 게시판 상세 페이지지 */}
          <Route path="/questions" element={<AllQuestions />} />  {/* 모든 질문 게시판 조회 */}
          <Route path="/questions/new" element={
            <ProtectedRoute>
              <QuestionCreate />
            </ProtectedRoute>
          } />  {/* 질문 게시판 작성 */}
          <Route path="/mypage" element={
            <ProtectedRoute>
              <MyPage />
            </ProtectedRoute>
          } />
          <Route path="/problem-create" element={
            <ProtectedRoute>
              <ProblemCreate />
            </ProtectedRoute>
          } />

        </Routes>
      </div>
    </div>
  );
}

export default App;