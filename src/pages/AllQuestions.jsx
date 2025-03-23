import { useEffect, useState } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionTable from "../components/Question/QuestionTable";
import QuestionSearchBar from "../components/Question/QuestionSearchBar"; // 🔍 검색바 추가

const AllQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const dummyQuestions = [
      {
        id: 1,
        problemNumber: 1000,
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
        problemNumber: 1001,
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
    setFiltered(dummyQuestions); // 초기값 설정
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
