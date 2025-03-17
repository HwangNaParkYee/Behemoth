import { useState } from "react";
import ProblemBoard from "../components/ProblemBoard";

const Problems = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficulty, setDifficulty] = useState("전체");
  const [sortBy, setSortBy] = useState("latest");

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-5xl px-4 py-6">
        {/* 검색 & 필터 영역 */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-4 w-full">
          <h2 className="text-lg font-bold mb-3">🔍 문제 검색 & 필터</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {/* 검색창 */}
            <input
              type="text"
              placeholder="문제 검색"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
            />

            {/* 난이도 선택 */}
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="전체">전체 난이도</option>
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
              className="w-full p-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="latest">최신순</option>
              <option value="solved">완료한 사람순</option>
              <option value="successRate">정답률순</option>
            </select>
          </div>
        </div>

        {/* 문제 리스트 */}
        <ProblemBoard searchQuery={searchQuery} difficulty={difficulty} sortBy={sortBy} />
      </div>
    </div>
  );
};

export default Problems;
