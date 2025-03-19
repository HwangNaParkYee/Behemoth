import { useState, useEffect } from "react";

const ProblemBoard = ({ searchQuery, difficulty, sortBy }) => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  // getDifficultyColor 함수 정의
  const getDifficultyColor = (level) => {
    switch (level) {
      case "Lv.1":
        return "bg-green-200 text-green-900";
      case "Lv.2":
        return "bg-lime-200 text-lime-900";
      case "Lv.3":
        return "bg-yellow-200 text-yellow-900";
      case "Lv.4":
        return "bg-orange-200 text-orange-900";
      case "Lv.5":
        return "bg-red-200 text-red-900";
      default:
        return "bg-gray-200 text-gray-900";
    }
  };

  // 컴포넌트가 마운트 될 때 데이터를 가져옵니다.
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const response = await fetch("http://localhost:8080/findByAllProblem");
        const data = await response.json();

        // correct 값을 successRate로 매핑
        const formattedProblems = data.map((problem) => ({
          ...problem,
          successRate: problem.correct, // correct 값으로 successRate 매핑
        }));

        setProblems(formattedProblems); // 받아온 데이터를 상태에 저장
      } catch (error) {
        console.error("문제 데이터를 가져오는 데 실패했습니다.", error);
      } finally {
        setLoading(false); // 데이터 로딩이 끝났음을 표시
      }
    };

    fetchProblems();
  }, []); // 빈 배열을 넣어 처음 한 번만 호출되게 합니다.

  // 필터링 및 정렬 로직
  if (searchQuery) {
    problems = problems.filter((p) =>
      p.title.includes(searchQuery) || p.problemNumber.toString().includes(searchQuery)
    );
  }

  if (difficulty !== "전체") {
    problems = problems.filter((p) => p.level === difficulty);
  }

  if (sortBy === "solved") {
    problems.sort((a, b) => b.solved - a.solved);
  } else if (sortBy === "successRate") {
    problems.sort((a, b) => b.successRate - a.successRate);
  }

  // 로딩 중일 때는 로딩 메시지를 표시
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full">
      <h2 className="text-lg font-bold mb-3 text-gray-800">문제 리스트</h2>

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
          {problems.length > 0 ? (
            problems.map((problem) => (
              <tr
                key={problem.problemId}
                className="border-b border-gray-200 hover:bg-gray-100 transition cursor-pointer"
                onClick={() => window.location.href = `/problem/${problem.problemId}`}
              >
                <td className="px-4 py-2 border border-gray-300 font-semibold text-gray-700">
                  {problem.problemNumber}
                </td>
                <td className="px-4 py-2 border border-gray-300 text-blue-700 font-medium hover:underline">
                  {problem.title}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(problem.level)}`}>
                    {problem.level}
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
                  <span className="text-xs text-gray-600 ml-2">{problem.successRate.toFixed(2)}%</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                검색 결과가 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProblemBoard;
