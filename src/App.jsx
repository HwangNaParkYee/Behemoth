import React from 'react';  // ProblemDetailPage 임포트 추가
import { Route, Routes } from 'react-router-dom';
import Header from './components/PublicComponents/Header';  // HeaderBar 임포트
import Home from "./pages/Home"; // 추가된 메인 페이지
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Problems from "./pages/Problems";
import ProblemDetail from "./pages/ProblemDetail";
import ProblemSubmissions from "./pages/ProblemSubmissions";
import ProblemMySubmissions from "./pages/ProblemMySubmissions";
import ProblemQuestions from "./pages/ProblemQuestions";
import SubmissionDetail from "./pages/SubmissionDetail";



function App() {
  return (
    <div>
      {/* HeaderBar를 모든 페이지에 추가 */}
      <Header />
      {/* 상단에 고정된 헤더 아래에 다른 페이지 렌더링 */}
      <div className="pt-20"> {/* pt-20: 상단 네비게이션 바 아래로 여백을 줍니다 */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problems" element={<Problems />} />  {/* ✅ 문제 게시판*/}
          <Route path="/login" element={<Login />} /> {/*로그인 페이지*/}
          <Route path="/signup" element={<SignUp />} /> {/*회원가입 페이지*/}
          <Route path="/problem/:id" element={<ProblemDetail />} /> {/* 문제 상세 페이지 */}
          <Route path="/problem/:id/submissions" element={<ProblemSubmissions />} /> {/* 문제로 필터링 된 제출현황황 */}
          <Route path="/problem/:id/my-submissions" element={<ProblemMySubmissions />} />  {/* 문제+유저로 필터링 된 제출현황 */}
          <Route path="/problem/:id/questions" element={<ProblemQuestions />} /> {/* 문제로 필터링 된 제출현황 */}
          <Route path="/submission/:submissionId" element={<SubmissionDetail />} /> {/* 제출답안 자세히 보기기 */}
        </Routes>
      </div>
    </div>
  );
}

export default App;