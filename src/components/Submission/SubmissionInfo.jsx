const SubmissionInfo = ({ submission, submissionId }) => {
    return (
      <div className="overflow-x-auto rounded-lg border border-gray-300">
        <table className="w-full border-collapse text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="p-2 text-left">제출 ID</th>
              <th className="p-2 text-left">문제 번호</th>
              <th className="p-2 text-left">사용자</th>
              <th className="p-2 text-left">제출 날짜</th>
              <th className="p-2 text-left">정답 여부</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="p-2">{submissionId}</td>
              <td className="p-2">{submission.problemNumber}</td>
              <td className="p-2">{submission.memberId}</td>
              <td className="p-2">{new Date(submission.createDate).toLocaleString()}</td>
              <td className="p-2">
                {submission.isRight ? (
                  <span className="text-green-600 font-bold">✅ 정답</span>
                ) : (
                  <span className="text-red-600 font-bold">❌ 오답</span>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  
  export default SubmissionInfo;
  