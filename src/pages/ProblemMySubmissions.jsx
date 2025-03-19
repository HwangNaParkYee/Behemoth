import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";  // useNavigate 추가
import SubmissionTable from "../components/Submission/SubmissionTable"; // 제출 테이블 컴포넌트
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";

const ProblemMySubmissions = () => {
  const { id } = useParams(); // `id`는 problemId를 나타냄
  const navigate = useNavigate(); // useNavigate 사용
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSubmissions = async () => {
      const token = localStorage.getItem("token"); // 로컬스토리지에서 토큰 가져오기
      if (!token) {
        alert("로그인이 필요합니다.");
        navigate("/login"); // 토큰이 없으면 로그인 페이지로 리디렉션
        return;
      }

      try {
        const response = await fetch(`http://localhost:8080/reviews/problem_member/${id}`, {
          method: "GET",
          headers: {
            "Authorization": `${token}`, // Authorization 헤더에 Bearer 토큰 포함
          },
        });

        if (!response.ok) {
          throw new Error("서버에서 제출 데이터를 가져오는 데 실패했습니다.");
        }

        const data = await response.json();

        // 최신순으로 정렬 (createDate 기준으로 내림차순)
        const sortedData = data.sort((a, b) => new Date(b.createDate) - new Date(a.createDate));

        setSubmissions(sortedData);

      
    } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions(); // 컴포넌트가 마운트될 때 API 호출
  }, [id, navigate]); // navigate를 의존성 배열에 추가

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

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

export default ProblemMySubmissions;
