import { useNavigate, useLocation } from "react-router-dom";

const ProblemHeader = ({ id }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 현재 경로에 따라 활성 탭 결정
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex flex-wrap bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      <button
        className={`px-6 py-3 font-medium transition-all duration-200 flex items-center ${
          isActive(`/problem/${id}`) 
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" 
            : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
        }`}
        onClick={() => navigate(`/problem/${id}`)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
        </svg>
        문제
      </button>
      <button
        className={`px-6 py-3 font-medium transition-all duration-200 flex items-center ${
          isActive(`/problem/${id}/submissions`) 
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" 
            : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
        }`}
        onClick={() => navigate(`/problem/${id}/submissions`)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
        </svg>
        제출현황
      </button>
      <button
        className={`px-6 py-3 font-medium transition-all duration-200 flex items-center ${
          isActive(`/problem/${id}/my-submissions`) 
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" 
            : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
        }`}
        onClick={() => navigate(`/problem/${id}/my-submissions`)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
        내 제출
      </button>
      <button
        className={`px-6 py-3 font-medium transition-all duration-200 flex items-center ${
          isActive(`/problem/${id}/questions`) 
            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white" 
            : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
        }`}
        onClick={() => navigate(`/problem/${id}/questions`)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
        </svg>
        질문 게시판
      </button>
    </div>
  );
};

export default ProblemHeader;
