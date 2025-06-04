import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";

import { generateProblem } from "../utils/api";

const ProblemCreate = () => {
  const [level, setLevel] = useState("1");
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      setError("문제 내용을 입력해주세요.");
      return;
    }
    
    try {
      setIsLoading(true);
      setError(null);
      
      const data = await generateProblem(parseInt(level), prompt);
      // 생성된 문제의 ID를 받아서 해당 문제 상세 페이지로 이동 
      navigate(`/problem/${data.problemId}`);
      
    } catch (error) {
      console.error("문제 생성 오류:", error);
      setError(error.message || "문제 생성 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <BannerSection />
      
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md my-8">
        <h1 className="text-2xl font-bold text-center mb-6">AI로 문제 만들기</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
              난이도 선택
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              disabled={isLoading}
            >
              <option value="1">Level 1 (쉬움)</option>
              <option value="2">Level 2 (보통)</option>
              <option value="3">Level 3 (어려움)</option>
              <option value="4">Level 4 (매우 어려움)</option>
              <option value="5">Level 5 (전문가)</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">
              원하는 문제 내용 설명
            </label>
            <p className="text-sm text-gray-500 mb-2">
              예1: 내가 cd 명령어를 연습하고 싶어 이에 해당하는 문제를 만들어줘<br />
              예2: 나는 CLI를 처음 접해보는데 간단한 연습문제 하나 만들어줘
            </p>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 h-40"
              placeholder="여기에 원하는 문제 내용을 입력하세요." 
              disabled={isLoading}
            />
          </div>
          
          <div className="flex justify-center">
            <button
              type="submit"
              className={`px-6 py-3 ${
                isLoading 
                  ? "bg-gray-400" 
                  : "bg-blue-600 hover:bg-blue-700"
              } text-white font-medium rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  문제 생성 중...
                </div>
              ) : (
                "문제 생성하기"
              )}
            </button>
          </div>
        </form>
        
        {isLoading && (
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-2">AI가 문제를 생성하고 있습니다. 잠시만 기다려주세요.</p>
            <div className="flex justify-center items-center space-x-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </div>
  );
};

export default ProblemCreate;