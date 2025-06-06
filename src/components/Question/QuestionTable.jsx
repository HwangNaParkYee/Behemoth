import { useNavigate } from "react-router-dom";

const QuestionTable = ({ questions = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-800 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-blue-600 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
          </svg>
          질문 목록
        </h2>
        <div className="text-sm text-gray-500">
          총 <span className="font-medium text-blue-600">{questions.length}</span>개의 질문
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left border-b border-gray-200">
                <th className="px-6 py-3 font-semibold text-gray-600">ID</th>
                <th className="px-6 py-3 font-semibold text-gray-600">문제 번호</th>
                <th className="px-6 py-3 font-semibold text-gray-600">제목</th>
                <th className="px-6 py-3 font-semibold text-gray-600">작성자</th>
                <th className="px-6 py-3 font-semibold text-gray-600">작성 시간</th>
                <th className="px-6 py-3 font-semibold text-gray-600 text-center">좋아요</th>
                <th className="px-6 py-3 font-semibold text-gray-600 text-center">댓글</th>
              </tr>
            </thead>
            <tbody>
              {questions.length > 0 ? (
                questions.map((question) => (
                  <tr
                    key={question.id}
                    className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{question.id}</td>

                    <td
                      className="px-6 py-4 font-medium text-blue-600 cursor-pointer hover:text-blue-800 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/problem/${question.problemId}`);
                      }}
                    >
                      {question.problemNumber}
                    </td>

                    <td
                      className="px-6 py-4 cursor-pointer"
                      onClick={() => navigate(`/questions/${question.id}`)}
                    >
                      <div className="font-medium text-blue-700 hover:text-blue-900 transition-colors">
                        {question.title}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-gray-700">{question.memberId}</td>

                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {new Date(question.updateDate).toLocaleString()}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500 mr-1">
                          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                        </svg>
                        <span className="font-medium text-gray-700">{question.likes || 0}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-blue-500 mr-1">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                        </svg>
                        <span className="font-medium text-gray-700">{question.commentCount || 0}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-10 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 mb-4 text-gray-300">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                      </svg>
                      <p className="text-lg font-medium">질문이 없습니다.</p>
                      <p className="text-sm mt-1">첫 번째 질문을 작성해보세요!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-center">
          <div className="text-xs text-gray-500"></div>
        </div>
      </div>
    </div>
  );
};

export default QuestionTable;
