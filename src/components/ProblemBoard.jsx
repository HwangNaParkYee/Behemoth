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
  
  const ProblemBoard = ({ searchQuery, difficulty, sortBy }) => {
    let problems = [
      { id: 1000, title: "폴더 이동하기", level: "Lv.5", solved: 120, successRate: 60 },
      { id: 1001, title: "현재 위치를 출력하기", level: "Lv.3", solved: 98, successRate: 65 },
      { id: 1002, title: "파일 내용 출력하기", level: "Lv.2", solved: 150, successRate: 55 },
      { id: 1003, title: "공백이 들어간 문자열 출력", level: "Lv.1", solved: 132, successRate: 58 },
      { id: 1004, title: "입출력문 이해력 테스트", level: "Lv.4", solved: 145, successRate: 62 },
      { id: 1005, title: "파일을 복사하여 백업", level: "Lv.3", solved: 110, successRate: 57 },
    ];
  
    return (
      <div className="w-full">
        <h2 className="text-lg font-bold mb-3 text-gray-800">📌 문제 리스트</h2>
  
        <table className="w-full border border-gray-300 border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700 border-b-2 border-gray-400">
              <th className="px-4 py-2 border border-gray-300">번호</th>
              <th className="px-4 py-2 border border-gray-300">문제 제목</th>
              <th className="px-4 py-2 border border-gray-300">난이도</th>
              <th className="px-4 py-2 border border-gray-300 text-right w-24">완료</th>
              <th className="px-4 py-2 border border-gray-300">정답률</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100 transition">
                <td className="px-4 py-2 border border-gray-300 font-semibold text-gray-700">{problem.id}</td>
                <td className="px-4 py-2 border border-gray-300 text-blue-700 font-medium hover:underline cursor-pointer">
                  {problem.title}
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <span className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(problem.level)}`}>
                    {problem.level}
                  </span>
                </td>
                <td className="px-4 py-2 border border-gray-300 text-right font-semibold text-gray-700 w-24">
                  {problem.solved} <span className="inline-block text-sm text-gray-500">명</span>
                </td>
                <td className="px-4 py-2 border border-gray-300">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${problem.successRate}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600 ml-2">{problem.successRate}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
  export default ProblemBoard;
  