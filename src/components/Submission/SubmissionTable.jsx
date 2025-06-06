import { useNavigate } from "react-router-dom";

const SubmissionTable = ({ submissions }) => {
  const navigate = useNavigate();

  // 결과에 따른 스타일 및 아이콘 반환
  const getResultStyle = (isRight) => {
    return isRight 
      ? { 
          className: "bg-green-100 text-green-800 py-1 px-3 rounded-full text-xs font-semibold flex items-center justify-center",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          text: "정답"
        }
      : {
          className: "bg-red-100 text-red-800 py-1 px-3 rounded-full text-xs font-semibold flex items-center justify-center",
          icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ),
          text: "오답"
        };
  };

  // 날짜 포맷팅 함수
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins}분 전`;
    } else if (diffHours < 24) {
      return `${diffHours}시간 전`;
    } else if (diffDays < 7) {
      return `${diffDays}일 전`;
    } else {
      return date.toLocaleDateString('ko-KR', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-lg">제출 목록</h3>
        <div className="text-sm text-gray-500">총 {submissions.length}개의 제출</div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-6 py-3 text-left font-semibold">ID</th>
              <th className="px-6 py-3 text-left font-semibold">문제 번호</th>
              <th className="px-6 py-3 text-left font-semibold">사용자</th>
              <th className="px-6 py-3 text-left font-semibold">제출 답안</th>
              <th className="px-6 py-3 text-left font-semibold">제출 시간</th>
              <th className="px-6 py-3 text-center font-semibold">결과</th>
            </tr>
          </thead>
          <tbody>
            {submissions.length > 0 ? (
              submissions.map((submission, index) => {
                const resultStyle = getResultStyle(submission.isRight);
                
                return (
                  <tr 
                    key={index} 
                    className="border-b border-gray-100 hover:bg-blue-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/submission/${submission.id}`)}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{submission.id}</td>
                    <td className="px-6 py-4 text-blue-700 font-medium">{submission.problemNumber}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold mr-2">
                          {submission.memberId.charAt(0).toUpperCase()}
                        </div>
                        <span>{submission.memberId}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-gray-600">
                      <div className="bg-gray-100 px-3 py-1 rounded-md">
                        {submission.answer.length > 30
                          ? submission.answer.substring(0, 30) + "..."
                          : submission.answer}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {formatDate(submission.createDate)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <div className={resultStyle.className}>
                          {resultStyle.icon}
                          {resultStyle.text}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-gray-300 mb-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                    <p className="text-lg font-medium">제출 기록이 없습니다</p>
                    <p className="text-sm text-gray-400 mt-1">문제를 풀고 답안을 제출해보세요.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SubmissionTable;
