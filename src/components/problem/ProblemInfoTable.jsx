import { FaStar, FaRegStar } from "react-icons/fa";
import { useState, useEffect } from "react";
import { apiGet, apiPost } from "../../utils/api";

const ProblemInfoTable = ({ problem }) => {
  // ⭐ 내부 상태로 즐겨찾기(좋아요) 토글 관리
  const [bookmarked, setBookmarked] = useState(false);
  // 좋아요 개수 상태 관리
  const [likeCount, setLikeCount] = useState(problem.likes || 0);
  // 문제 통계 상태 관리
  const [problemStats, setProblemStats] = useState({
    totalSubmissions: 0,
    correctSubmissions: 0,
    uniqueCorrectUsers: 0
  });

  // 정답률 소수점 둘째 자리까지 반올림
  const formattedRate =
    typeof problem.correctRate === "number"
      ? problem.correctRate.toFixed(2)
      : "0.00";
      
  // 컴포넌트 마운트 시 좋아요 상태 확인 및 문제 통계 정보 가져오기
  useEffect(() => {
    checkLikeStatus();
    fetchLikeCount();
    fetchProblemStatistics();
  }, [problem.problemId]);

  // 좋아요 상태 확인 API 호출
  const checkLikeStatus = async () => {
    try {
      const response = await apiGet(`/problem_likes/likeCheck/${problem.problemId}`);
      if (response.ok) {
        const isLiked = await response.json();
        setBookmarked(isLiked);
      }
    } catch (error) {
      console.error("좋아요 상태 확인 실패:", error);
    }
  };

  // 좋아요 개수 조회 API 호출
  const fetchLikeCount = async () => {
    try {
      const response = await apiGet(`/problem_likes/count/${problem.problemId}`);
      if (response.ok) {
        const count = await response.json();
        setLikeCount(count);
      }
    } catch (error) {
      console.error("좋아요 개수 조회 실패:", error);
    }
  };

  // 문제 통계 정보 가져오기 API 호출
  const fetchProblemStatistics = async () => {
    try {
      const response = await apiGet(`/reviews/problem-statistics/${problem.problemId}`);
      if (response.ok) {
        const stats = await response.json();
        setProblemStats(stats);
      }
    } catch (error) {
      console.error("문제 통계 정보 조회 실패:", error);
    }
  };

  // 즐겨찾기(좋아요) 상태 토글
  const toggleBookmark = async () => {
    try {
      const response = await apiPost(`/problem_likes/${problem.problemId}`);
      if (response.ok) {
        const result = await response.text();
        // 좋아요가 추가되었는지 제거되었는지에 따라 상태 업데이트
        if (result === "Favorite added.") {
          setBookmarked(true);
          setLikeCount(prev => prev + 1);
        } else if (result === "Favorite removed.") {
          setBookmarked(false);
          setLikeCount(prev => prev - 1);
        }
      }
    } catch (error) {
      console.error("좋아요 토글 실패:", error);
    }
  };

  return (
    <div className="mt-6 mb-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-3">{problem.title}</h1>
      
      <div className="flex flex-wrap justify-between items-center bg-white shadow-md rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex flex-wrap flex-1">
          {/* 첫번째 줄 (4개 항목) */}
          <div className="p-4 flex items-center border-r border-gray-200 w-1/4">
            <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">문제 번호</div>
              <div className="font-semibold text-gray-800">{problem.problemNumber}</div>
            </div>
          </div>
          
          <div className="p-4 flex items-center border-r border-gray-200 w-1/4">
            <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">즐겨찾기</div>
              <div className="font-semibold text-gray-800">{likeCount}명</div>
            </div>
          </div>
          
          <div className="p-4 flex items-center border-r border-gray-200 w-1/4">
            <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">정답률</div>
              <div className="flex items-center">
                <div className="font-semibold text-gray-800">{formattedRate}%</div>
                <div className="ml-2 w-12 bg-gray-200 rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      parseFloat(formattedRate) >= 70 ? 'bg-green-500' : 
                      parseFloat(formattedRate) >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(100, parseFloat(formattedRate))}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 flex items-center w-1/4">
            <div className={`bg-${problem.lv <= 2 ? 'green' : problem.lv <= 3 ? 'yellow' : 'red'}-100 w-10 h-10 rounded-full flex items-center justify-center mr-3`}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={`w-5 h-5 text-${problem.lv <= 2 ? 'green' : problem.lv <= 3 ? 'yellow' : 'red'}-700`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">난이도</div>
              <div className="font-semibold">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  problem.lv <= 2 ? 'bg-green-100 text-green-800' : 
                  problem.lv <= 3 ? 'bg-yellow-100 text-yellow-800' : 
                  'bg-red-100 text-red-800'
                }`}>
                  Level {problem.lv}
                </span>
              </div>
            </div>
          </div>

          {/* 두번째 줄 (4개 항목) */}
          <div className="w-full border-t border-gray-200"></div>

          <div className="p-4 flex items-center border-r border-gray-200 w-1/3">
            <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">총 제출</div>
              <div className="font-semibold text-gray-800">{problemStats.totalSubmissions}회</div>
            </div>
          </div>

          <div className="p-4 flex items-center border-r border-gray-200 w-1/3">
            <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-green-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">정답 제출</div>
              <div className="font-semibold text-gray-800">{problemStats.correctSubmissions}회</div>
            </div>
          </div>

          <div className="p-4 flex items-center w-1/3">
            <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-purple-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            </div>
            <div>
              <div className="text-xs text-gray-500">해결한 사용자</div>
              <div className="font-semibold text-gray-800">{problemStats.uniqueCorrectUsers}명</div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-l border-gray-200 hidden md:block">
          <button
            onClick={toggleBookmark}
            className={`flex flex-col items-center justify-center hover:scale-110 transition-all duration-150 focus:outline-none`}
            title={bookmarked ? "즐겨찾기 취소" : "즐겨찾기 추가"}
          >
            <div className={`text-3xl ${bookmarked ? "text-yellow-400" : "text-gray-400 hover:text-yellow-400"}`}>
              {bookmarked ? <FaStar /> : <FaRegStar />}
            </div>
            <span className="text-xs mt-1 text-gray-500 font-medium">
              {bookmarked ? "즐겨찾기 취소" : "즐겨찾기 추가"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProblemInfoTable;