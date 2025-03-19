import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const [userId, setUserId] = useState(null); // 로그인된 사용자 ID 상태
  const navigate = useNavigate();
  const location = useLocation(); // 페이지 URL 변경 감지

  // 페이지 변경 시마다 localStorage에서 사용자 정보를 업데이트
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      const fetchUserId = async () => {
        try {
          const response = await fetch("http://localhost:8080/getMemberId", {
            method: "GET",
            headers: {
              "Authorization": `${token}`,
            },
          });

          if (response.ok) {
            const memberId = await response.text();
            setUserId(memberId); // 사용자 아이디 저장
          } else {
            console.error("사용자 정보 가져오기 실패");
            setUserId(null); // 오류 발생 시 사용자 ID 초기화
          }
        } catch (error) {
          console.error("서버와의 통신 오류:", error);
          setUserId(null); // 서버 오류 시 사용자 ID 초기화
        }
      };

      fetchUserId();
    } else {
      setUserId(null); // 토큰이 없으면 사용자 ID 초기화
    }
  }, [location]); // location이 변경될 때마다 실행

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
          Linux Master
        </Link>

        {/* 네비게이션 메뉴 */}
        <nav>
          <ul className="flex space-x-4 text-sm">
            <li>
              <Link to="/about" className="hover:text-blue-600">소개</Link>
            </li>
            <li>
              <Link to="/problems" className="hover:text-blue-600">문제 게시판</Link>
            </li>
            <li>
              <Link to="/questions" className="hover:text-blue-600">질문 게시판</Link>
            </li>
            <li>
              <Link to="/signup" className="hover:text-blue-600">회원가입</Link>
            </li>

            {userId ? (
              <>
                <li className="text-gray-800">안녕하세요, {userId}님</li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition"
                  >
                    로그아웃
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition">
                  로그인
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
