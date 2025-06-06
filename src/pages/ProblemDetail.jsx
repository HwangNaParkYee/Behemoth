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
  const [code, setCode] = useState(null);
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");
  const [showHint, setShowHint] = useState(false);
  const [problemData, setProblemData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProblemData = async () => {
      try {
        const response = await fetch(`${API_BASE}/findProblem/${id}`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Cache-Control": "no-cache"
          }
        });
        
        console.log("문제 데이터 요청 응답 상태:", response.status);
        
        if (!response.ok) {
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
      } finally {
        setLoading(false);
      }
    };

    fetchProblemData();
  }, [id]);

  // 에러 발생 시 화면
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl shadow-lg p-10 max-w-md border border-red-200 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-red-100 rounded-full opacity-50"></div>
          <div className="relative z-10">
            <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-red-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-red-700 mb-3">{error}</h2>
            <p className="text-red-600 mb-6">요청하신 문제를 불러오는 데 문제가 발생했습니다.</p>
            <button
              onClick={() => navigate("/problems")}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              문제 목록으로 이동
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 로딩 중일 때 처리
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
          <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 bg-white rounded-full shadow-md flex items-center justify-center">
              <div className="h-6 w-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xl font-medium text-gray-700 bg-white px-4 py-2 rounded-full shadow-md">문제 정보를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <BannerSection />

      <div className="pt-6 pb-12 px-4">
        <div className="max-w-6xl mx-auto">
          {/* 문제 헤더 */}
          <div className="mb-6">
            <ProblemHeader id={id} />
          </div>
          
          {/* 문제 정보 */}
          <div className="grid grid-cols-1 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <ProblemInfoTable problem={problemData} />
            </div>
            
            {/* 문제 설명 */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                <div className="flex items-center">
                  <div className="bg-white p-2 rounded-lg shadow-sm mr-3">
                  </div>
                  <h2 className="text-xl font-bold text-gray-800"></h2>
                </div>
              </div>
              <div className="p-6">
                <ProblemDescription question={problemData.question} />
              </div>
            </div>
            
            {/* 코드 콘솔 */}
            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
              <div className="p-6">
                <ProblemConsole
                  code={code}
                  setCode={setCode}
                  output={output}
                  setOutput={setOutput}
                  problemId={problemData.problemId}
                />
              </div>
            </div>
            
            {/* 힌트 섹션 */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-6">
                <ProblemHint showHint={showHint} setShowHint={setShowHint} hint={problemData.hint} />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <Footer />
    </div>
  );
};

export default ProblemDetail;