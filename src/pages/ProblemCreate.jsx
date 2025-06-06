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
    <div className="w-full bg-gray-50 min-h-screen">
      <BannerSection />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-0.5 rounded-2xl shadow-xl">
          <div className="bg-white p-8 rounded-2xl">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-indigo-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
                AI로 CLI Quest 문제 만들기
              </h1>
              <p className="text-gray-600 max-w-xl mx-auto">
                인공지능 기술을 활용하여 여러분만의 CLI 학습 문제를 쉽고 빠르게 생성해보세요.
                원하는 난이도와 주제를 선택하면 AI가 맞춤형 문제를 만들어 드립니다.
              </p>
            </div>
            
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-red-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-2">
                  난이도 선택
                </label>
                <div className="grid grid-cols-5 gap-4">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <div key={lvl}>
                      <input
                        type="radio"
                        id={`level-${lvl}`}
                        name="level"
                        value={lvl.toString()}
                        checked={level === lvl.toString()}
                        onChange={(e) => setLevel(e.target.value)}
                        className="sr-only"
                        disabled={isLoading}
                      />
                      <label
                        htmlFor={`level-${lvl}`}
                        className={`block w-full py-3 px-2 text-center rounded-lg cursor-pointer transition-all ${
                          level === lvl.toString()
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium shadow-md'
                            : 'bg-white border border-gray-300 hover:bg-gray-100'
                        }`}
                      >
                        Level {lvl}
                        <span className="block text-xs mt-1">
                          {lvl === 1 && '쉬움'}
                          {lvl === 2 && '보통'}
                          {lvl === 3 && '어려움'}
                          {lvl === 4 && '매우 어려움'}
                          {lvl === 5 && '전문가'}
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
                  원하는 문제 내용 설명
                </label>
                
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-3">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 pt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-600">
                      <p className="mb-1 font-medium text-blue-700">예시 프롬프트:</p>
                      <p className="mb-1">1. "내가 cd 명령어를 연습하고 싶어 이에 해당하는 문제를 만들어줘"</p>
                      <p>2. "나는 CLI를 처음 접해보는데 간단한 연습문제 하나 만들어줘"</p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 h-48 bg-white resize-none"
                    placeholder="여기에 원하는 문제 내용을 자세히 설명해주세요..." 
                    disabled={isLoading}
                  />
                  {prompt.length > 0 && (
                    <div className="absolute bottom-3 right-3 text-xs text-gray-500">
                      {prompt.length} 자
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-center pt-4">
                <button
                  type="submit"
                  className={`px-8 py-4 rounded-lg shadow-md text-white font-medium transition-all text-center ${
                    isLoading 
                      ? "bg-gray-400 cursor-not-allowed" 
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl"
                  }`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      AI가 문제를 생성하고 있습니다...
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 mr-2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                      </svg>
                      AI로 문제 생성하기
                    </div>
                  )}
                </button>
              </div>
            </form>
            
            {isLoading && (
              <div className="mt-10 p-6 bg-blue-50 rounded-lg text-center">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
                    <div className="absolute top-0 left-0 h-16 w-16 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-blue-800 mb-2">AI가 문제를 생성하고 있습니다</h3>
                <p className="text-blue-600">생성 시간은 약 10~30초 소요됩니다. 잠시만 기다려주세요.</p>
                <div className="mt-4 flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ProblemCreate;