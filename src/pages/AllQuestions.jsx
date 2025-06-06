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
        console.log("질문 목록 요청 시작");
        const res = await fetch(`${API_BASE}/article/findByAll`, {
          method: "GET",
          credentials: "include", // 쿠키를 포함하여 요청
          headers: {
            "Cache-Control": "no-cache" // 캐시 방지
          }
        });
        
        console.log("질문 목록 응답 상태:", res.status);
        
        if (!res.ok) {
          if (res.status === 401) {
            console.error("인증 오류: 로그인이 필요합니다.");
            // 401 에러 시 사용자에게 알림
            alert("로그인이 필요한 서비스입니다. 로그인 후 다시 시도해주세요.");
            return;
          }
          throw new Error("질문 목록을 불러오지 못했습니다.");
        }

        const data = await res.json();
        console.log("질문 목록 데이터:", data);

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

      {/* 질문 리스트 페이지 */}
      <div className="min-h-screen bg-gray-50 flex justify-center">
        <div className="w-full max-w-5xl px-4 py-6">
          {/* 검색 & 필터링 컴포넌트 */}
          <QuestionSearchBar onSearch={handleSearch} />

          {/* 질문 테이블 표시 */}
          <QuestionTable questions={filtered} />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AllQuestions;
