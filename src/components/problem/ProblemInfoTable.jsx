const ProblemInfoTable = ({ problem }) => {
  return (
    <div className="overflow-x-auto rounded-lg">
      <table className="w-full border-collapse border-gray-300 text-sm text-gray-700">
        <thead>
          <tr className="border-b border-gray-300 text-gray-600">
            <th className="p-2 text-left">문제 번호</th>
            <th className="p-2 text-left">좋아요</th>
            <th className="p-2 text-left">정답률</th>
          </tr>
        </thead>
        <tbody>
          <tr className="text-gray-800">
            <td className="p-2">{problem.problemNumber}</td>
            <td className="p-2">{problem.likes}</td>
            <td className="p-2">{problem.correctRate ? problem.correctRate.toFixed(2) + "%" : "N/A"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ProblemInfoTable;
