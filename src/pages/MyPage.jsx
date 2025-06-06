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
  // 내가 생성한 문제 목록 상태 추가
  const [myCreatedProblems, setMyCreatedProblems] = useState([]);

  // 마이페이지 데이터 가져오기
  const fetchData = async () => {
    try {
      const [statRes, solvedRes, wrongRes, heatmapRes, likedRes, myProblemsRes] = await Promise.all([
        apiGet('/reviews/my-page/statistics'),
        apiGet('/reviews/my-page/solved-problems'),
        apiGet('/reviews/my-page/wrong-problems'),
        apiGet('/reviews/my-page/activity-history'),
        apiGet('/problem_likes/user-liked'), // 좋아요한 문제 목록 API 호출 추가
        apiGet('/findMyProblem'), // 내가 생성한 문제 목록 API 호출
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

      // 내가 생성한 문제 목록 처리
      if (myProblemsRes.ok) {
        const myProblemsData = await myProblemsRes.json();
        setMyCreatedProblems(Array.isArray(myProblemsData) ? myProblemsData : []);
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
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl overflow-hidden shadow-lg">
          <div className="h-24 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-75"></div>
          <div className="relative px-6 py-8 bg-white rounded-b-xl">
            <div className="absolute -top-12 left-6 w-24 h-24 rounded-full border-4 border-white bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-md">
              {username.charAt(0).toUpperCase()}
            </div>
            <div className="ml-28">
              <h2 className="text-2xl font-bold text-gray-800">{username}</h2>
              <p className="text-sm text-gray-500 mt-1">CLI Quest 학습자</p>
              <div className="flex mt-3 space-x-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                  레벨 {Math.max(1, Math.floor(statistics.totalSolved / 5))}
                </span>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">
                  {statistics.totalSolved >= 20 ? '고급자' : statistics.totalSolved >= 10 ? '중급자' : '초보자'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 통계 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-md overflow-hidden relative group hover:shadow-lg transition-shadow duration-300">
            <div className="absolute top-0 left-0 w-2 h-full bg-green-500"></div>
            <div className="flex items-center">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center text-green-600">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">푼 문제</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-bold text-gray-800 mr-1">{statistics.totalSolved}</p>
                  <p className="text-sm text-gray-600">개</p>
                </div>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, statistics.totalSolved * 5)}%` }}></div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md overflow-hidden relative group hover:shadow-lg transition-shadow duration-300">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
            <div className="flex items-center">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0118 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3l1.5 1.5 3-3.75" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">도전한 문제</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-bold text-gray-800 mr-1">{statistics.totalTried}</p>
                  <p className="text-sm text-gray-600">개</p>
                </div>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, statistics.totalTried * 3)}%` }}></div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md overflow-hidden relative group hover:shadow-lg transition-shadow duration-300">
            <div className="absolute top-0 left-0 w-2 h-full bg-purple-500"></div>
            <div className="flex items-center">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6.878V6a2.25 2.25 0 012.25-2.25h7.5A2.25 2.25 0 0118 6v.878m-12 0c.235-.083.487-.128.75-.128h10.5c.263 0 .515.045.75.128m-12 0A2.25 2.25 0 004.5 9v.878m13.5-3A2.25 2.25 0 0119.5 9v.878m0 0a2.246 2.246 0 00-.75-.128H5.25c-.263 0-.515.045-.75.128m15 0A2.25 2.25 0 0121 12v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6c0-.98.626-1.813 1.5-2.122" />
                  </svg>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">총 제출 수</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-bold text-gray-800 mr-1">{statistics.totalSubmissions}</p>
                  <p className="text-sm text-gray-600">회</p>
                </div>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-200 rounded-full h-1.5">
              <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${Math.min(100, statistics.totalSubmissions)}%` }}></div>
            </div>
          </div>
        </div>

        {/* 잔디 그래프 */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-1 rounded-xl shadow-lg">
          <div className="bg-white p-6 rounded-lg space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
                  일일 활동 기록
                </h3>
                <div className="flex items-center mt-1">
                  <span className="text-sm text-gray-500">총 </span>
                  <span className="text-sm font-semibold text-teal-600 mx-1">{heatmapData.length}일</span>
                  <span className="text-sm text-gray-500"> 활동</span>
                  {heatmapData.length >= 30 && (
                    <span className="ml-2 px-2 py-0.5 bg-teal-100 text-teal-800 text-xs font-medium rounded-full">
                      성실한 학습자
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">연도:</span>
                <select
                  className="border border-teal-300 rounded-md px-3 py-1.5 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm"
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                >
                  {[2023, 2024, 2025].map((y) => (
                    <option key={y} value={y}>{y}년</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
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
            
            <div className="flex justify-between items-center text-xs text-gray-500 px-2">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-sm bg-gray-200"></div>
                <span>0회</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-sm color-scale-1"></div>
                  <span>1회</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-sm color-scale-2"></div>
                  <span>2회</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-sm color-scale-3"></div>
                  <span>3회</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-sm color-scale-4"></div>
                  <span>4회+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

{/* 내가 생성한 문제 목록 */}
<div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-1 rounded-lg shadow-md">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-4">
              내가 생성한 문제 목록
            </h3>
            {myCreatedProblems.length === 0 ? (
              <div className="bg-gray-50 p-8 rounded-md text-center">
                <p className="text-gray-500">아직 생성한 문제가 없습니다.</p>
                <Link to="/problem-create" className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
                  문제 만들기
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myCreatedProblems.map((problem) => (
                  <Link
                    key={`created-${problem.problemId}`}
                    to={`/problem/${problem.problemId}`}
                    className="group flex items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="z-10 flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                        {problem.problemNumber}
                      </div>
                    </div>
                    <div className="ml-4 z-10 flex-grow">
                      <h4 className="font-semibold text-gray-800 group-hover:text-indigo-700 transition-colors duration-300 line-clamp-1">
                        {problem.title}
                      </h4>
                      <div className="flex items-center mt-1">
                        <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700">내 문제</span>
                      </div>
                    </div>
                    <div className="ml-2 z-10">
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* 푼 문제 목록 */}
        <div className="bg-gradient-to-r from-green-500 to-teal-500 p-1 rounded-lg shadow-md">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 mb-4">
              푼 문제 목록
            </h3>
            {solvedProblems.length === 0 ? (
              <div className="bg-gray-50 p-8 rounded-md text-center">
                <p className="text-gray-500">아직 푼 문제가 없습니다.</p>
                <Link to="/problems" className="mt-4 inline-block px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  문제 풀러가기
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {solvedProblems.map((problem) => (
                  <Link
                    key={`solved-${problem.problemId}`}
                    to={`/problem/${problem.problemId}`}
                    className="group flex items-center justify-center h-10 w-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-full text-white font-bold text-lg shadow-sm hover:shadow-md hover:scale-110 transition-all duration-200"
                    title={`문제 ${problem.problemNumber} - 해결완료`}
                  >
                    {problem.problemNumber}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 틀린 문제 목록 */}
        <div className="bg-gradient-to-r from-red-500 to-pink-500 p-1 rounded-lg shadow-md">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600 mb-4">
              틀린 문제 목록
            </h3>
            {wrongProblems.length === 0 ? (
              <div className="bg-gray-50 p-8 rounded-md text-center">
                <p className="text-gray-500">틀린 문제가 없습니다!</p>
                <div className="mt-2 text-sm text-gray-400">앞으로도 계속 도전하세요!</div>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {wrongProblems.map((problem) => (
                  <Link
                    key={`wrong-${problem.problemId}`}
                    to={`/problem/${problem.problemId}`}
                    className="group flex items-center justify-center h-10 w-10 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-white font-bold text-lg shadow-sm hover:shadow-md hover:scale-110 transition-all duration-200"
                    title={`문제 ${problem.problemNumber} - 재도전 필요`}
                  >
                    {problem.problemNumber}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 좋아요한 문제 목록 */}
        <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-1 rounded-lg shadow-md">
          <div className="bg-white p-6 rounded-lg">
            <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-yellow-600 mb-4">
              즐겨찾기한 문제 목록
            </h3>
            {likedProblems.length === 0 ? (
              <div className="bg-gray-50 p-8 rounded-md text-center">
                <p className="text-gray-500">아직 좋아요한 문제가 없습니다.</p>
                <Link to="/problems" className="mt-4 inline-block px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors">
                  문제 둘러보기
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {likedProblems.map((problem) => (
                  <Link
                    key={`liked-${problem.problemId}`}
                    to={`/problem/${problem.problemId}`}
                    className="group flex items-center justify-center h-10 w-10 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full text-white font-bold text-lg shadow-sm hover:shadow-md hover:scale-110 transition-all duration-200"
                    title={`문제 ${problem.problemNumber} - 즐겨찾기`}
                  >
                    {problem.problemNumber}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>


        {/* 안내문구 */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl overflow-hidden shadow-lg">
          <div className="px-6 py-5 flex items-center">
            <div className="flex-shrink-0 mr-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                </svg>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-1">CLI Quest 학습 팁</h4>
              <p className="text-white text-opacity-90">
                꾸준히 문제를 풀며 실력을 키워보세요! 매일 하나씩 문제를 풀면 빠르게 성장할 수 있습니다.
                <span className="block mt-1 text-white text-opacity-80 text-sm">
                  활동 기록은 자동으로 집계되며, 통계를 통해 자신의 성장을 확인해보세요.
                </span>
              </p>
            </div>
          </div>
          <div className="bg-indigo-600 px-6 py-2 flex justify-between items-center">
            <span className="text-xs text-white text-opacity-80">다양한 난이도의 문제에 도전해보세요!</span>
            <Link to="/problems" className="text-xs text-white font-medium hover:underline flex items-center">
              문제 둘러보기
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-3 h-3 ml-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyPage;
