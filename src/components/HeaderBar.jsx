import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const HeaderBar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  // useNavigate 훅을 사용하여 페이지 이동 처리
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsLoggedIn(true);
    setUserId('사용자아이디');
    
    // 로그인 버튼 클릭 시 로그인 페이지로 이동
    navigate('/login');  // 로그인 페이지로 이동
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserId(null);
  };

  return (
    <header className="bg-gray-800 text-white p-4 fixed top-0 left-0 w-full z-10 shadow-lg">
      <div className="flex justify-between items-center max-w-screen-xl mx-auto">
        {/* 왼쪽 로고 */}
        <div className="text-2xl font-bold">
          <Link to="/">KernelQuest</Link>
        </div>

        {/* 중앙 메뉴 */}
        <div className="flex space-x-6">
          {/* 문제 게시판을 /board로 이동 */}
          <Link to="/board" className="hover:text-gray-400">문제 게시판</Link>
          <Link to="/questions" className="hover:text-gray-400">질문 게시판</Link>
          <Link to="/grading" className="hover:text-gray-400">채점 현황</Link>
        </div>

        {/* 오른쪽 로그인/회원가입/로그아웃 */}
        <div className="flex space-x-4">
          {!isLoggedIn ? (
            <>
              {/* 로그인 버튼 클릭 시 로그인 페이지로 이동 */}
              <button onClick={handleLogin} className="hover:text-gray-400">로그인</button>
              <Link to="/signup" className="hover:text-gray-400">회원가입</Link>
            </>
          ) : (
            <>
              <span>{userId}님</span>
              <button onClick={handleLogout} className="hover:text-gray-400">로그아웃</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default HeaderBar;
