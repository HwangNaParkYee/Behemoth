import { useParams } from "react-router-dom";
import { useState } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import SubmissionTable from "../components/Submission/SubmissionTable";

const ProblemSubmissions = ({ isMySubmission = false }) => {
  const { id } = useParams();

  // 🔥 예제 데이터 (API 연결 전까지 사용)
  const sampleSubmissions = [
    {
      id: 1,
      problemNumber: id,
      memberId: "user123",
      answer: "print('Hello World')",
      createDate: "2025-03-18T10:00:00Z",
      isRight: true,
    },
    {
      id: 2,
      problemNumber: id,
      memberId: "coder456",
      answer: "System.out.println('Hello')",
      createDate: "2025-03-18T10:05:00Z",
      isRight: false,
    },
    {
      id: 3,
      problemNumber: id,
      memberId: "dev789",
      answer: "console.log('Hello')",
      createDate: "2025-03-18T10:10:00Z",
      isRight: true,
    },
    {
      id: 4,
      problemNumber: id,
      memberId: "pythonista",
      answer: "print(Hello)",
      createDate: "2025-03-18T10:15:00Z",
      isRight: false,
    },
    {
      id: 5,
      problemNumber: id,
      memberId: "java_master",
      answer: "public static void main...",
      createDate: "2025-03-18T10:20:00Z",
      isRight: true,
    },
  ];

  const [submissions, setSubmissions] = useState(sampleSubmissions);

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
