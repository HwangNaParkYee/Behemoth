const Footer = () => {
    return (
      <footer className="bg-gray-100 py-10 mt-10 text-gray-700">
        <div className="container mx-auto px-6">
          {/* 상단: 3개 섹션 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* 왼쪽: 소개 */}
            <div>
              <h2 className="text-lg font-semibold">회사 소개</h2>
              <p className="mt-2 text-sm text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
              <div className="mt-4">
                <img src="https://via.placeholder.com/100" alt="Google 100" />
              </div>
            </div>
  
            {/* 가운데: 링크 목록 */}
            <div>
              <h2 className="text-lg font-semibold">Links</h2>
              <ul className="mt-2 text-sm">
                <li><a href="#" className="hover:text-purple-600">About Us</a></li>
                <li><a href="#" className="hover:text-purple-600">Services</a></li>
                <li><a href="#" className="hover:text-purple-600">Case Studies</a></li>
                <li><a href="#" className="hover:text-purple-600">How It Works</a></li>
                <li><a href="#" className="hover:text-purple-600">Blog</a></li>
                <li><a href="#" className="hover:text-purple-600">Careers</a></li>
              </ul>
            </div>
  
            {/* 오른쪽: 연락처 */}
            <div>
              <h2 className="text-lg font-semibold">Contact us</h2>
              <p className="mt-2 text-sm text-gray-600">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              </p>
              <p className="mt-2 text-sm text-gray-600">+923138561921</p>
            </div>
          </div>
  
          {/* 하단: 소셜 미디어 아이콘 */}
          <div className="flex justify-center space-x-4 mt-6">
            <a href="#" className="text-gray-600 hover:text-purple-600">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
  
          {/* 저작권 정보 */}
          <div className="text-center text-sm text-gray-500 mt-6">
            © 2023 Copyright by IK Developers. All rights reserved.
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  