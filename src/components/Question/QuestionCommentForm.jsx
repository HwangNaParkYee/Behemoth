import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const QuestionCommentForm = ({ questionId }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const [commentContent, setCommentContent] = useState("");
  
  // 로그인 상태 확인
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`${API_BASE}/me`, {
          method: "GET",
          credentials: "include",
        });
        setIsLoggedIn(response.ok);
      } catch (error) {
        console.error("인증 확인 에러:", error);
        setIsLoggedIn(false);
      }
    };
    
    checkAuth();
  }, []);

  const handleSubmit = async () => {
    if (!commentContent.trim()) {
      alert("댓글 내용을 입력해주세요.");
      return;
    }

    try {
      // 먼저 인증 상태 확인
      const authCheck = await fetch(`${API_BASE}/me`, {
        method: "GET",
        credentials: "include",
      });
      
      if (!authCheck.ok) {
        alert("로그인 세션이 만료되었습니다. 다시 로그인해주세요.");
        navigate("/login");
        return;
      }
      
      const response = await fetch(`${API_BASE}/comments/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
        body: JSON.stringify({
          articleId: questionId,
          content: commentContent,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          alert("로그인이 필요합니다.");
          navigate("/login");
          return;
        }
        throw new Error("댓글 등록 실패");
      }

      const result = await response.json();
      console.log("✅ 댓글 등록 성공:", result);

      // ✅ 전체 페이지 새로고침
      window.location.reload();
    } catch (error) {
      console.error("❌ 댓글 등록 중 오류:", error);
      alert("댓글 등록에 실패했습니다.");
    }
  };

  return (
    <div>
      <h3 className="text-md font-semibold text-gray-700 mb-3 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2 text-blue-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
        </svg>
        댓글 작성
      </h3>

      {isLoggedIn ? (
        <div className="space-y-3">
          <textarea
            placeholder="이 질문에 대한 의견이나 답변을 작성해보세요..."
            className="w-full h-24 px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
          />
          <div className="flex justify-end">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition-colors flex items-center"
              onClick={handleSubmit}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
              댓글 등록
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-blue-500 mx-auto mb-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
          <p className="text-gray-700 mb-2">댓글을 작성하려면 로그인이 필요합니다</p>
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            로그인 하기
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionCommentForm;
