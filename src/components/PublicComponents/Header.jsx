import { Link } from "react-router-dom";

const Header = () => {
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
            <li>
              <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition">
                로그인
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
