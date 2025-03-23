import { useEffect, useState } from "react";

const QuestionCommentList = ({ questionId }) => {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await fetch(`http://localhost:8080/comments/article/${questionId}`);
        if (!res.ok) throw new Error("댓글을 불러오는 데 실패했습니다.");
        const data = await res.json();
        setComments(data);
      } catch (err) {
        console.error("❌ 댓글 로딩 실패:", err);
        setError("댓글을 불러오는 데 실패했습니다.");
      }
    };

    fetchComments();
  }, [questionId]);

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
                  {comment.createDate !== comment.updateDate && " (수정됨)"}
                </span>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
              <div className="text-sm text-gray-500 mt-1">❤️ {comment.likeCount}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuestionCommentList;
