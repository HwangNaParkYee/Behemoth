import { useState } from "react";
import { useNavigate } from "react-router-dom";

const QuestionSearchBar = ({ onSearch }) => {
  const [filter, setFilter] = useState("전체");
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate(); // 페이지 이동용

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(filter, keyword);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-4 justify-between">
      <div className="flex items-center gap-3">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-md px-2 py-1 text-sm"
        >
          <option value="전체">전체</option>
          <option value="제목">제목</option>
          <option value="문제 번호">문제 번호</option>
          <option value="작성자">작성자</option>
        </select>

        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="검색어를 입력하세요"
          className="border border-gray-300 rounded-md px-3 py-1 text-sm w-64"
        />

        <button
          type="submit"
          className="bg-gray-700 hover:bg-black text-white px-4 py-1.5 rounded-md text-sm"
        >
          검색
        </button>
      </div>

      {/* ✍ 게시글 작성 버튼 */}
      <button
        type="button"
        onClick={() => navigate("/questions/new")}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-md text-sm"
      >
        ✍ 게시글 작성
      </button>
    </form>
  );
};

export default QuestionSearchBar;
