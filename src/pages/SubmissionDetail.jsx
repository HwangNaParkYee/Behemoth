import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";  // ✅ 추가
import SubmissionInfo from "../components/Submission/SubmissionInfo";
import SubmissionConsole from "../components/Submission/SubmissionConsole";
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const SubmissionDetail = () => {
  const { submissionId } = useParams(); // URL 파라미터에서 submissionId 가져오기
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const token = localStorage.getItem("token"); // JWT 토큰 가져오기
        const response = await fetch(`${API_BASE}/reviews/detail/${submissionId}`, {
          method: "GET",
          headers: {
            "Authorization": `${token}`, // Authorization 헤더에 Bearer 토큰 포함
          },
        });

        if (response.ok) {
          const data = await response.json();
          setSubmission(data); // 받은 데이터를 상태에 저장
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
  }, [submissionId]); // `submissionId`가 변경될 때마다 다시 호출

  const handleRunCode = () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");

    // 1. LocalStorage에서 토큰 가져오기 (로그인 상태 확인)
    const token = localStorage.getItem("token");

    // 2. 로그인 안 된 경우 로그인 페이지로 리다이렉트
    if (!token) {
      alert("로그인이 필요합니다.");
      window.location.href = "/login";  // 로그인 페이지로 리다이렉트
      return;
    }

    // 3. 요청 보낼 데이터 객체 준비
    const dto = {
      problemId: submission.problemId,  // 문제 ID
      answer: submission.answer,  // textarea에 작성된 코드
    };

    // 4. 백엔드로 POST 요청 보내기
    fetch("http://${API_BASE}/runProblem", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `${token}`,  // Bearer 토큰으로 인증
      },
      body: JSON.stringify(dto),  // JSON 형식으로 데이터 전송
    })
      .then(response => response.text())
      .then(data => {
        // 5. 응답 받은 결과 처리
        setOutput(data);  // 실행 결과를 출력
      })
      .catch(error => {
        console.error("실행 중 오류 발생:", error);
        setOutput("⚠️ 오류가 발생했습니다.");
      });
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
