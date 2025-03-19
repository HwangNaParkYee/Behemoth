const ProblemInfoTable = ({ problem }) => {
  return (
    <div className="overflow-x-auto rounded-lg">
      <table className="w-full border-collapse border-gray-300 text-sm text-gray-700">
        <thead>
          <tr className="border-b border-gray-300 text-gray-600">
            <th className="p-2 text-left">길이 제한</th>
            <th className="p-2 text-left">제출</th>
            <th className="p-2 text-left">정답</th>
            <th className="p-2 text-left">맞힌 사람</th>
            <th className="p-2 text-left">정답률</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-gray-800">
            <td className="p-2">{problem.lengthLimit || "N/A"}</td> {/* 길이 제한 */}
            <td className="p-2">{problem.submissions || "N/A"}</td> {/* 제출 */}
            <td className="p-2">{problem.correct || "N/A"}</td> {/* 정답 */}
            <td className="p-2">{problem.solved || "N/A"}</td> {/* 맞힌 사람 */}
            <td className="p-2">{problem.correctRate ? problem.correctRate.toFixed(2) + "%" : "N/A"}</td> {/* 정답률 */}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ProblemInfoTable;
