const ProblemHint = ({ showHint, setShowHint }) => {
    return (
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
    );
  };
  
  export default ProblemHint;
  