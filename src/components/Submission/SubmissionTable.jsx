import { useNavigate } from "react-router-dom";

const SubmissionTable = ({ submissions }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full border border-gray-300 rounded-lg">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-400">
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">문제 번호</th>
            <th className="px-4 py-2">사용자 ID</th>
            <th className="px-4 py-2">제출 답안</th>
            <th className="px-4 py-2">제출 날짜</th>
            <th className="px-4 py-2">결과</th>
          </tr>
        </thead>
        <tbody>
          {submissions.length > 0 ? (
            submissions.map((submission, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="px-4 py-2">{submission.id}</td>
                <td className="px-4 py-2">{submission.problemNumber}</td>
                <td className="px-4 py-2">{submission.memberId}</td>
                <td 
                  className="px-4 py-2 text-blue-600 cursor-pointer hover:underline"
                  onClick={() => navigate(`/submission/${submission.id}`)}
                >
                  {submission.answer.length > 20
                    ? submission.answer.substring(0, 20) + "..."
                    : submission.answer}
                </td>
                <td className="px-4 py-2">{new Date(submission.createDate).toLocaleString()}</td>
                <td className="px-4 py-2">
                  {submission.isRight ? (
                    <span className="text-green-600 font-bold">맞았습니다!</span>
                  ) : (
                    <span className="text-red-600 font-bold">틀렸습니다!</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center py-4 text-gray-500">
                제출 기록이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SubmissionTable;
