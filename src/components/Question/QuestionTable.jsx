import { useNavigate } from "react-router-dom";

const QuestionTable = ({ questions = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full border border-gray-300 rounded-lg overflow-x-auto">
      <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="bg-gray-100 text-gray-700 border-b-2 border-gray-400">
          <th className="px-4 py-2 border border-gray-300">질문 ID</th>
          <th className="px-4 py-2 border border-gray-300">문제 번호</th>
          <th className="px-4 py-2 border border-gray-300">제목</th>
          <th className="px-4 py-2 border border-gray-300">작성자</th>
          <th className="px-4 py-2 border border-gray-300">작성 시간</th>
          <th className="px-4 py-2 border border-gray-300">좋아요</th>
          <th className="px-4 py-2 border border-gray-300">댓글 수</th>
        </tr>
      </thead>
        <tbody>
          {questions.length > 0 ? (
            questions.map((question) => (
              <tr
                key={question.id}
                className="hover:bg-gray-100 transition"
              >
                <td className="px-4 py-2 border border-gray-300">{question.id}</td>

                <td
                  className="px-4 py-2 border border-gray-300 text-blue-600 underline cursor-pointer"
                  onClick={() => navigate(`/problem/${question.problemNumber}`)}
                >
                  {question.problemNumber}
                </td>

                <td
                  className="px-4 py-2 border border-gray-300 text-blue-700 hover:underline cursor-pointer"
                  onClick={() => navigate(`/questions/${question.id}`)}
                >
                  {question.title}
                </td>

                <td className="px-4 py-2 border border-gray-300">{question.memberId}</td>

                <td className="px-4 py-2 border border-gray-300">
                  {new Date(question.updateDate).toLocaleString()}
                </td>

                <td className="px-4 py-2 border border-gray-300 text-center">
                  ❤️ {question.likes || 0}
                </td>

                <td className="px-4 py-2 border border-gray-300 text-center">
                  {question.commentCount || 0}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center py-4 text-gray-500 border border-gray-300">
                질문이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default QuestionTable;
