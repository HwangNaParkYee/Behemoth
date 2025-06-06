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
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-800 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-blue-600 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
          </svg>
          문제 리스트
        </h2>
        <div className="text-sm text-gray-500">
          총 <span className="font-medium text-blue-600">{filteredProblems.length}</span>개의 문제
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left border-b border-gray-200">
                <th className="px-6 py-3 font-semibold text-gray-600">번호</th>
                <th className="px-6 py-3 font-semibold text-gray-600">문제 제목</th>
                <th className="px-6 py-3 font-semibold text-gray-600">난이도</th>
                <th className="px-6 py-3 font-semibold text-gray-600 text-center">즐겨찾기</th>
                <th className="px-6 py-3 font-semibold text-gray-600">정답률</th>
              </tr>
            </thead>
            <tbody>
              {filteredProblems.length > 0 ? (
                filteredProblems.map((problem) => (
                  <tr
                    key={problem.problemId}
                    className="border-b border-gray-100 hover:bg-blue-50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/problem/${problem.problemId}`)}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {problem.problemNumber}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-blue-700 hover:text-blue-900 transition-colors">
                        {problem.title}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.lv)}`}>
                        Level {problem.lv}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-500 mr-1">
                          <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium text-gray-700">{problem.likes}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-full max-w-[100px] bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className={`h-2 rounded-full ${
                              problem.successRate >= 70 ? 'bg-green-500' : 
                              problem.successRate >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${problem.successRate}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {problem.successRate.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 mb-4 text-gray-300">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                      </svg>
                      <p className="text-lg font-medium">검색 결과가 없습니다.</p>
                      <p className="text-sm mt-1">다른 검색어나 필터 옵션을 시도해보세요.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-center">
          <div className="text-xs text-gray-500">더 많은 문제는 계속 업데이트됩니다.</div>
        </div>
      </div>
    </div>
  );
};

export default ProblemBoard;
