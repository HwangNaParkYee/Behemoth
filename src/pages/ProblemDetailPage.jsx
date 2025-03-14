import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProblemDetailPage = () => {
  const { problemNumber } = useParams();  // URL에서 problemNumber 가져오기
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    // 문제 번호를 기반으로 문제 정보를 불러옵니다.
    // 여기서는 예시로 데이터를 하드코딩합니다.
    const fetchedProblem = {
      problemNumber,
      title: `문제 ${problemNumber}`,
      description: `문제 ${problemNumber}의 상세 내용입니다.`,
      likes: 10,
      correct: 80,
    };

    setProblem(fetchedProblem);
  }, [problemNumber]);

  if (!problem) return <div>로딩 중...</div>;

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">{problem.title}</h1>
      <div className="text-gray-800 mb-4">{problem.description}</div>
      <div className="text-gray-600">좋아요: {problem.likes}</div>
      <div className="text-gray-600">정답률: {problem.correct}%</div>
    </div>
  );
};

export default ProblemDetailPage;
