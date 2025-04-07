// 📁 components/PublicComponents/Header.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const Header = () => {
  const [userId, setUserId] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  
  useEffect(() => {
    // 토큰으로 사용자 정보 가져오기
    const token = localStorage.getItem("token");
    if (token) {
      const fetchUserId = async () => {
        try {
          const response = await fetch(`${API_BASE}/getMemberId`, {
            headers: { Authorization: `${token}` },
          });
          if (response.ok) {
            const memberId = await response.text();
            setUserId(memberId);
          } else {
            setUserId(null);
          }
        } catch {
          setUserId(null);
        } finally {
          setIsLoading(false);
        }
      };
      fetchUserId();
    } else {
      setUserId(null);
      setIsLoading(false);
    }
  
    // ✅ 페이지 경로가 바뀔 때 드롭다운 닫기
    setDropdownOpen(false);
  }, [location]);
  

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUserId(null);
    setDropdownOpen(false); // ✅ 로그아웃 시 드롭다운 닫기
    navigate("/");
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
