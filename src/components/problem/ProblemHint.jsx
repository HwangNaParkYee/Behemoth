const ProblemHint = ({ showHint, setShowHint, hint }) => {
  return (
    <div className="bg-gradient-to-r from-amber-500 to-yellow-500 p-0.5 rounded-xl shadow-lg mb-8">
      <div className="bg-white rounded-lg p-5">
        <button
          className="w-full text-left flex items-center justify-between focus:outline-none group"
          onClick={() => {
            if (!showHint) {
              const confirmHint = window.confirm("💡 진짜 힌트를 보시겠습니까?");
              if (!confirmHint) return;
            }
            setShowHint(!showHint);
          }}
        >
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mr-3 group-hover:bg-yellow-200 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-yellow-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-lg group-hover:text-yellow-700 transition-colors">힌트 보기</h3>
              <p className="text-sm text-gray-500">문제를 풀기 어려울 때 도움이 될 수 있습니다</p>
            </div>
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 group-hover:bg-yellow-100 transition-all duration-300 ${showHint ? 'rotate-180' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-500 group-hover:text-yellow-700">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
        </button>
        
        {showHint && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
              <div className="flex">
                <div className="flex-shrink-0 pt-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-yellow-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-yellow-800 font-medium">힌트</p>
                  <p className="text-yellow-700 mt-1 text-sm whitespace-pre-wrap leading-relaxed">
                    {hint || "이 문제에는 힌트가 제공되지 않았습니다."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemHint;
