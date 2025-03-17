const ProblemBoard = ({ searchQuery, difficulty, sortBy }) => {
    let problems = [
      { id: 1000, title: "폴더 이동하기", level: "Lv.5", solved: 120, successRate: 60 },
      { id: 1001, title: "현재 위치를 출력하기", level: "Lv.3", solved: 98, successRate: 65 },
      { id: 1002, title: "파일 내용 출력하기", level: "Lv.2", solved: 150, successRate: 55 },
      { id: 1003, title: "공백이 들어간 문자열 출력", level: "Lv.1", solved: 132, successRate: 58 },
      { id: 1004, title: "입출력문 이해력 테스트", level: "Lv.4", solved: 145, successRate: 62 },
      { id: 1005, title: "파일을 복사하여 백업", level: "Lv.3", solved: 110, successRate: 57 },
    ];
  
    // 검색 필터 적용
    if (searchQuery) {
      problems = problems.filter(
        (p) =>
          p.title.includes(searchQuery) || p.id.toString().includes(searchQuery)
      );
    }
  
    // 난이도 필터 적용
    if (difficulty !== "전체") {
      problems = problems.filter((p) => p.level === difficulty);
    }
  
    // 정렬 적용
    if (sortBy === "solved") {
      problems.sort((a, b) => b.solved - a.solved);
    } else if (sortBy === "successRate") {
      problems.sort((a, b) => b.successRate - a.successRate);
    }
  
    return (
      <div className="bg-white shadow-md rounded-lg p-4 w-full">
        <h2 className="text-lg font-bold mb-3 text-gray-800">📌 문제 리스트</h2>
  
        <table className="w-full border-collapse border-spacing-0 text-sm">
          <thead>
            <tr className="bg-blue-500 text-white text-left">
              <th className="p-3">번호</th>
              <th className="p-3">문제 제목</th>
              <th className="p-3">난이도</th>
              <th className="p-3">완료</th>
              <th className="p-3">정답률</th>
            </tr>
          </thead>
          <tbody>
            {problems.length > 0 ? (
              problems.map((problem, index) => (
                <tr key={index} className="border-b hover:bg-gray-100 transition">
                  <td className="p-3 font-semibold text-gray-700">{problem.id}</td>
                  <td className="p-3 text-blue-700 font-medium hover:underline cursor-pointer">
                    {problem.title}
                  </td>
                  <td className="p-3">
                    <span className="bg-blue-100 text-blue-900 px-2 py-1 rounded-full text-xs">
                      {problem.level}
                    </span>
                  </td>
                  <td className="p-3 text-center font-semibold text-gray-700">
                    {problem.solved}명
                  </td>
                  <td className="p-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${problem.successRate}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600 ml-2">{problem.successRate}%</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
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
  