import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
const API_BASE = import.meta.env.VITE_API_BASE_URL;

const QuestionCreate = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [title, setTitle] = useState("");
  const [problemNumber, setProblemNumber] = useState("");
  const [content, setContent] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [problemList, setProblemList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredList, setFilteredList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // 문제 번호가 URL state에서 전달되었는지 확인
    if (location.state && location.state.problemNumber) {
      setProblemNumber(location.state.problemNumber);
    }
    
    // 로그인 상태 확인
    const checkAuth = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`${API_BASE}/me`, {
          method: "GET",
          credentials: "include",
        });
        
        if (!res.ok) {
          alert("로그인 후 이용해주세요.");
          navigate("/login");
          return;
        }
        
        // 문제 번호 전체 리스트 가져오기
        const numbersRes = await fetch(`${API_BASE}/all-numbers`, {
          credentials: "include" // 쿠키 포함
        });
        
        if (numbersRes.ok) {
          const data = await numbersRes.json();
          setProblemList(data);
          setFilteredList(data);
        } else {
          setProblemList([]);
          setFilteredList([]);
        }
      } catch (error) {
        console.error("인증 또는 데이터 로딩 에러:", error);
        setProblemList([]);
        setFilteredList([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, [navigate, location.state]);

  const handleSearch = (value) => {
    setProblemNumber(value);
    const filtered = problemList.filter((num) =>
      num.toString().includes(value)
    );
    setFilteredList(filtered);
    setShowDropdown(true);
  };

  const handleSelect = (num) => {
    setProblemNumber(num);
    setShowDropdown(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 유효성 검사
    if (!title || !content || !problemNumber) {
      setError("제목, 내용, 문제 번호는 필수입니다.");
      setIsSubmitting(false);
      return;
    }

    if (isNaN(problemNumber)) {
      setError("문제 번호는 숫자만 입력 가능합니다.");
      setIsSubmitting(false);
      return;
    }

    const questionData = {
      title,
      content,
      code,
      problemId: Number(problemNumber),
    };

    try {
      const res = await fetch(`${API_BASE}/article/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(questionData),
      });

      if (!res.ok) {
        if (res.status === 401) {
          alert("로그인 세션이 만료되었습니다. 다시 로그인해주세요.");
          navigate("/login");
          return;
        }
        throw new Error("서버 오류로 질문 등록 실패");
      }

      const result = await res.json();
      alert(`질문이 성공적으로 등록되었습니다!\n[문제 ${result.problemNumber}] ${result.title}`);
      navigate("/questions");
    } catch (err) {
      console.error(err);
      setError("질문 등록에 실패했습니다. 다시 시도해주세요.");
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
          <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-12 w-12 bg-white rounded-full shadow-md flex items-center justify-center">
              <div className="h-6 w-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xl font-medium text-gray-700 bg-white px-4 py-2 rounded-full shadow-md">데이터를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <BannerSection />
      
      <div className="flex-grow py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* 페이지 헤더 */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">질문 작성하기</h1>
              <p className="text-gray-600 mt-2">문제 해결에 도움을 받을 수 있도록 질문을 작성해보세요.</p>
            </div>
            <Link 
              to="/questions" 
              className="flex items-center text-blue-600 hover:text-blue-700 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
              </svg>
              질문 목록으로 돌아가기
            </Link>
          </div>

          {/* 질문 폼 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
              <div className="flex items-center">
                <div className="bg-white p-2 rounded-lg shadow-sm mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-blue-600">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">질문 정보 작성</h2>
                  <p className="text-sm text-gray-500 mt-1">모든 필수 항목을 채워주세요</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* 제목 입력 */}
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 font-medium">
                  <span className="text-red-500 mr-1">*</span> 제목
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full py-3 px-4 bg-gray-50 text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="명확하고 구체적인 질문 제목을 작성해주세요"
                  required
                />
              </div>

              {/* 문제 번호 드롭다운 */}
              <div className="space-y-2 relative">
                <label className="flex items-center text-gray-700 font-medium">
                  <span className="text-red-500 mr-1">*</span> 문제 번호
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={problemNumber}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                    placeholder="문제 번호 입력 또는 선택"
                    className="w-full py-3 px-4 bg-gray-50 text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    required
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                    </svg>
                  </div>
                </div>

                {showDropdown && filteredList.length > 0 && (
                  <ul className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl max-h-48 overflow-y-auto shadow-lg">
                    {filteredList.map((num) => (
                      <li
                        key={num}
                        className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-gray-700 border-b border-gray-100 last:border-0"
                        onClick={() => handleSelect(num)}
                      >
                        문제 {num}번
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 내용 */}
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 font-medium">
                  <span className="text-red-500 mr-1">*</span> 질문 내용
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full py-3 px-4 bg-gray-50 text-gray-700 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all h-48"
                  placeholder="문제 상황을 자세히 설명해주세요. 어떤 명령어를 시도해봤는지, 어떤 오류가 발생했는지 등의 정보를 포함하면 더 정확한 답변을 받을 수 있습니다."
                  required
                />
              </div>

              {/* 코드 */}
              <div className="space-y-2">
                <label className="flex items-center text-gray-700 font-medium">
                  관련 코드 (선택사항)
                </label>
                <div className="relative">
                  <div className="absolute top-0 left-0 right-0 px-4 py-2 bg-gray-800 border-b border-gray-700 rounded-t-xl flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-1.5"></span>
                      <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-1.5"></span>
                      <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                    </div>
                    <span className="text-xs text-gray-400">command.sh</span>
                  </div>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck="false"c
                    className="w-full bg-gray-900 text-green-400 font-mono text-sm px-4 pt-12 pb-4 rounded-xl h-48 focus:outline-none focus:ring-2 focus:ring-blue-500 border border-gray-700"
                    placeholder="# 실행한 명령어나 스크립트를 여기에 붙여넣으세요
# 예: chmod +x script.sh && ./script.sh"
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-red-500 mr-2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                    <p className="text-red-600 text-sm font-medium">{error}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/questions")}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg mr-3 hover:bg-gray-50 transition-colors"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:from-blue-700 hover:to-indigo-700'}`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      처리 중...
                    </div>
                  ) : (
                    '질문 등록하기'
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* 질문 작성 팁 */}
          <div className="mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl text-white p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
              좋은 질문 작성 팁
            </h3>
            <ul className="space-y-2 text-blue-100">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-200 mr-2 flex-shrink-0 mt-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>질문 제목은 구체적이고 명확하게 작성해주세요.</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-200 mr-2 flex-shrink-0 mt-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>실행한 명령어와 발생한 오류 메시지를 정확히 포함시키세요.</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-200 mr-2 flex-shrink-0 mt-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>시도한 해결 방법이 있다면 함께 공유해주세요.</span>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-200 mr-2 flex-shrink-0 mt-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>코드 블록에는 실행한 명령어나 스크립트를 정확히 입력해주세요.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default QuestionCreate;