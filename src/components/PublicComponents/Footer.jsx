const Footer = () => {
  return (
    <footer className="bg-gray-100 py-10 mt- text-gray-700">
      <div className="w-full max-w-5xl mx-auto px-6">
        {/* 상단: 3개 섹션 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* 왼쪽: 소개 */}
          <div>
            <h2 className="text-lg font-semibold">About Us</h2>
            <p className="mt-2 text-sm text-gray-600">
              We provide an interactive platform for mastering real Linux CLI skills.
            </p>

            <div className="mt-4">
            </div>
          </div>

          {/* 가운데: 링크 목록 */}
          <div>
            <h2 className="text-lg font-semibold">Links</h2>
            <ul className="mt-2 text-sm">
              <li><a href="#" className="hover:text-blue-600">About Us</a></li>
              <li><a href="#" className="hover:text-blue-600">Services</a></li>
              <li><a href="#" className="hover:text-blue-600">Case Studies</a></li>
              <li><a href="#" className="hover:text-blue-600">How It Works</a></li>
              <li><a href="#" className="hover:text-blue-600">Blog</a></li>
              <li><a href="#" className="hover:text-blue-600">Careers</a></li>
            </ul>
          </div>

          {/* 오른쪽: 연락처 */}
          <div>
            <h2 className="text-lg font-semibold">Contact us</h2>
            <p className="mt-2 text-sm text-gray-600">
              Email: ttotto0421@gmail.com <br/>
              GitHub: <a href="https://github.com/ttotto0421" className="hover:text-blue-600">https://github.com/ttotto0421</a>
            </p>
            <p className="mt-2 text-sm text-gray-600">+ 010-8781-6602</p>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 mt-6">
          © 2025 passione Graduation work
        </div>
      </div>
    </footer>
  );
};

export default Footer;
