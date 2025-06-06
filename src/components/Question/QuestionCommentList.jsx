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
    <div>
      {error && <p className="text-red-500 mb-3">{error}</p>}
      {comments.length === 0 ? (
        <div className="text-center py-8">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 mx-auto text-gray-300 mb-2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
          </svg>
          <p className="text-gray-500">아직 댓글이 없습니다</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => (
            <li key={comment.id} className="border border-gray-200 p-4 rounded-lg bg-white">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-gray-700">{comment.memberId}</span>
                <span className="text-xs text-gray-500">
                  {new Date(comment.createDate).toLocaleString()}
                  {comment.createDate !== comment.updateDate && (
                    <span className="ml-1 text-gray-400">(수정됨)</span>
                  )}
                </span>
              </div>

              {/* 수정 모드 */}
              {editingCommentId === comment.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      className="text-gray-600 hover:bg-gray-100 border border-gray-300 px-3 py-1.5 rounded-lg text-sm transition-colors"
                      onClick={cancelEdit}
                    >
                      취소
                    </button>
                    <button
                      className="text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg text-sm transition-colors"
                      onClick={() => handleEditSave(comment.id)}
                    >
                      저장
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-gray-700 whitespace-pre-wrap text-sm mb-3">{comment.content}</p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <button
                        className="flex items-center gap-1 text-gray-500 hover:text-gray-700 transition-colors"
                        onClick={() => handleLikeToggle(comment.id)}
                      >
                        {comment.liked ? (
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-red-500">
                            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                          </svg>
                        )}
                        <span className="font-medium">{comment.likeCount}</span>
                      </button>
                    </div>
                    
                    {/* 본인 댓글일 경우만 수정/삭제 버튼 노출 */}
                    {myMemberId && myMemberId === comment.memberId?.toString() && (
                      <div className="flex items-center gap-3">
                        <button
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                          onClick={() => startEdit(comment)}
                        >
                          수정
                        </button>
                        <button
                          className="text-red-500 hover:text-red-700 transition-colors"
                          onClick={() => handleDelete(comment.id)}
                        >
                          삭제
                        </button>
                      </div>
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
