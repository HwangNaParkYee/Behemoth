const SubmissionConsole = ({ submission, output, handleRunCode }) => {
    return (
      <div className="bg-gray-900 text-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-gray-300">Console</h2>
        <textarea
          className="w-full h-80 bg-black text-white font-mono p-2 rounded-md mt-2"
          value={submission.answer}
          readOnly
        ></textarea>
        <div className="bg-black text-gray-400 p-2 mt-2 rounded-md h-40">{output}</div>
  
        {/* 실행 버튼만 활성화, 제출 버튼 비활성화 */}
        <div className="flex space-x-4 mt-4">
          <button
            onClick={handleRunCode}
            className="bg-gray-700 hover:bg-gray-800 transition text-white py-2 px-6 rounded-lg font-semibold flex items-center space-x-2"
          >
            <span>⚙️ 실행</span>
          </button>
        </div>
      </div>
    );
  };
  
  export default SubmissionConsole;
  