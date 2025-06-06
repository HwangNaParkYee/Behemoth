import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SubmissionTable from "../components/Submission/SubmissionTable";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import { apiGet } from "../utils/api";

const ProblemMySubmissions = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const authCheck = await apiGet('/me');
        if (!authCheck.ok) {
          alert("로그인이 필요합니다.");
          navigate("/login");
          return;
        }
        
        const response = await apiGet(`/reviews/problem_member/${id}`);

        if (!response.ok) {
          if (response.status === 401) {
            alert("로그인이 필요합니다.");
            navigate("/login");
            return;
          }
          throw new Error("서버에서 제출 데이터를 가져오는 데 실패했습니다.");
        }
        
        const data = await response.json();
        const sorted = data.sort((a, b) => new Date(b.createDate) - new Date(a.createDate));
        setSubmissions(sorted);
      } catch (err) {
        setError(err.message || "알 수 없는 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, [id, navigate]);

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <BannerSection />

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <ProblemHeader id={id} />

        <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
          <div className="flex items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-600 mr-2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
            </svg>
            <h1 className="text-2xl font-bold text-gray-800">나의 제출 기록</h1>
          </div>
          <p className="text-gray-600 text-sm">문제 #{id}에 대한 제출 내역을 확인할 수 있습니다.</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow-md">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-500 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-10">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 border-t-4 border-blue-500 border-solid rounded-full animate-spin mb-3"></div>
              <p className="text-gray-600">제출 기록을 불러오는 중입니다...</p>
            </div>
          </div>
        ) : submissions.length === 0 ? (
          <div className="bg-gray-100 rounded-xl p-8 border border-gray-200 shadow-inner flex flex-col items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-14 h-14 text-gray-500 mb-3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
            <p className="text-gray-700 text-lg mb-2">아직 제출 기록이 없습니다</p>
            <p className="text-gray-600 text-sm text-center max-w-md mb-4">
              이 문제에 대한 첫 번째 제출을 해보세요. 코드를 작성하고 제출하면 여기에 기록됩니다.
            </p>
            <button
              onClick={() => navigate(`/problem/${id}`)}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium flex items-center space-x-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
              </svg>
              문제 풀러 가기
            </button>
          </div>
        ) : (
          <>
            <SubmissionTable submissions={submissions} />
            <div className="flex justify-center mt-4">
              <button
                onClick={() => navigate(`/problem/${id}`)} 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2 px-6 rounded-lg font-medium flex items-center transition-all shadow-md hover:shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
                문제로 돌아가기
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProblemMySubmissions;