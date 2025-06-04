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
    <header className="bg-white shadow-md py-6 fixed top-0 w-full z-50">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-xl font-bold text-gray-800">
          Kernel Quest
        </Link>
        <nav>
          <ul className="flex space-x-4 text-sm">
            <li><Link to="/about" className="hover:text-blue-600">소개</Link></li>
            <li><Link to="/problems" className="hover:text-blue-600">문제 게시판</Link></li>
            <li><Link to="/questions" className="hover:text-blue-600">질문 게시판</Link></li>
            <li><Link to="/problem-create" className="hover:text-blue-600">문제 만들기</Link></li>
            {isLoading ? (
              <li className="text-gray-400">로딩 중...</li>
            ) : userId ? (
              <li className="relative">
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="text-gray-800">
                  <span className="text-green-600">안녕하세요, {userId}님</span> ▼
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-300 rounded-md shadow-lg">
                    <Link
                      to="/mypage"
                      onClick={() => setDropdownOpen(false)} // ✅ 마이페이지 클릭 시 드롭다운 닫기
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      마이페이지
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      로그아웃
                    </button>
                  </div>
                )}
              </li>
            ) : (
              <>
                <li><Link to="/signup" className="hover:text-blue-600">회원가입</Link></li>
                <li>
                  <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700">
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
