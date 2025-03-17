import { useState } from "react";
import BannerSection from "../components/BannerSection";
import Footer from "../components/Footer";

const ProblemDetail = () => {
  const [code, setCode] = useState("// 여기에 코드를 작성하세요.");
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");
  const [showHint, setShowHint] = useState(false);

  const handleRunCode = () => {
    setOutput("⚙️ 실행 중... (여기에 실행 결과 표시)");
  };

  return (
    <div class="w-full">
      <BannerSection/>
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 문제 제목 */}
        <h1 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
          <span>📌</span> <span>폴더 이동하기</span>
        </h1>

        {/* 문제 정보 테이블 */}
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

        {/* 문제 설명 */}
        <div className="rounded-lg">
          <h2 className="text-lg font-semibold text-gray-700">문제</h2>
          <p className="mt-2 text-gray-600">
            내 초기 위치 <span className="text-blue-600">/Home Root/A.Txt</span> 내부에 1234를 만들고 싶다.
          </p>
        </div>

        {/* 코드 작성 & 실행 */}
        <div className="bg-gray-900 text-white p-4 rounded-lg shadow-md">
          <h2 className="text-lg font-semibold text-gray-300">Console</h2>
          <textarea
            className="w-full h-80 bg-black text-white font-mono p-2 rounded-md mt-2"
            value={code}
            onChange={(e) => setCode(e.target.value)}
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
              className="bg-blue-500 hover:bg-blue-600 transition text-white py-2 px-6 rounded-lg font-semibold flex items-center space-x-2"
            >
              <span>🚀 제출</span>
            </button>
          </div>
        </div>

        {/* 힌트 보기 */}
        <div className="p-4 border border-gray-300 rounded-lg shadow-md bg-gray-50">
          <button
            className="w-full text-left flex justify-between items-center text-blue-500 font-semibold px-4 py-2"
            onClick={() => {
              if (!showHint) {
                const confirmHint = window.confirm("💡 진짜 힌트를 보시겠습니까?");
                if (!confirmHint) return;
              }
              setShowHint(!showHint);
            }}
          >
            <span>💡 힌트 보기</span>
            <span>{showHint ? "▲" : "▼"}</span>
          </button>
          {showHint && (
            <div className="mt-3 px-4 py-2 bg-white border border-gray-200 rounded-md">
              <p className="text-gray-700">
                🔍 <strong>Cd</strong>, <strong>Ls</strong> <br /> (힌트가 여기에 표시됩니다)
              </p>
            </div>
          )}
        </div>      
      </div>
      <Footer/>
    </div>
  );
};

export default ProblemDetail;
