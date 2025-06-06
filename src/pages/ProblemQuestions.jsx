import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import QuestionTable from "../components/Question/QuestionTable";
import QuestionSearchBar from "../components/Question/QuestionSearchBar";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const ProblemQuestions = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await fetch(`${API_BASE}/article/findByProblemId/${id}`);
        if (!res.ok) throw new Error("데이터 요청 실패");

        const data = await res.json();

        // commentNumbers → commentCount 로 이름 맞춰줌
        const formatted = data.map((q) => ({
          ...q,
          problemNumber: q.problemNumber, // 기존 컴포넌트에서 problemNumber를 기대
          commentCount: q.commentNumbers,
        }));

        setQuestions(formatted);
        setFiltered(formatted);
      } catch (err) {
        console.error("❌ 문제별 질문 불러오기 실패:", err);
      }
    };

    fetchQuestions();
  }, [id]);

  const handleSearch = (filter, keyword) => {
    const lowerKeyword = keyword.toLowerCase();

    const result = questions.filter((q) => {
      if (!keyword.trim()) return true;

      switch (filter) {
        case "제목":
          return q.title.toLowerCase().includes(lowerKeyword);
        case "작성자":
          return q.memberId.toLowerCase().includes(lowerKeyword);
        default:
          return (
            q.title.toLowerCase().includes(lowerKeyword) ||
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
        {/* 문제 상단 버튼 */}
        <ProblemHeader id={id} />

        {/* 검색 바 - 문제 번호 전달 */}
        <QuestionSearchBar onSearch={handleSearch} problemNumber={id} />

        {/* 질문 테이블 */}
        <QuestionTable questions={filtered} />
      </div>

      <Footer />
    </div>
  );
};

export default ProblemQuestions;
