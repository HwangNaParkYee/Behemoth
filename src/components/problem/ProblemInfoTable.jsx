import { FaStar, FaRegStar } from "react-icons/fa";
import { useState, useEffect } from "react";
import { apiGet, apiPost } from "../../utils/api";

const ProblemInfoTable = ({ problem }) => {
  // ⭐ 내부 상태로 즐겨찾기(좋아요) 토글 관리
  const [bookmarked, setBookmarked] = useState(false);
  // 좋아요 개수 상태 관리
  const [likeCount, setLikeCount] = useState(problem.likes || 0);

  // 정답률 소수점 둘째 자리까지 반올림
  const formattedRate =
    typeof problem.correctRate === "number"
      ? problem.correctRate.toFixed(2)
      : "0.00";
      
  // 컴포넌트 마운트 시 좋아요 상태 확인
  useEffect(() => {
    checkLikeStatus();
    fetchLikeCount();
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
    <div className="flex justify-between items-center mb-6 px-4 py-3 bg-white shadow-md rounded-lg border border-gray-200">
      {/* 왼쪽: 문제 정보 */}
      <table className="table-auto w-2/3 text-sm">
        <thead>
          <tr className="border-b text-gray-600">
            <th className="px-2 py-1 text-left">문제 번호</th>
            <th className="px-2 py-1 text-left">좋아요</th>
            <th className="px-2 py-1 text-left">정답률</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-gray-800 font-medium">
            <td className="px-2 py-1">{problem.problemId}</td>
            <td className="px-2 py-1">{likeCount}</td>
            <td className="px-2 py-1">{formattedRate}%</td>
          </tr>
        </tbody>
      </table>

      {/* 오른쪽: 즐겨찾기 버튼 */}
      <div className="w-1/3 text-right pr-2">
        <button
          onClick={toggleBookmark}
          className={`text-2xl hover:scale-110 transition-transform duration-150 ${
            bookmarked ? "text-yellow-400" : "text-gray-400 hover:text-yellow-400"
          }`}
          title={bookmarked ? "즐겨찾기 취소" : "즐겨찾기 추가"}
        >
          {bookmarked ? <FaStar /> : <FaRegStar />}
        </button>
      </div>
    </div>
  );
};

export default ProblemInfoTable;
