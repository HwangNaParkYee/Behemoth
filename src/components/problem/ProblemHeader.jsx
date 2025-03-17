import { useNavigate, useLocation } from "react-router-dom";

const ProblemHeader = ({ id }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex space-x-4 mb-4">
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          location.pathname === `/problem/${id}` ? "bg-blue-500 text-white" : "hover:bg-blue-200 text-black"
        }`}
        onClick={() => navigate(`/problem/${id}`)}
      >
        문제
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          location.pathname === `/problem/${id}/submissions` ? "bg-blue-500 text-white" : "hover:bg-blue-200 text-black"
        }`}
        onClick={() => navigate(`/problem/${id}/submissions`)}
      >
        제출현황
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          location.pathname === `/problem/${id}/my-submissions` ? "bg-blue-500 text-white" : "hover:bg-blue-200 text-black"
        }`}
        onClick={() => navigate(`/problem/${id}/my-submissions`)}
      >
        내 제출
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          location.pathname === `/problem/${id}/questions` ? "bg-blue-500 text-white" : "hover:bg-blue-200 text-black"
        }`}
        onClick={() => navigate(`/problem/${id}/questions`)}
      >
        질문 게시판
      </button>
    </div>
  );
};

export default ProblemHeader;
