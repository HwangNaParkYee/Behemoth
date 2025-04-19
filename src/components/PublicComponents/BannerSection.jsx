const BannerSection = () => {
    return (
      <div className="w-full bg-gray-900 text-white py-10 flex justify-center items-center">
        <div className="max-w-5xl text-center px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-300">🔥 배너 공간</p>
          <h2 className="text-3xl font-bold my-2">
            여기에 광고 자리 입니다. <span className="text-blue-400">광고 주세요 </span>
          </h2>Linux Master
          <p className="text-gray-300">
            명령어 공부 열심히 해서 CLI 환경도 두렵지 않은 개발자가 되고 싶어요!!
          </p>
          <button className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 transition text-white rounded-lg font-semibold">
            화이팅!
          </button>
        </div>
      </div>
    );
  };
  
  export default BannerSection;
  