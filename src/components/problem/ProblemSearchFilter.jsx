const ProblemSearchFilter = ({ searchQuery, setSearchQuery, difficulty, setDifficulty, sortBy, setSortBy }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* 검색창 */}
        <div className="relative flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder="찾고 싶은 문제를 입력하세요..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2.5 pl-10 pr-4 bg-gray-50 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          {/* 난이도 선택 */}
          <div className="relative flex-1 md:flex-none md:w-36">
            <label htmlFor="difficulty" className="block text-xs font-medium text-gray-500 mb-1 ml-1">난이도</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full py-2 px-3 bg-gray-50 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all"
            >
              <option value="전체">모든 난이도</option>
              <option value="1">Lv.1 (쉬움)</option>
              <option value="2">Lv.2 (보통)</option>
              <option value="3">Lv.3 (어려움)</option>
              <option value="4">Lv.4 (매우 어려움)</option>
              <option value="5">Lv.5 (전문가)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 top-5 flex items-center px-2 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
          </div>

          {/* 정렬 선택 */}
          <div className="relative flex-1 md:flex-none md:w-36">
            <label htmlFor="sortBy" className="block text-xs font-medium text-gray-500 mb-1 ml-1">정렬 기준</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full py-2 px-3 bg-gray-50 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none transition-all"
            >
              <option value="number">번호순</option>
              <option value="solved">완료한 사람순</option>
              <option value="successRate">정답률순</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 top-5 flex items-center px-2 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {searchQuery && (
        <div className="mt-3 text-sm text-gray-500">
          <span className="font-medium text-blue-600">"{searchQuery}"</span>에 대한 검색 결과
        </div>
      )}
    </div>
  );
};

export default ProblemSearchFilter;
