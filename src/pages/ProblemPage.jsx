import React, { useEffect, useState } from 'react';
import ProblemArticle from './../components/ProblemArticle';

const ProblemPage = () => {
  const [problems, setProblems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = [
        {
          "problemId": 1,
          "problemNumber": 1,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 50.0
        },
        {
          "problemId": 2,
          "problemNumber": 2,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 3,
          "problemNumber": 3,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 4,
          "problemNumber": 4,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 52,
          "problemNumber": 5,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 53,
          "problemNumber": 6,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 54,
          "problemNumber": 7,
          "title": "파일 생성하기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 55,
          "problemNumber": 8,
          "title": "파일 옮겨보기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 56,
          "problemNumber": 9,
          "title": "파일 옮겨보기",
          "likes": 0,
          "correct": 0.0
        },
        {
          "problemId": 57,
          "problemNumber": 10,
          "title": "파일 옮겨보기",
          "likes": 0,
          "correct": 0.0
        }
      ];
      setProblems(data);
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center mb-6">
          문제 목록 페이지
        </h1>
        <ProblemArticle data={problems} />
      </div>
    </div>
  );
};

export default ProblemPage;
