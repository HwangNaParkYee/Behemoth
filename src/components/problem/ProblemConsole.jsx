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
    <div className="bg-gray-900 text-white p-4 rounded-lg shadow-md">
      <h2 className="text-lg font-semibold text-gray-300">Console</h2>
      <textarea
        className="w-full h-80 bg-black text-white font-mono p-2 rounded-md mt-2"
        value={code}
        onChange={(e) => setCode(e.target.value)} // 사용자가 입력한 코드 저장
        placeholder='명령어를 입력해주세요'
        spellCheck="false" // 문법 검사 빨간줄 제거
      ></textarea>
      <div className="bg-black text-gray-400 p-2 mt-2 rounded-md h-40">{output}</div>

      {/* 실행 & 제출 버튼 */}
      <div className="flex space-x-4 mt-4">
        <button
          onClick={handleRunCode}
          className="bg-gray-700 hover:bg-gray-800 transition text-white py-2 px-6 rounded-lg font-semibold flex items-center space-x-2"
        >
          <span>⚙️ 실행</span>
        </button>
        <button
          onClick={handleSubmitCode}  // 제출 버튼 클릭 시 handleSubmitCode 호출
          className="bg-blue-500 hover:bg-blue-600 transition text-white py-2 px-6 rounded-lg font-semibold flex items-center space-x-2"
        >
          <span>🚀 제출</span>
        </button>
      </div>
    </div>
  );
};

export default ProblemConsole;
