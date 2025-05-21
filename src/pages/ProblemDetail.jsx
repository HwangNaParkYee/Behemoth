import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import ProblemInfoTable from "../components/problem/ProblemInfoTable";
import ProblemDescription from "../components/problem/ProblemDescription";
import ProblemConsole from "../components/problem/ProblemConsole";
import ProblemHint from "../components/problem/ProblemHint";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const ProblemDetail = () => {
  const [code, setCode] = useState("// 여기에 코드를 작성하세요.");
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");
  const [showHint, setShowHint] = useState(false);
  const [problemData, setProblemData] = useState(null);
  const [error, setError] = useState(null); // ❗에러 상태 추가
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProblemData = async () => {
      try {
        const response = await fetch(`${API_BASE}/findProblem/${id}`, {
          method: "GET",
          credentials: "include", // 쿠키를 포함하여 요청
          headers: {
            "Cache-Control": "no-cache" // 캐시 방지
          }
        });
        
        console.log("문제 데이터 요청 응답 상태:", response.status);
        
        if (!response.ok) {
          // ❗ 존재하지 않는 문제일 경우 처리
          if (response.status === 404) {
            setError("존재하지 않는 문제입니다.");
            return;
          } else if (response.status === 401) {
            setError("인증이 필요합니다. 로그인 후 다시 시도해주세요.");
            return;
          }
          throw new Error("서버 오류 발생");
        }
        const data = await response.json();
        console.log("문제 데이터 응답:", data);
        setProblemData(data);
      } catch (error) {
        console.error("문제 데이터를 가져오는 데 실패했습니다.", error);
        setError("문제 데이터를 불러오는 중 오류가 발생했습니다.");
      }
    };

    fetchProblemData();
  }, [id]);

  // ❌ 에러가 있을 경우 에러 메시지 출력
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">{error}</h2>
        <button
          onClick={() => navigate("/problems")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          문제 목록으로 이동
        </button>
      </div>
    );
  }

  // 로딩 중일 때 처리 (선택 사항)
  if (!problemData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">⏳ 문제 정보를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <ProblemHeader id={id} />
        <ProblemInfoTable problem={problemData} />
        <ProblemDescription question={problemData.question} />
        <ProblemConsole
          code={code}
          setCode={setCode}
          output={output}
          setOutput={setOutput}
          problemId={problemData.problemId}
        />
        <ProblemHint showHint={showHint} setShowHint={setShowHint} hint={problemData.hint} />
      </div>

      <Footer />
    </div>
  );
};

export default ProblemDetail;
