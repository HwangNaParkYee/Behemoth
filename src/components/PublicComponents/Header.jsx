import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const Header = () => {
  const [userId, setUserId] = useState(null); // 로그인된 사용자 ID 상태
  const [dropdownOpen, setDropdownOpen] = useState(false); // 드롭다운 상태
  const navigate = useNavigate();
  const location = useLocation(); // 페이지 URL 변경 감지

  // 페이지 변경 시마다 localStorage에서 사용자 정보를 업데이트
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      const fetchUserId = async () => {
        try {
          const response = await fetch(`${API_BASE}/getMemberId`, {
            method: "GET",
            headers: {
              Authorization: `${token}`,
            },
          });

          if (response.ok) {
            const memberId = await response.text();
            setUserId(memberId); // 사용자 아이디 저장
          } else {
            console.error("사용자 정보 가져오기 실패");
            setUserId(null);
          }
        } catch (error) {
          console.error("서버와의 통신 오류:", error);
          setUserId(null);
        }
      };

      fetchUserId();
    } else {
      setUserId(null);
    }
  }, [location]);

  // 로그아웃 처리
  const handleLogout = () => {
    localStorage.removeItem("token"); // 토큰 삭제
    setUserId(null); // 사용자 아이디 상태 초기화
    navigate("/"); // 홈으로 리디렉션
  };

  return (
    <header className="bg-white shadow-md py-6 fixed top-0 w-full z-50">
      <div className="w-full max-w-5xl mx-auto flex justify-between items-center px-4">
        {/* 로고 */}
        <Link to="/" className="text-xl font-bold text-gray-800">
          Kernel Quest
        </Link>

        {/* 네비게이션 메뉴 */}
        <nav>
          <ul className="flex space-x-4 text-sm">
            <li>
              <Link to="/about" className="hover:text-blue-600 transform hover:scale-105 transition-all duration-200">
                소개
              </Link>
            </li>
            <li>
              <Link to="/problems" className="hover:text-blue-600 transform hover:scale-105 transition-all duration-200">
                문제 게시판
              </Link>
            </li>
            <li>
              <Link to="/questions" className="hover:text-blue-600 transform hover:scale-105 transition-all duration-200">
                질문 게시판
              </Link>
            </li>

            {userId ? (
              // 로그인한 경우: 회원가입 버튼 숨기기 & 아이디 클릭 시 드롭다운
              <li className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="text-gray-800 focus:outline-none transform hover:scale-105 transition-all duration-200"
                >
                  <span className="text-green-600">안녕하세요, {userId}님</span> ▼
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-300 rounded-md shadow-lg">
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
              // 로그인하지 않은 경우: 회원가입 & 로그인 버튼 표시
              <>
                <li>
                  <Link to="/signup" className="hover:text-blue-600 transform hover:scale-105 transition-all duration-200">
                    회원가입
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
                  >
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
