import { useState } from "react";
import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";  // ✅ 추가
import SubmissionInfo from "../components/Submission/SubmissionInfo";
import SubmissionConsole from "../components/Submission/SubmissionConsole";

const SubmissionDetail = () => {
  const { submissionId } = useParams();

  // 예제 데이터 (나중에 API 연결 가능)
  const submissionsData = [
    { id: 1, problemNumber: 1000, memberId: "user1", answer: "print('Hello, World!')", createDate: "2025-03-18", isRight: true },
    { id: 2, problemNumber: 1000, memberId: "user2", answer: "console.log('Hello, World!');", createDate: "2025-03-18", isRight: false },
    { id: 3, problemNumber: 1000, memberId: "user3", answer: "echo 'Hello, World!';", createDate: "2025-03-18", isRight: true }
  ];

  // 선택된 제출 찾기
  const submission = submissionsData.find((s) => s.id.toString() === submissionId);

  // 실행 결과 상태
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");

  const handleRunCode = () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");
  };

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* ✅ 기존 ProblemHeader 활용 (문제로 이동 포함) */}
        <ProblemHeader id={submission.problemNumber} />

        {/* 제출 정보 */}
        <SubmissionInfo submission={submission} submissionId={submissionId} />

        {/* 코드 실행 영역 */}
        <SubmissionConsole submission={submission} output={output} handleRunCode={handleRunCode} />
      </div>

      {/* 푸터 추가 */}
      <Footer />
    </div>
  );
};

export default SubmissionDetail;
