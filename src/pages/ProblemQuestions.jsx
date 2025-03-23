import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import QuestionTable from "../components/Question/QuestionTable";
import QuestionSearchBar from "../components/Question/QuestionSearchBar";

const ProblemQuestions = () => {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    // ✅ 예시 데이터 (API 연동 전)
    const dummyQuestions = [
      {
        id: 1,
        problemNumber: parseInt(id),
        title: "chmod 권한 설정이 안돼요",
        content: "파일에 권한을 줬는데 실행이 안돼요. 도와주세요!",
        code: "chmod +x script.sh",
        memberId: "linux_guru",
        likes: 5,
        updateDate: "2025-03-24T10:30:00",
        commentCount: 2,
      },
      {
        id: 2,
        problemNumber: parseInt(id),
        title: "ls 옵션 정리가 안돼요",
        content: "ls -alh의 의미가 헷갈려요",
        code: "ls -alh",
        memberId: "dev_novice",
        likes: 2,
        updateDate: "2025-03-22T14:10:00",
        commentCount: 1,
      },
    ];

    setQuestions(dummyQuestions);
    setFiltered(dummyQuestions);
  }, [id]);

  // 🔍 검색 핸들러
  const handleSearch = (filter, keyword) => {
    const lowerKeyword = keyword.toLowerCase();

    const result = questions.filter((q) => {
      if (!keyword.trim()) return true;

      switch (filter) {
        case "제목":
          return q.title.toLowerCase().includes(lowerKeyword);
        case "작성자":
          return q.memberId.toLowerCase().includes(lowerKeyword);
        default: // 전체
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

        {/* 🔍 검색 바 추가 */}
        <QuestionSearchBar onSearch={handleSearch} />

        {/* 질문 목록 테이블 */}
        <QuestionTable questions={filtered} />
      </div>

      <Footer />
    </div>
  );
};

export default ProblemQuestions;
