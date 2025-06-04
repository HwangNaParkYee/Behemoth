import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const ProblemBoard = ({ searchQuery, difficulty, sortBy }) => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 난이도 색상 설정
  const getDifficultyColor = (lv) => {
    switch (lv) {
      case 1:
        return "bg-green-200 text-green-900";
      case 2:
        return "bg-lime-200 text-lime-900";
      case 3:
        return "bg-yellow-200 text-yellow-900";
      case 4:
        return "bg-orange-200 text-orange-900";
      case 5:
        return "bg-red-200 text-red-900";
      default:
        return "bg-gray-200 text-gray-900";
    }
  };

  // API에서 문제 목록 가져오기
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await fetch(`${API_BASE}/public/findByAllProblem`);
        const data = await response.json();

        const formattedProblems = data.map((problem) => ({
          ...problem,
          successRate: problem.correct, // correct 값을 successRate로 사용          
        }));
        setProblems(formattedProblems);
      } catch (error) {
        console.error("문제 데이터를 가져오는 데 실패했습니다.", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);
  
  // 🔍 **필터링 및 정렬 적용**
  let filteredProblems = [...problems];

  if (searchQuery) {
    filteredProblems = filteredProblems.filter((p) =>
      p.title.includes(searchQuery) || p.problemNumber.toString().includes(searchQuery)
    );
  }

  if (difficulty !== "전체") {
    filteredProblems = filteredProblems.filter((p) => p.lv === parseInt(difficulty));
  }

  if (sortBy === "number") {
    filteredProblems.sort((a, b) => a.problemNumber - b.problemNumber);
  } else if (sortBy === "solved") {
    filteredProblems.sort((a, b) => b.solved - a.solved);
  } else if (sortBy === "successRate") {
    filteredProblems.sort((a, b) => b.successRate - a.successRate);
  }

  // 로딩 중일 때 스피너 표시
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <span className="text-gray-500">⏳ Loading...</span>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h2 className="text-lg font-bold mb-3 text-gray-800">📌 문제 리스트</h2>

      <table className="w-full border border-gray-300 border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 text-left text-gray-700 border-b-2 border-gray-400">
            <th className="px-4 py-2 border border-gray-300">번호</th>
            <th className="px-4 py-2 border border-gray-300">문제 제목</th>
            <th className="px-4 py-2 border border-gray-300">난이도</th>
            <th className="px-4 py-2 border border-gray-300 text-right w-24">즐겨찾기</th>
            <th className="px-4 py-2 border border-gray-300">정답률</th>
          </tr>
        </thead>
        <tbody>
          {filteredProblems.length > 0 ? (
            filteredProblems.map((problem) => (
              <tr
                key={problem.problemId}
                className="border-b border-gray-200 hover:bg-gray-100 transition cursor-pointer"
                onClick={() => navigate(`/problem/${problem.problemId}`)}
              >
                <td className="px-4 py-2 border border-gray-300 font-semibold text-gray-700">
                  {problem.problemNumber}
                </td>
                <td className="px-4 py-2 border border-gray-300 text-blue-700 font-medium hover:underline">
                  {problem.title}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(problem.lv)}`}>
                    {problem.lv}
                  </span>
                </td>
                <td className="px-4 py-2 border border-gray-300 text-right font-semibold text-gray-700 w-24">
                  {problem.likes} <span className="inline-block text-sm text-gray-500">명</span>
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${problem.successRate}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600 ml-2">
                    {problem.successRate.toFixed(2)}%
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                ❌ 검색 결과가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProblemBoard;
