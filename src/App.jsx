import React from 'react';
import ProblemPage from './pages/ProblemPage';  // ProblemPage 임포트 추가
import ProblemDetailPage from './pages/ProblemDetailPage';  // ProblemDetailPage 임포트 추가
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';  // HeaderBar 임포트
import Home from "./pages/Home"; // 추가된 메인 페이지
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

function App() {
  return (
    <div>
      {/* HeaderBar를 모든 페이지에 추가 */}
      <Header />
      {/* 상단에 고정된 헤더 아래에 다른 페이지 렌더링 */}
      <div className="pt-20"> {/* pt-20: 상단 네비게이션 바 아래로 여백을 줍니다 */}
        <Routes>
         <Route path="/home" element={<Home />} /> {/* 메인 페이지 추가 */}
          <Route path="/board" element={<ProblemPage />} /> {/* 문제 게시판 페이지 */}
          <Route path="/login" element={<Login />} /> {/*로그인 페이지*/}
          <Route path="/signup" element={<SignUp />} /> {/*회원가입 페이지*/}

          <Route path="/problemDetail/:problemNumber" element={<ProblemDetailPage />} /> {/* 문제 상세 페이지 */}
        </Routes>
      </div>
    </div>
  );
}

export default App;
