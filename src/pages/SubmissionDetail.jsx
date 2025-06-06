import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import SubmissionInfo from "../components/Submission/SubmissionInfo";
import SubmissionConsole from "../components/Submission/SubmissionConsole";
import { apiGet, apiPost } from "../utils/api";

const SubmissionDetail = () => {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const response = await apiGet(`/reviews/detail/${submissionId}`);

        if (response.ok) {
          const data = await response.json();
          setSubmission(data);
        } else if (response.status === 401) {
          setError("인증이 필요합니다. 로그인 후 다시 시도해주세요.");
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
  }, [submissionId, navigate]);

  const handleRunCode = async () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");

    try {
      const authCheck = await apiGet('/me');
      if (!authCheck.ok) {
        alert("로그인이 필요합니다.");
        navigate("/login");
        return;
      }

      const dto = {
        problemId: submission.problemId,
        answer: submission.answer,
      };

      const response = await apiPost('/runProblem', dto);
      
      if (response.ok) {
        const result = await response.text();
        setOutput(result);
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

  // 에러가 있을 경우 에러 메시지 출력
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-red-50 rounded-2xl shadow-lg p-10 max-w-md border border-red-200">
          <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-red-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-red-700 mb-3">{error}</h2>
          <p className="text-red-600 mb-6">요청하신 제출 정보를 불러오는 데 문제가 발생했습니다.</p>
          <button
            onClick={() => navigate("/problems")}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            문제 목록으로 이동
          </button>
        </div>
      </div>
    );
  }

  // 로딩 중일 때 처리
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
          <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        <p className="mt-6 text-xl font-medium text-gray-700">제출 정보를 불러오는 중...</p>
        <p className="mt-2 text-gray-500">잠시만 기다려주세요.</p>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-yellow-50 rounded-2xl shadow-lg p-10 max-w-md border border-yellow-200">
          <div className="w-20 h-20 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-yellow-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-yellow-700 mb-3">정보 없음</h2>
          <p className="text-yellow-600 mb-6">해당 제출 정보를 찾을 수 없습니다.</p>
          <button
            onClick={() => navigate("/problems")}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            문제 목록으로 이동
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <BannerSection />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <ProblemHeader id={submission.problemId} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-3">
            <div className="mt-6 mb-8">
              <h1 className="text-2xl font-bold text-gray-800 mb-3">제출 상세 정보</h1>
              
              <div className="flex flex-wrap justify-between items-center bg-white shadow-md rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex flex-wrap flex-1">
                  <div className="p-4 flex items-center border-r border-gray-200">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">제출 ID</div>
                      <div className="font-semibold text-gray-800">{submissionId}</div>
                    </div>
                  </div>
                  
                  <div className="p-4 flex items-center border-r border-gray-200">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">제출자</div>
                      <div className="font-semibold text-gray-800">{submission.memberId}</div>
                    </div>
                  </div>
                  
                  <div className="p-4 flex items-center">
                    <div className={`${submission.isRight ? 'bg-green-100' : 'bg-red-100'} w-10 h-10 rounded-full flex items-center justify-center mr-3`}>
                      {submission.isRight ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-green-700">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-red-700">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">결과</div>
                      <div className="flex items-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          submission.isRight ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {submission.isRight ? '정답' : '오답'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            <SubmissionInfo submission={submission} submissionId={submissionId} />
          </div>
          
          <div className="lg:col-span-3">
            <SubmissionConsole submission={submission} output={output} handleRunCode={handleRunCode} />
          </div>
          
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-200">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-blue-700">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-800">제출 정보</h2>
              </div>
              
              <div className="pl-4 border-l-4 border-blue-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">제출 시간</h3>
                    <p className="text-gray-700">
                      {new Date(submission.createDate).toLocaleString('ko-KR', {
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric', 
                        hour: '2-digit', 
                        minute: '2-digit', 
                        second: '2-digit',
                        hour12: true
                      })}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">문제 번호</h3>
                    <p className="text-gray-700">{submission.problemNumber}</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-center">
                <button 
                  onClick={() => navigate(`/problem/${submission.problemId}/my-submissions`)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-6 rounded-lg font-medium flex items-center shadow-md hover:shadow-lg transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                  </svg>
                  내 제출 목록으로 돌아가기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SubmissionDetail;