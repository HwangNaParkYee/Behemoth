const ProblemSearchFilter = ({ searchQuery, setSearchQuery, difficulty, setDifficulty, sortBy, setSortBy }) => {
    return (
      <div className="flex items-center justify-between gap-3 mb-4">
        {/* 검색창 */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="찾고 싶은 문제를 입력하세요..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-4 pr-10 bg-transparent text-gray-700 border-b border-gray-300 focus:border-blue-500 focus:ring-0"
          />
          <button className="absolute right-3 top-2 text-gray-500 hover:text-blue-500">
            🔍
          </button>
        </div>
  
        {/* 난이도 선택 */}
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="w-36 h-10 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:ring-0 text-sm"
        >
          <option value="전체">난이도</option>
          <option value="Lv.1">Lv.1</option>
          <option value="Lv.2">Lv.2</option>
          <option value="Lv.3">Lv.3</option>
          <option value="Lv.4">Lv.4</option>
          <option value="Lv.5">Lv.5</option>
        </select>
  
        {/* 정렬 선택 */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-36 h-10 bg-transparent border-b border-gray-300 focus:border-blue-500 focus:ring-0 text-sm"
        >
          <option value="latest">최신순</option>
          <option value="solved">완료한 사람순</option>
          <option value="successRate">정답률순</option>
        </select>
      </div>
    );
  };
  
  export default ProblemSearchFilter;
  