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
    <div className="mt-6 border rounded-lg p-4 shadow-sm bg-white space-y-3">
      <h3 className="text-md font-semibold text-gray-700">✏️ 댓글 작성</h3>

      {isLoggedIn ? (
        <>
          <textarea
            placeholder="댓글을 입력하세요..."
            className="w-full h-24 px-3 py-2 border border-gray-300 rounded-md text-sm resize-none"
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
          />
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-md transition"
            onClick={handleSubmit}
          >
            등록
          </button>
        </>
      ) : (
        <div className="text-gray-600 text-sm">
          댓글을 작성하려면{" "}
          <button
            onClick={() => navigate("/login")}
            className="text-blue-500 underline hover:text-blue-700"
          >
            로그인
          </button>{" "}
          해주세요.
        </div>
      )}
    </div>
  );
};

export default QuestionCommentForm;
