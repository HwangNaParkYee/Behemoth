const SubmissionInfo = ({ submission, submissionId }) => {
  // 결과에 따른 배경색 결정
  const resultBg = submission.isRight ? 'bg-green-50' : 'bg-red-50';
  const resultBorder = submission.isRight ? 'border-green-200' : 'border-red-200';
  const resultIconBg = submission.isRight ? 'bg-green-100' : 'bg-red-100';
  const resultIconColor = submission.isRight ? 'text-green-700' : 'text-red-700';
  const resultText = submission.isRight ? '정답입니다!' : '오답입니다';
  
  // 제출 날짜 형식화
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true
    };
    return new Date(dateString).toLocaleString('ko-KR', options);
  };

  return (
    <div className={`mb-6 rounded-xl overflow-hidden shadow-md border ${resultBorder}`}>
      <div className={`px-6 py-4 ${resultBg} flex items-center justify-between`}>
        <div className="flex items-center">
          <div className={`${resultIconBg} w-10 h-10 rounded-full flex items-center justify-center mr-3`}>
            {submission.isRight ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-6 h-6 ${resultIconColor}`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-6 h-6 ${resultIconColor}`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
          <div>
            <h2 className={`text-xl font-bold ${resultIconColor}`}>{resultText}</h2>
            <p className="text-sm text-gray-600">제출 ID: {submissionId}</p>
          </div>
        </div>
        <div className={`py-1 px-3 rounded-full text-xs font-medium ${
          submission.isRight ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {submission.isRight ? '통과' : '실패'}
        </div>
      </div>
      
      <div className="bg-white p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">문제 정보</h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <div className="flex items-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-600 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <span className="font-semibold text-gray-800">문제 번호:</span>
                <span className="ml-2 text-blue-700 font-medium">{submission.problemNumber}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">제출자 정보</h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
              <div className="flex items-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-600 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                <span className="font-semibold text-gray-800">사용자:</span>
                <span className="ml-2 text-gray-700">{submission.memberId}</span>
              </div>
              <div className="flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-600 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold text-gray-800">제출 시간:</span>
                <span className="ml-2 text-gray-700">{formatDate(submission.createDate)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
  
  export default SubmissionInfo;
  