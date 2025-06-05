import { useEffect, useState } from "react";
import CalendarHeatmap from "react-calendar-heatmap";
import { Link, Navigate, useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import "../styles/heatmap-custom.css";
import { apiGet } from "../utils/api";  // API 유틸리티 추가

const MyPage = () => {
  const [statistics, setStatistics] = useState(null);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [wrongProblems, setWrongProblems] = useState([]);
  const [heatmapData, setHeatmapData] = useState([]);
  const [year, setYear] = useState(new Date().getFullYear());
  const [username, setUsername] = useState("사용자"); // ✅ 사용자 ID 상태
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // 인증 상태 확인
        const authRes = await apiGet('/me');
        if (!authRes.ok) {
          setIsAuthenticated(false);
          alert("로그인 후 이용 가능합니다.");
          navigate("/login");
          return;
        }

        // 사용자 정보 가져오기
        if (authRes.ok) {
          const userData = await authRes.json();
          setUsername(userData.username);
        }

        // 마이페이지 데이터 가져오기
        await fetchData();
      } catch (error) {
        console.error("인증 확인 실패:", error);
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, [navigate, year]);

  // 좋아요한 문제 목록 상태 추가
  const [likedProblems, setLikedProblems] = useState([]);

  // 마이페이지 데이터 가져오기
  const fetchData = async () => {
    try {
      const [statRes, solvedRes, wrongRes, heatmapRes, likedRes] = await Promise.all([
        apiGet('/reviews/my-page/statistics'),
        apiGet('/reviews/my-page/solved-problems'),
        apiGet('/reviews/my-page/wrong-problems'),
        apiGet('/reviews/my-page/activity-history'),
        apiGet('/problem_likes/user-liked'), // 좋아요한 문제 목록 API 호출 추가
      ]);

      if (statRes.ok && solvedRes.ok && wrongRes.ok && heatmapRes.ok) {
        const statData = await statRes.json();
        const solvedData = await solvedRes.json();
        const wrongData = await wrongRes.json();
        const heatmapRaw = await heatmapRes.json();

        setStatistics(statData);
        setSolvedProblems(Array.isArray(solvedData) ? solvedData : []);
        setWrongProblems(Array.isArray(wrongData) ? wrongData : []);

        const thisYearData = heatmapRaw.filter((item) =>
          item.date.startsWith(`${year}-`)
        );
        setHeatmapData(thisYearData);
      } else {
        console.error("일부 데이터 불러오기 실패");
      }

      // 좋아요한 문제 목록 처리
      if (likedRes.ok) {
        const likedData = await likedRes.json();
        setLikedProblems(Array.isArray(likedData) ? likedData : []);
      }
    } catch (error) {
      console.error("데이터 불러오기 실패:", error);
    }
  };

  // 인증 확인
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  // 데이터 로딩 중
  if (!statistics) return <div className="text-center mt-10">로딩 중...</div>;

  return (
    <div className="w-full">
      <BannerSection />
      <div className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* 사용자 정보 카드 */}
        <div className="bg-white shadow-md rounded-lg p-6 flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-600">
            {username.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{username}</h2>
            <p className="text-sm text-gray-500">~~</p>
          </div>
        </div>

        {/* 통계 */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
            <p className="text-gray-600 text-sm">푼 문제</p>
            <p className="text-xl font-semibold">{statistics.totalSolved}개</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
            <p className="text-gray-600 text-sm">도전한 문제</p>
            <p className="text-xl font-semibold">{statistics.totalTried}개</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-sm">
            <p className="text-gray-600 text-sm">총 제출 수</p>
            <p className="text-xl font-semibold">{statistics.totalSubmissions}회</p>
          </div>
        </div>

        {/* 잔디 그래프 */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-800">일일 활동 기록</h3>
            <select
              className="border rounded px-2 py-1 text-sm"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {[2023, 2024, 2025].map((y) => (
                <option key={y} value={y}>{y}년</option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-500">총 {heatmapData.length}일 활동</div>

          <CalendarHeatmap
            startDate={new Date(`${year}-01-01`)}
            endDate={new Date(`${year}-12-31`)}
            values={heatmapData}
            classForValue={(value) => {
              if (!value || value.count === 0) return "color-empty";
              return `color-scale-${Math.min(value.count, 4)}`;
            }}
            showWeekdayLabels
            weekdayLabels={["일", "월", "화", "수", "목", "금", "토"]}
            monthLabels={["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]}
          />
        </div>

        {/* 푼 문제 목록 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2">푼 문제 목록</h3>
          <p className="text-sm text-gray-700">
            {solvedProblems.length === 0 ? "아직 푼 문제가 없습니다." : (
              solvedProblems.map((problem) => (
                <Link
                  key={`solved-${problem.problemId}`}
                  to={`/problem/${problem.problemId}`}
                  className="inline-block text-blue-600 font-medium mr-2 hover:underline"
                >
                  {problem.problemNumber}
                </Link>
              ))
            )}
          </p>
        </div>

        {/* 틀린 문제 목록 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2 text-red-600">틀린 문제 목록</h3>
          <p className="text-sm text-gray-700">
            {wrongProblems.length === 0 ? "틀린 문제 없음!" : (
              wrongProblems.map((problem) => (
                <Link
                  key={`wrong-${problem.problemId}`}
                  to={`/problem/${problem.problemId}`}
                  className="inline-block text-red-500 font-medium mr-2 hover:underline"
                >
                  {problem.problemNumber}
                </Link>
              ))
            )}
          </p>
        </div>

        {/* 좋아요한 문제 목록 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-gray-800 mb-2 text-yellow-600">좋아요한 문제 목록</h3>
          <p className="text-sm text-gray-700">
            {likedProblems.length === 0 ? "좋아요한 문제가 없습니다." : (
              likedProblems.map((problem) => (
                <Link
                  key={`liked-${problem.problemId}`}
                  to={`/problem/${problem.problemId}`}
                  className="inline-block text-yellow-600 font-medium mr-2 hover:underline"
                >
                  {problem.problemNumber}
                </Link>
              ))
            )}
          </p>
        </div>

        {/* 안내문구 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          꾸준히 문제를 풀며 실력을 키워보세요! 기록은 나중에 자동으로 집계됩니다.
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyPage;
