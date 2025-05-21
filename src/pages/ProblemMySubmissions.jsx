import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import SubmissionTable from "../components/Submission/SubmissionTable";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import { apiGet } from "../utils/api"; // API 유틸리티 사용


const ProblemMySubmissions = () => {
  const { id } = useParams(); // 문제 ID
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        // 먼저 인증 상태 확인
        const authCheck = await apiGet('/me');
        if (!authCheck.ok) {
          alert("로그인이 필요합니다.");
          navigate("/login");
          return;
        }
        
        // API 유틸리티를 사용한 제출 데이터 요청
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

        // 날짜순으로 정렬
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
    <div className="w-full">
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 문제 상단 버튼 */}
        <ProblemHeader id={id} />

        {/* 제목 */}
        <h1 className="text-2xl font-bold text-gray-800">🧾 나의 제출 기록</h1>

        {/* 에러 */}
        {error && (
          <div className="bg-red-100 text-red-700 border border-red-300 p-4 rounded-md shadow">
            ⚠️ {error}
          </div>
        )}

        {/* 로딩 */}
        {loading ? (
          <div className="text-gray-500 text-center py-10">⌛ 제출 기록을 불러오는 중입니다...</div>
        ) : submissions.length === 0 ? (
          <div className="text-gray-500 text-center py-10">
            😥 아직 이 문제에 대한 제출 기록이 없습니다.
          </div>
        ) : (
          <SubmissionTable submissions={submissions} />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProblemMySubmissions;
