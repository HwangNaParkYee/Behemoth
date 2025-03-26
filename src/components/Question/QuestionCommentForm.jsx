import { useState } from "react";
import { useNavigate } from "react-router-dom";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const QuestionCommentForm = ({ questionId }) => {
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;
  const navigate = useNavigate();
  const [commentContent, setCommentContent] = useState("");

  const handleSubmit = async () => {
    if (!commentContent.trim()) {
      alert("댓글 내용을 입력해주세요.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/comments/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          articleId: questionId,
          content: commentContent,
        }),
      });

      if (!response.ok) throw new Error("댓글 등록 실패");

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
