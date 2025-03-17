import { useNavigate } from "react-router-dom";

const ProblemHeader = ({ id }) => {
  const navigate = useNavigate();

  return (
    <div className="flex space-x-4 mb-4">
      <button
        className="px-4 py-2 hover:bg-blue-200 text-black rounded-lg font-semibold"
        onClick={() => navigate(`/problem/${id}/submissions`)}
      >
        제출현황
      </button>
      <button
        className="px-4 py-2 hover:bg-blue-200 text-black rounded-lg font-semibold"
        onClick={() => navigate(`/problem/${id}/my-submissions`)}
      >
        내 제출
      </button>
      <button
        className="px-4 py-2  hover:bg-blue-200 text-black rounded-lg font-semibold"
        onClick={() => navigate(`/problem/${id}/questions`)}
      >
        질문 게시판
      </button>
    </div>
  );
};

export default ProblemHeader;
