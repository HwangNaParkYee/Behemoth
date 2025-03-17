import { useState } from "react";
import ProblemSearchFilter from "../components/problem/ProblemSearchFilter";
import ProblemBoard from "../components/problem/ProblemBoard";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";

const Problems = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficulty, setDifficulty] = useState("전체");
  const [sortBy, setSortBy] = useState("latest");

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      {/* 문제 리스트 페이지 */}
      <div className="min-h-screen bg-gray-50 flex justify-center">
        <div className="w-full max-w-5xl px-4 py-6">
          {/* 검색 & 필터링 컴포넌트 */}
          <ProblemSearchFilter
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {/* 문제 리스트 */}
          <ProblemBoard searchQuery={searchQuery} difficulty={difficulty} sortBy={sortBy} />
        </div>
      </div>

      {/* 푸터 */}
      <Footer />
    </div>
  );
};

export default Problems;
