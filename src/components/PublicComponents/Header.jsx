// 📁 components/PublicComponents/Header.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUserInfo, logout } from "../../utils/auth";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const Header = () => {
  const [userId, setUserId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  
  // 현재 쿠키 상태를 콘솔에 출력하는 함수
  const logCookies = () => {
    console.log("현재 쿠키 상태:", document.cookie);
  };

  useEffect(() => {
    // 컴포넌트 마운트 시 쿠키 상태 확인
    logCookies();
    
    // HTTP-only 쿠키 방식으로 사용자 정보 가져오기
    const fetchUserId = async () => {
      try {
        console.log("Header - 사용자 정보 요청 시작");
        
        // 먼저 쿠키가 있는지 확인
        logCookies();
        
        const response = await fetch(`${API_BASE}/me`, {
          method: "GET",
          credentials: "include", // HTTP-only 쿠키를 포함하여 요청
          headers: {
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0"
          }
        });
        
        console.log("Header - 응답 상태:", response.status);
        console.log("Header - 응답 헤더:", [...response.headers.entries()]);
        
        if (response.ok) {
          const userData = await response.json();
          console.log("Header - 사용자 데이터:", userData);
          // 백엔드 응답이 username을 반환하므로 이를 사용
          setUserId(userData.username);
        } else {
          console.log("Header - 사용자 정보 없음");
          setUserId(null);
        }
      } catch (error) {
        console.error("Header - 사용자 정보 가져오기 실패:", error);
        setUserId(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUserId();
  
    // ✅ 페이지 경로가 바뀔 때 드롭다운 닫기
    setDropdownOpen(false);
    
    // 10ms 간격으로 3번 시도 (비동기 처리 문제 해결을 위한 임시 방법)
    const retryIntervals = [10, 500, 1000];
    
    retryIntervals.forEach(delay => {
      setTimeout(() => {
        console.log(`${delay}ms 후 재시도`);
        fetchUserId();
      }, delay);
    });
    
  }, [location]);
  

  const handleLogout = async () => {
    try {
      console.log("로그아웃 요청 시작");
      console.log("로그아웃 전 쿠키:", document.cookie);
      
      const response = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
      });
      
      console.log("로그아웃 응답 상태:", response.status);
      console.log("로그아웃 응답 헤더:", [...response.headers.entries()]);
      
      if (response.ok) {
        console.log("로그아웃 성공");
        setUserId(null);
        setDropdownOpen(false); // ✅ 로그아웃 시 드롭다운 닫기
        
        console.log("로그아웃 후 쿠키:", document.cookie);
        
        // 페이지 새로고침 (쿠키 처리를 위해 약간 지연)
        setTimeout(() => {
          window.location.href = "/";
        }, 300);
      } else {
        console.error("로그아웃 실패");
      }
    } catch (error) {
      console.error("로그아웃 요청 오류:", error);
    }
  };

  return (
    <header className="bg-white shadow-md py-3 fixed top-0 w-full z-50">
      <div className="w-full max-w-6xl mx-auto flex justify-between items-center px-6">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              CLI Quest
            </span>
            <span className="text-xs text-gray-500 -mt-1"></span>
          </div>
        </Link>
        
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-1">
            <li>
              <Link to="/problems" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                문제 게시판
              </Link>
            </li>
            <li>
              <Link to="/questions" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                질문 게시판
              </Link>
            </li>
            <li>
              <Link to="/problem-create" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                문제 만들기
              </Link>
            </li>
            {isLoading ? (
              <li className="text-gray-400 px-3 py-2 text-sm">
                <div className="flex items-center space-x-1">
                  <div className="w-1 h-1 rounded-full bg-gray-400 animate-pulse"></div>
                  <div className="w-1 h-1 rounded-full bg-gray-400 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-1 h-1 rounded-full bg-gray-400 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </li>
            ) : userId ? (
              <li className="relative">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)} 
                  className="flex items-center space-x-1 px-3 py-2 text-sm rounded-md hover:bg-blue-50 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white font-medium text-xs">
                    {userId.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-gray-700">{userId}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-100 rounded-lg shadow-lg overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{userId}님</p>
                      <p className="text-xs text-gray-500 mt-0.5">CLI Quest 학습자</p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/mypage"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-2 text-gray-500">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        마이페이지
                      </Link>
                    </div>
                    <div className="py-1 border-t border-gray-100">
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                        </svg>
                        로그아웃
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ) : (
              <>
                <li>
                  <Link to="/signup" className="px-3 py-2 text-sm text-gray-700 hover:text-blue-600 rounded-md hover:bg-blue-50 transition-colors">
                    회원가입
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="ml-2 px-4 py-2 text-sm bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-md hover:shadow-md transition-all">
                    로그인
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
