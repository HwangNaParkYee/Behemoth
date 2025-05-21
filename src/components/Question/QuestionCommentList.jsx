import { useEffect, useState } from "react";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const QuestionCommentList = ({ questionId }) => {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editContent, setEditContent] = useState("");
  const [myMemberId, setMyMemberId] = useState(null);

  useEffect(() => {
    const fetchMyMemberId = async () => {
      try {
        const res = await fetch(`${API_BASE}/me`, {
          method: "GET",
          credentials: "include", // HTTP-only 쿠키를 포함하여 요청
        });
        
        if (res.ok) {
          const userData = await res.json();
          setMyMemberId(userData.username);
        }
      } catch (err) {
        console.error("사용자 ID 가져오기 실패:", err);
      }
    };
  
    fetchMyMemberId();
    fetchComments();
  }, [questionId]);
  

  const fetchComments = async () => {
    try {
      const res = await fetch(`${API_BASE}/comments/article/${questionId}`);
      if (!res.ok) throw new Error("댓글을 불러오는 데 실패했습니다.");
      const data = await res.json();

      const withLikeStatus = await Promise.all(
        data.map(async (comment) => {
          let liked = false;
          try {
            const res = await fetch(
              `${API_BASE}/comments_likes/likeCheck/${comment.id}`,
              {
                credentials: "include", // HTTP-only 쿠키를 포함하여 요청
              }
            );
            const result = await res.text();
            liked = result === "false";
          } catch (e) {
            liked = false;
          }

          return { ...comment, liked };
        })
      );

      setComments(withLikeStatus);
    } catch (err) {
      console.error("❌ 댓글 로딩 실패:", err);
      setError("댓글을 불러오는 데 실패했습니다.");
    }
  };

  useEffect(() => {
    fetchComments();
  }, [questionId]);

  const handleLikeToggle = async (commentId) => {
    try {
      const res = await fetch(`${API_BASE}/comments_likes/${commentId}`, {
        method: "POST",
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
      });

      if (res.status === 401) {
        alert("로그인이 필요합니다.");
        return;
      }

      const liked = await res.json();
      setComments((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? { ...c, liked, likeCount: liked ? c.likeCount + 1 : c.likeCount - 1 }
            : c
        )
      );
    } catch (err) {
      alert("좋아요 처리 중 오류가 발생했습니다.");
    }
  };

  const startEdit = (comment) => {
    setEditingCommentId(comment.id);
    setEditContent(comment.content);
  };

  const cancelEdit = () => {
    setEditingCommentId(null);
    setEditContent("");
  };

  const handleEditSave = async (commentId) => {
    try {
      const res = await fetch(`${API_BASE}/comments/update/${commentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
        body: JSON.stringify({ content: editContent }),
      });

      if (!res.ok) throw new Error("수정 실패");

      cancelEdit();
      fetchComments(); // 수정 후 갱신
    } catch (err) {
      alert("댓글 수정에 실패했습니다.");
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm("댓글을 삭제하시겠습니까?")) return;

    try {
      await fetch(`${API_BASE}/comments/delete/${commentId}`, {
        method: "DELETE",
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
      });

      fetchComments(); // 삭제 후 갱신
    } catch (err) {
      alert("댓글 삭제에 실패했습니다.");
    }
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">💬 댓글</h2>
      {error && <p className="text-red-500">{error}</p>}
      {comments.length === 0 ? (
        <p className="text-gray-500">아직 댓글이 없습니다.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li key={comment.id} className="border p-4 rounded-lg bg-white shadow-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-gray-700">{comment.memberId}</span>
                <span className="text-sm text-gray-500">
                    {new Date(comment.createDate).toLocaleString()}
                    {comment.createDate !== comment.updateDate && (
                        <>
                        <span className="ml-1 text-gray-400">(수정됨: {new Date(comment.updateDate).toLocaleString()})</span>
                        </>
                    )}
                </span>
              </div>

              {/* 수정 모드 */}
              {editingCommentId === comment.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      className="text-white bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm"
                      onClick={() => handleEditSave(comment.id)}
                    >
                      저장
                    </button>
                    <button
                      className="text-gray-600 border border-gray-300 px-3 py-1 rounded text-sm"
                      onClick={cancelEdit}
                    >
                      취소
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
                  <div className="text-sm text-gray-500 mt-2 flex items-center gap-3">
                    <button
                      className="hover:scale-110 transition text-red-500"
                      onClick={() => handleLikeToggle(comment.id)}
                    >
                      {comment.liked ? "❤️" : "🤍"}
                    </button>
                    <span>{comment.likeCount}</span>
                      {/* ✅ 본인 댓글일 경우만 수정/삭제 버튼 노출 */}
                      {myMemberId && myMemberId === comment.memberId?.toString() && (
                      <>
                        <button
                          className="text-blue-600 text-sm hover:underline ml-4"
                          onClick={() => startEdit(comment)}
                        >
                          수정
                        </button>
                        <button
                          className="text-red-500 text-sm hover:underline"
                          onClick={() => handleDelete(comment.id)}
                        >
                          삭제
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuestionCommentList;
