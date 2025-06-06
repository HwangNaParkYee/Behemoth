import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionCommentList from "../components/Question/QuestionCommentList";
import QuestionCommentForm from "../components/Question/QuestionCommentForm";
import { apiGet, apiPost } from "../utils/api";

const QuestionDetail = () => {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [liked, setLiked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [refreshComments, setRefreshComments] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 질문 데이터 가져오기
        const res = await apiGet(`/article/get/${questionId}`);
        
        if (!res.ok) {
          if (res.status === 404) {
            setError("존재하지 않는 질문입니다.");
            return;
          } else if (res.status === 401) {
            setError("인증이 필요합니다. 로그인 후 다시 시도해주세요.");
            return;
          }
          throw new Error("질문 데이터를 불러올 수 없습니다.");
        }
        
        const data = await res.json();

        setQuestion({
          id: data.articleId,
          problemNumber: data.problemNumber,
          title: data.title,
          content: data.content,
          code: data.code,
          memberId: data.memberName,
          likes: data.likes,
          updateDate: data.updateDate,
        });
        
        // 인증 및 좋아요 상태 확인
        const authCheck = await apiGet('/me');
        
        if (authCheck.ok) {
          setIsLoggedIn(true);
          
          // 좋아요 상태 확인
          const likeRes = await apiGet(`/article/likeCheck/${questionId}`);
          if (likeRes.ok) {
            const result = await likeRes.text();
            setLiked(result === "좋아요 있음");
          }
        } else {
          setIsLoggedIn(false);
        }
      } catch (err) {
        console.error("❌ 데이터 로딩 실패:", err);
        setError("질문 데이터를 불러오는 중 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [questionId]);

  const handleLikeToggle = async () => {
    if (!isLoggedIn) {
      alert("로그인이 필요합니다.");
      navigate("/login");
      return;
    }

    try {
      // API 유틸리티를 사용한 요청
      const response = await apiPost(`/article/likeUp/${questionId}`);
      
      if (response.ok) {
        // 좋아요 상태 토글 및 카운트 업데이트
        setLiked((prev) => !prev);
        setQuestion((prev) => ({
          ...prev,
          likes: liked ? prev.likes - 1 : prev.likes + 1,
        }));
      } else if (response.status === 401) {
        // 인증 오류 처리
        alert("로그인이 필요합니다.");
        navigate("/login");
      } else {
        throw new Error("좋아요 처리 실패");
      }
    } catch (err) {
      console.error("좋아요 처리 실패:", err);
    }
  };

  // 에러가 있을 경우 에러 메시지 출력
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-red-50 rounded-2xl shadow-lg p-10 max-w-md border border-red-200">
          <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-red-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-red-700 mb-3">{error}</h2>
          <p className="text-red-600 mb-6">요청하신 질문 정보를 불러오는 데 문제가 발생했습니다.</p>
          <button
            onClick={() => navigate("/questions")}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            질문 목록으로 이동
          </button>
        </div>
      </div>
    );
  }

  // 로딩 중일 때 처리
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="relative">
          <div className="h-24 w-24 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin"></div>
          <div className="absolute top-0 left-0 h-24 w-24 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        <p className="mt-6 text-xl font-medium text-gray-700">질문 정보를 불러오는 중...</p>
        <p className="mt-2 text-gray-500">잠시만 기다려주세요.</p>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="bg-yellow-50 rounded-2xl shadow-lg p-10 max-w-md border border-yellow-200">
          <div className="w-20 h-20 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-12 h-12 text-yellow-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-yellow-700 mb-3">정보 없음</h2>
          <p className="text-yellow-600 mb-6">해당 질문 정보를 찾을 수 없습니다.</p>
          <button
            onClick={() => navigate("/questions")}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
          >
            질문 목록으로 이동
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <BannerSection />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center text-sm mb-4">
            <Link to="/questions" className="text-blue-600 hover:text-blue-700 transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
              질문 목록으로
            </Link>
            <span className="mx-2 text-gray-400">|</span>
            <Link to={`/problem/${question.problemNumber}`} className="text-blue-600 hover:text-blue-700 transition-colors flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09z" />
              </svg>
              문제 {question.problemNumber}번 보기
            </Link>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-6">
              <div className="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800">{question.title}</h1>
              </div>
              
              <div className="flex flex-wrap justify-between items-center px-6 py-4 bg-white border-b border-gray-200">
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">작성자</div>
                      <div className="font-semibold text-gray-800">{question.memberId}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">작성 시간</div>
                      <div className="font-semibold text-gray-800">
                        {new Date(question.updateDate).toLocaleString('ko-KR', {
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric', 
                          hour: '2-digit', 
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">문제 번호</div>
                      <div className="font-semibold text-gray-800">{question.problemNumber}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">좋아요</div>
                      <div className="font-semibold text-gray-800">{question.likes}개</div>
                    </div>
                  </div>
                </div>
                
                <div className="px-4 py-2 hidden md:block">
                  <button
                    onClick={handleLikeToggle}
                    className="flex flex-col items-center justify-center hover:scale-110 transition-all duration-150 focus:outline-none"
                    title={liked ? "좋아요 취소" : "좋아요 추가"}
                  >
                    <div className={`text-3xl ${liked ? "text-red-500" : "text-gray-400 hover:text-red-500"}`}>
                      {liked ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      )}
                    </div>
                    <span className="text-xs mt-1 text-gray-500 font-medium">
                      {liked ? "좋아요 취소" : "좋아요"}
                    </span>
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="pl-4 border-l-4 border-blue-100 mb-6">
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {question.content}
                  </p>
                </div>
              
              {question.code && (
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute top-0 left-0 right-0 px-4 py-2 bg-gray-800 border-b border-gray-700 rounded-t-xl flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="inline-block w-3 h-3 bg-red-500 rounded-full mr-1.5"></span>
                        <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full mr-1.5"></span>
                        <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                      </div>
                      <span className="text-xs text-gray-400">command.sh</span>
                    </div>
                    <div className="bg-gray-900 text-green-400 font-mono text-sm px-4 pt-12 pb-4 rounded-xl overflow-x-auto whitespace-pre-wrap">
                      {question.code}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center mt-6">
                <div className="md:hidden flex items-center">
                  <button
                    onClick={handleLikeToggle}
                    className="flex items-center justify-center focus:outline-none"
                  >
                    <div className={`mr-2 ${liked ? "text-red-500" : "text-gray-400"}`}>
                      {liked ? (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm text-gray-600">좋아요 {question.likes}개</span>
                  </button>
                </div>
              </div>
              </div>
            </div>
          
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-6">
              <div className="px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
                <div className="flex items-center">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-blue-600">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                    </svg>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">댓글</h2>
                </div>
              </div>
              
              <div className="p-5">
                <QuestionCommentList questionId={questionId} refresh={refreshComments} />
              </div>
              
              <div className="p-5 bg-gray-50 border-t border-gray-200">
                <QuestionCommentForm
                  questionId={questionId}
                  onSubmitComment={() => setRefreshComments((prev) => !prev)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
      <Footer />
  </div>
  );
};

export default QuestionDetail;