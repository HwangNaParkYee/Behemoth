import { useState } from "react";
import { useNavigate } from "react-router-dom";

const QuestionSearchBar = ({ onSearch, problemNumber }) => {
  const [filter, setFilter] = useState("전체");
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate(); // 페이지 이동용

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filter, keyword);
  };

  // 질문 작성 페이지로 이동 시 문제 번호 전달
  const handleCreateQuestion = () => {
    if (problemNumber) {
      // 문제 번호가 있을 경우 state로 전달
      navigate("/questions/new", { state: { problemNumber } });
    } else {
      // 문제 번호가 없을 경우 일반 이동
      navigate("/questions/new");
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 w-full">
          <div className="relative flex-1">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="질문 검색..."
              className="w-full py-2.5 pl-10 pr-4 bg-gray-50 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            {keyword && (
              <button 
                onClick={() => setKeyword('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <div className="flex-none w-36">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full py-2.5 px-3 bg-gray-50 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all"
            >
              <option value="전체">전체</option>
              <option value="제목">제목</option>
              <option value="문제 번호">문제 번호</option>
              <option value="작성자">작성자</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium"
          >
            검색
          </button>
        </form>

        {/* ✍ 게시글 작성 버튼 */}
        <button
          type="button"
          onClick={handleCreateQuestion}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg text-sm font-medium flex items-center whitespace-nowrap"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
          </svg>
          질문 작성
        </button>
      </div>
      
      {keyword && (
        <div className="mt-3 text-sm text-gray-500">
          <span className="font-medium text-blue-600">"{keyword}"</span>에 대한 검색 결과
        </div>
      )}
    </div>
  );
};

export default QuestionSearchBar;
