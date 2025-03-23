import { useEffect, useState } from "react";

const QuestionCommentList = ({ questionId }) => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    // ✅ 실제 API 연결 시 이 부분 fetch로 교체
    const dummyComments = [
      {
        id: 1,
        articleId: questionId,
        memberId: "linux_dev01",
        content: "이건 파일 권한 문제 같네요. `chmod` 확인해보셨나요?",
        createDate: "2025-03-23T10:30",
        updateDate: "2025-03-23T10:30",
        likeCount: 4,
      },
      {
        id: 2,
        articleId: questionId,
        memberId: "admin_root",
        content: "`ls -l`로 권한도 확인해보세요.",
        createDate: "2025-03-23T11:00",
        updateDate: "2025-03-23T11:05",
        likeCount: 2,
      },
    ];

    setComments(dummyComments);
  }, [questionId]);

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-2">💬 댓글</h2>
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
              <p className="text-gray-700">{comment.content}</p>
              <div className="text-sm text-gray-500 mt-1">❤️ {comment.likeCount}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default QuestionCommentList;
