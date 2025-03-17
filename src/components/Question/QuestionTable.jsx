import { useEffect, useState } from "react";

const QuestionTable = ({ problemId }) => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // API 호출
    fetch(`https://api.example.com/problem/${problemId}/questions`)
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, [problemId]);

  return (
    <div className="w-full border border-gray-300 rounded-lg">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-400">
            <th className="px-4 py-2">질문 ID</th>
            <th className="px-4 py-2">제목</th>
            <th className="px-4 py-2">작성자</th>
            <th className="px-4 py-2">작성 시간</th>
            <th className="px-4 py-2">댓글 수</th>
          </tr>
        </thead>
        <tbody>
          {questions.length > 0 ? (
            questions.map((question, index) => (
              <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                <td className="px-4 py-2">{question.id}</td>
                <td className="px-4 py-2 text-blue-600 hover:underline cursor-pointer">
                  {question.title}
                </td>
                <td className="px-4 py-2">{question.author}</td>
                <td className="px-4 py-2">{question.createdAt}</td>
                <td className="px-4 py-2">{question.comments}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center py-4 text-gray-500">
                질문이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default QuestionTable;
