import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow-md py-4 fixed top-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-6">
        {/* 로고 */}
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Behemoth
        </Link>

        {/* 네비게이션 메뉴 */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link to="/about" className="hover:text-purple-600">
                About us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-purple-600">
                Problem
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-purple-600">
                Article
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-purple-600">
                signUp
              </Link>
            </li>
            <li>
              <Link to="/contact" className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition">
                Login
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
