const BannerSection = () => {
    return (
      <div className="w-full bg-gray-900 text-white py-10 flex justify-center items-center">
        <div className="max-w-5xl text-center px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-300">🔥 배너 공간</p>
          <h2 className="text-3xl font-bold my-2">
            여기에 광고 넣자 우리~ <span className="text-blue-400">좋지 </span>
          </h2>리눅스 마스터
          <p className="text-gray-300">
            AI 활용 개발 프로젝트 경험이 필수인 시대, 경험 있는 개발자로 성장하세요.
          </p>
          <button className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 transition text-white rounded-lg font-semibold">
            지금 시작하기
          </button>
        </div>
      </div>
    );
  };
  
  export default BannerSection;
  