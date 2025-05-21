import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";  // ✅ 추가
import SubmissionInfo from "../components/Submission/SubmissionInfo";
import SubmissionConsole from "../components/Submission/SubmissionConsole";
import { apiGet, apiPost } from "../utils/api";  // API 유틸리티 사용

const SubmissionDetail = () => {
  const { submissionId } = useParams(); // URL 파라미터에서 submissionId 가져오기
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        // API 유틸리티를 사용하여 인증된 요청 수행
        const response = await apiGet(`/reviews/detail/${submissionId}`);

        if (response.ok) {
          const data = await response.json();
          setSubmission(data); // 받은 데이터를 상태에 저장
        } else if (response.status === 401) {
          // 인증 오류 처리
          alert("로그인이 필요합니다.");
          navigate("/login");
          return;
        } else {
          throw new Error("제출 정보를 불러오는 데 실패했습니다.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [submissionId, navigate]); // `submissionId`와 `navigate`가 변경될 때마다 다시 호출

  const handleRunCode = async () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");

    try {
      // 인증 상태 확인
      const authCheck = await apiGet('/me');
      if (!authCheck.ok) {
        alert("로그인이 필요합니다.");
        navigate("/login");
        return;
      }

      // 요청 보낼 데이터 객체 준비
      const dto = {
        problemId: submission.problemId,  // 문제 ID
        answer: submission.answer,  // textarea에 작성된 코드
      };

      // API 유틸리티를 사용하여 POST 요청 보내기
      const response = await apiPost('/runProblem', dto);
      
      if (response.ok) {
        const result = await response.text();
        setOutput(result);  // 실행 결과를 출력
      } else if (response.status === 401) {
        alert("로그인이 필요합니다.");
        navigate("/login");
      } else {
        throw new Error("실행 요청 실패");
      }
    } catch (error) {
      console.error("실행 중 오류 발생:", error);
      setOutput("⚠️ 오류가 발생했습니다.");
    }
  };


  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!submission) {
    return <div>해당 제출 정보를 찾을 수 없습니다.</div>;
  }

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* ✅ 기존 ProblemHeader 활용 (문제로 이동 포함) */}
        <ProblemHeader id={submission.problemId} />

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
