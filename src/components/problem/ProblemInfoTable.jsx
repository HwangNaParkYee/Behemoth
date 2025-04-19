import { FaStar, FaRegStar } from "react-icons/fa";
import { useState } from "react";

const ProblemInfoTable = ({ problem }) => {
  // ⭐ 내부 상태로 즐겨찾기 토글 관리
  const [bookmarked, setBookmarked] = useState(false);

  // 정답률 소수점 둘째 자리까지 반올림
  const formattedRate =
    typeof problem.correctRate === "number"
      ? problem.correctRate.toFixed(2)
      : "0.00";

  // 즐겨찾기 상태 토글
  const toggleBookmark = () => {
    setBookmarked((prev) => !prev);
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
            <td className="px-2 py-1">{problem.likes}</td>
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
