import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const ProblemConsole = ({ code, setCode, output, setOutput, problemId }) => {
  const navigate = useNavigate(); // ✅ 네비게이션 훅 사용

  const handleRunCode = async () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");

    try {
      // 먼저 인증 상태 확인
      const authResponse = await fetch(`${API_BASE}/me`, {
        method: "GET",
        credentials: "include",
      });
      
      // 로그인 안 된 경우 로그인 페이지로 리다이렉트
      if (!authResponse.ok) {
        alert("로그인이 필요합니다.");
        navigate("/login");
        return;
      }
      
      // 요청 보낼 데이터 객체 준비
      const dto = {
        problemId: problemId,  // 문제 ID
        answer: code.trimEnd(),  // textarea에 작성된 코드 (끝 부분 공백과 줄바꿈 제거)
      };

      // 백엔드로 POST 요청 보내기
      const response = await fetch(`${API_BASE}/runProblem`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 쿠키 포함
        body: JSON.stringify(dto),  // JSON 형식으로 데이터 전송
      });
      
      const data = await response.text();
      setOutput(data);  // 실행 결과를 출력
    } catch (error) {
      console.error("실행 중 오류 발생:", error);
      setOutput("⚠️ 오류가 발생했습니다.");
    }
  };

  const handleSubmitCode = async () => {
    setOutput("⚙️ 제출 중... (여기에 제출 결과 표시)");

    try {
      // 먼저 인증 상태 확인
      const authResponse = await fetch(`${API_BASE}/me`, {
        method: "GET",
        credentials: "include",
      });
      
      // 로그인 안 된 경우 로그인 페이지로 리다이렉트
      if (!authResponse.ok) {
        alert("로그인이 필요합니다.");
        navigate("/login");
        return;
      }
      
      // 요청 보낼 데이터 객체 준비
      const dto = {
        problemId: problemId,  // 문제 ID
        answer: code.trimEnd(),  // textarea에 작성된 코드 (끝 부분 공백과 줄바꿈 제거)
      };

      // 백엔드로 제출 요청 보내기
      const response = await fetch(`${API_BASE}/submitProblem`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 쿠키 포함
        body: JSON.stringify(dto),  // JSON 형식으로 데이터 전송
      });
      
      const data = await response.text();
      setOutput(data);  // 제출 결과를 출력

      if (data === "Success") {
        navigate(`/problem/${problemId}/my-submissions`);
      }
    } catch (error) {
      console.error("제출 중 오류 발생:", error);
      setOutput("⚠️ 제출 중 오류가 발생했습니다.");
    }
  };

  return (
    <div data-console className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-xl border border-gray-700 mb-6">
      <div className="px-4 py-3 bg-black bg-opacity-30 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-blue-400 mr-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <h2 className="text-lg font-bold text-blue-300">CLI Terminal</h2>
        </div>
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      
      <div className="p-5">
        <div className="mb-1 flex items-center text-xs text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
          </svg>
          코드 작성 영역
        </div>
        <textarea
          className="w-full h-80 bg-gray-900 text-green-400 font-mono p-4 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder='# 명령어를 입력해주세요
# 예: ls -la'
          spellCheck="false"
        ></textarea>
        
        <div className="mt-4 mb-1 flex items-center text-xs text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 mr-1">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
          실행 결과
        </div>
        <div className="bg-gray-900 text-gray-300 p-4 rounded-lg border border-gray-700 h-40 font-mono text-sm overflow-auto whitespace-pre-wrap">
          {output}
        </div>
      </div>

      <div className="px-5 py-4 bg-gray-900 border-t border-gray-800 flex justify-between">
        <div className="text-xs text-gray-500 flex items-center">
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 mr-1.5 animate-pulse"></span>
          CLI Quest Terminal
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleRunCode}
            className="bg-gray-800 hover:bg-gray-700 transition-colors text-gray-300 py-2 px-5 rounded-md font-medium flex items-center space-x-2 border border-gray-700 hover:border-gray-600"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
            </svg>
            실행하기
          </button>
          <button
            onClick={handleSubmitCode}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2 px-5 rounded-md font-medium flex items-center space-x-2 shadow-md hover:shadow-lg transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 mr-1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            제출하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProblemConsole;
