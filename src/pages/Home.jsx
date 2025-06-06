import { Link } from "react-router-dom";
import Footer from "../components/PublicComponents/Footer";
import BannerSection from "../components/PublicComponents/BannerSection";
import TerminalInput from "../components/Home/TerminalInput";
import TechStack from "../components/Home/TechStack";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-20 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-blue-500 bg-opacity-30 text-white mb-6 backdrop-blur-sm">
                <span className="animate-pulse mr-2">🔴</span> 실시간 CLI 환경
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                커맨드 라인으로<br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">리눅스 마스터하기</span>
              </h1>
              <p className="mt-6 text-blue-100 text-lg max-w-xl">
                실무에 필요한 리눅스 CLI 명령어를 인터랙티브 환경에서 학습하세요. 실제 상황을 기반으로 한 문제를 직접 풀면서 실력을 향상시킬 수 있습니다.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/problems" className="bg-white hover:bg-gray-50 text-indigo-600 py-3 px-8 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all text-lg">
                  시작하기
                </Link>
                <Link to="/questions" className="bg-transparent border-2 border-white/30 backdrop-blur-sm hover:bg-white/10 text-white py-3 px-8 rounded-full font-medium transition-all text-lg">
                  질문 게시판
                </Link>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start">
                <div className="flex -space-x-3"> 
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl blur opacity-30"></div>
                <div className="bg-black border border-gray-800 text-green-500 font-mono p-6 rounded-xl shadow-2xl relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-gray-400">cli-quest.sh</div>
                  </div>
                  <div className="text-sm space-y-2">
                    <p className="text-gray-500">$ <span className="text-green-400">ls -la</span></p>
                    <p>total 32</p>
                    <p>drwxr-xr-x  5 user  group  160 Jun  6 10:25 .</p>
                    <p>drwxr-xr-x  7 user  group  224 Jun  5 15:42 ..</p>
                    <p>-rw-r--r--  1 user  group  546 Jun  5 14:12 README.md</p>
                    <p>drwxr-xr-x 12 user  group  384 Jun  6 09:18 src</p>
                    <p>drwxr-xr-x 18 user  group  576 Jun  5 15:42 node_modules</p>
                    <p className="text-gray-500">$ <span className="text-green-400">cd src</span></p>
                    <p className="text-gray-500">$ <span className="text-green-400">cat main.js</span></p>
                    <p className="text-purple-400">// CLI Quest - Learn Linux Commands</p>
                    <p className="text-blue-400">console.log('Welcome to CLI Quest!');</p>
                    <p className="text-gray-500">$ <span className="text-green-400 animate-pulse">_</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">실습으로 학습하는 리눅스 CLI</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">CLI Quest는 실무에서 자주 사용되는 리눅스 명령어를 직접 실행하고 문제를 풀면서 배울 수 있는 플랫폼입니다.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:border-blue-100">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-blue-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">인터랙티브 터미널</h3>
              <p className="text-gray-600">실제 리눅스 환경과 동일한 인터랙티브 터미널에서 명령어를 실행하고 즉각적인 피드백을 받을 수 있습니다.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:border-blue-100">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-purple-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">실무 기반 문제</h3>
              <p className="text-gray-600">실제 업무 환경에서 자주 마주치는 상황을 기반으로 한 문제들을 통해 실용적인 CLI 스킬을 향상시킬 수 있습니다.</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:border-blue-100">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8 text-green-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">커뮤니티 지원</h3>
              <p className="text-gray-600">질문 게시판을 통해 다른 학습자들과 지식을 공유하고 문제 해결 방법에 대해 토론할 수 있습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Terminal Demo Section */}
      <section className="py-16 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">직접 체험해보세요</h2>
              <p className="text-gray-300 mb-8">
                아래 터미널에서 Linux 명령어를 직접 입력해보세요. 실제 리눅스 환경과 유사한 경험을 제공합니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">ls, pwd, whoami, clear</h3>
                    <p className="text-gray-400">기본 탐색 및 시스템 명령어를 실행해보세요</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">실시간 피드백</h3>
                    <p className="text-gray-400">명령어 실행 결과를 즉시 확인할 수 있습니다</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link 
                  to="/problems"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg text-white font-medium hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
                >
                  더 많은 문제 풀러가기
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 ml-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
            <div>
              <TerminalInput />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 mb-4">
              기술 스택
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">최신 기술로 구현된 플랫폼</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              CLI Quest는 최신 웹 기술을 활용하여 개발되었습니다.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <TechStack />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">지금 바로 CLI 학습을 시작하세요</h2>
          <p className="text-blue-100 mb-8 text-lg">
            실무에 필요한 리눅스 CLI 명령어를 재미있게 배우고 실력을 향상시켜보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/problems" className="bg-white hover:bg-gray-50 text-indigo-600 py-3 px-8 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all text-lg">
              문제 풀러가기
            </Link>
            <Link to="/signup" className="bg-transparent border-2 border-white hover:bg-white/10 text-white py-3 px-8 rounded-lg font-medium transition-all text-lg">
              회원가입
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;