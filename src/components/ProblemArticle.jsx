import React from 'react';
import { Link } from 'react-router-dom'; // Link 컴포넌트 임포트

const ProblemArticle = ({ data }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">문제 목록</h1>
      <table className="min-w-full bg-gray-100 border border-gray-300 rounded-lg">
        <thead>
          <tr className="bg-gray-200 text-gray-700">
            <th className="py-3 px-6 text-left">문제 번호</th>
            <th className="py-3 px-6 text-left">문제 제목</th>
            <th className="py-3 px-6 text-left">좋아요</th>
            <th className="py-3 px-6 text-left">정답률</th>
          </tr>
        </thead>
        <tbody>
          {data.map((problem) => (
            <tr
              key={problem.problemId}
              className="border-t border-gray-300 hover:bg-gray-50"
            >
              <td className="py-3 px-6 text-gray-800">
                {/* 문제 번호를 클릭 가능하게 설정 */}
                <Link
                  to={`/problemDetail/${problem.problemNumber}`} // 해당 문제 번호로 이동
                  className="text-blue-600 hover:underline"
                >
                  {problem.problemNumber}
                </Link>
              </td>
              <td className="py-3 px-6 text-gray-800">
                {/* 문제 제목을 클릭 가능하게 설정 */}
                <Link
                  to={`/problemDetail/${problem.problemNumber}`} // 해당 문제 번호로 이동
                  className="text-blue-600 hover:underline"
                >
                  {problem.title}
                </Link>
              </td>
              <td className="py-3 px-6 text-gray-800">{problem.likes}</td>
              <td className="py-3 px-6 text-gray-800">{problem.correct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProblemArticle;
