import { useEffect, useState } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionTable from "../components/Question/QuestionTable";
import QuestionSearchBar from "../components/Question/QuestionSearchBar";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const AllQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`${API_BASE}/article/findByAll`);
        if (!res.ok) throw new Error("질문 목록을 불러오지 못했습니다.");

        const data = await res.json();

        // 백엔드 응답을 프론트 형식에 맞게 매핑
        const mapped = data.map((q) => ({
          id: q.id,
          problemNumber: q.problemNumber,
          problemId: q.problemId,
          title: q.title,
          content: "", // content는 상세 요청에서 받으므로 여기선 생략
          code: "",    // code도 생략
          memberId: q.memberId,
          likes: q.likes,
          updateDate: q.updateDate,
          commentCount: q.commentsNumber,
        }));

        setQuestions(mapped);
        setFiltered(mapped);
      } catch (err) {
        console.error("❌ 에러:", err);
        alert("질문 데이터를 불러오는 중 오류가 발생했습니다.");
      }
    };

    fetchQuestions();
  }, []);

  // 검색 필터 처리 함수
  const handleSearch = (filter, keyword) => {
    const lowerKeyword = keyword.toLowerCase();

    const result = questions.filter((q) => {
      if (!keyword.trim()) return true;

      switch (filter) {
        case "제목":
          return q.title.toLowerCase().includes(lowerKeyword);
        case "문제 번호":
          return q.problemNumber.toString().includes(lowerKeyword);
        case "작성자":
          return q.memberId.toLowerCase().includes(lowerKeyword);
        default: // 전체
          return (
            q.title.toLowerCase().includes(lowerKeyword) ||
            q.problemNumber.toString().includes(lowerKeyword) ||
            q.memberId.toLowerCase().includes(lowerKeyword)
          );
      }
    });

    setFiltered(result);
  };

  return (
    <div className="w-full">
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-xl font-bold text-gray-800">📋 전체 질문 게시판</h1>

        {/* 🔍 검색 바 추가 */}
        <QuestionSearchBar onSearch={handleSearch} />

        {/* 질문 테이블 표시 */}
        <QuestionTable questions={filtered} />
      </div>

      <Footer />
    </div>
  );
};

export default AllQuestions;
