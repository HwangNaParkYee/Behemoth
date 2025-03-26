import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import SubmissionTable from "../components/Submission/SubmissionTable";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const ProblemSubmissions = ({ isMySubmission = false }) => {
  const { id } = useParams();
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const token = localStorage.getItem("token"); // JWT 토큰 가져오기
        const response = await fetch(`${API_BASE}/reviews/problem/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `${token}`, // 헤더에 토큰 추가
          },
        });
        
        if (response.ok) {
          const data = await response.json();

          // 최신순으로 정렬 (createDate 기준으로 내림차순)
          const sortedData = data.sort((a, b) => new Date(b.createDate) - new Date(a.createDate));

          setSubmissions(sortedData);
        } else {
          console.error("문제 제출 기록 불러오기 실패");
        }
      } catch (error) {
        console.error("API 요청 중 오류 발생:", error);
      }
    };

    fetchSubmissions();
  }, [id]);

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 문제 상단 버튼 */}
        <ProblemHeader id={id} />

        {/* 제출 목록 테이블 */}
        <SubmissionTable submissions={submissions} />
      </div>

      {/* 푸터 추가 */}
      <Footer />
    </div>
  );
};

export default ProblemSubmissions;
