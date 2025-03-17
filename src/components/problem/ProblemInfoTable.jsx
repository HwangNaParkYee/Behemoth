const ProblemInfoTable = () => {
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
              <td className="p-2">10줄</td>
              <td className="p-2">1234567</td>
              <td className="p-2">444444</td>
              <td className="p-2">222222</td>
              <td className="p-2">62.19%</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };
  
  export default ProblemInfoTable;
  