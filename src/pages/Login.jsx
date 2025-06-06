import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/PublicComponents/Footer";

const API_BASE = import.meta.env.VITE_API_BASE_URL;


const Login = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate(); // 로그인 성공 시 이동

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("로그인 시도:", { userId, password, rememberMe });
    
    try {
      console.log(`${API_BASE}/login 요청 시작`);
      
      // 로그인 전 상태 확인
      console.log("로그인 전 쿠키:", document.cookie);
      
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // HTTP-only 쿠키 받기 위해 필수
        body: JSON.stringify({ memberId: userId, password }),
      });
      
      console.log("로그인 응답 상태:", response.status);
      console.log("로그인 응답 헤더:", [...response.headers.entries()]);
      
      if (response.ok) {
        console.log("로그인 성공");
        alert("로그인 성공!");
        
        // 사용자 정보 즉시 조회하여 상태 업데이트
        try {
          const meResponse = await fetch(`${API_BASE}/me`, {
            method: "GET",
            credentials: "include",
            cache: "no-store"
          });
          
          console.log("me API 응답:", meResponse.status);
          
          if (meResponse.ok) {
            const userData = await meResponse.json();
            console.log("사용자 정보:", userData);
          }
        } catch (err) {
          console.error("사용자 정보 조회 실패:", err);
        }
        
        // 쿠키가 브라우저에 제대로 설정되었는지 확인
        console.log("로그인 후 쿠키:", document.cookie);
        
        // 페이지 새로고침 (약간 지연 후)
        setTimeout(() => {
          window.location.href = "/";
        }, 300);
      } else {
        const errorText = await response.text();
        console.error("로그인 실패:", errorText);
        alert("로그인 실패. 아이디 또는 비밀번호를 확인하세요.");
      }
    } catch (error) {
      console.error("로그인 요청 오류:", error);
      alert("서버 연결에 문제가 발생했습니다.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="flex-grow flex justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center justify-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-7 h-7 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
            </Link>
            <h2 className="mt-4 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              CLI Quest에 로그인
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              코딩 실력을 키워가는 여정을 계속해보세요.
            </p>
          </div>

          <div className="bg-white py-8 px-10 shadow-xl rounded-xl border border-gray-100">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">아이디</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    placeholder="사용자 아이디를 입력하세요"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="비밀번호를 입력하세요"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    로그인 상태 유지
                  </label>
                </div>

                <div className="text-sm">
                  <Link to="#" className="text-blue-600 hover:text-blue-800 font-medium">
                    비밀번호를 잊으셨나요?
                  </Link>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                >
                  로그인
                </button>
              </div>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">또는</span>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">아직 계정이 없으신가요?</p>
                <Link 
                  to="/signup" 
                  className="mt-2 w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
                >
                  CLI Quest 회원가입
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;