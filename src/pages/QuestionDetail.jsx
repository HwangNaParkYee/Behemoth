import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionCommentList from "../components/Question/QuestionCommentList";
import QuestionCommentForm from "../components/Question/QuestionCommentForm";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const QuestionDetail = () => {
  const { questionId } = useParams();
  const [question, setQuestion] = useState(null);
  const [liked, setLiked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [refreshComments, setRefreshComments] = useState(false); // ✅ 추가


  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await fetch(`${API_BASE}/article/get/${questionId}`);
        if (!res.ok) throw new Error("질문 데이터를 불러올 수 없습니다.");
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
      } catch (err) {
        console.error("❌ 질문 로딩 실패:", err);
      }
    };

    const checkLiked = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      setIsLoggedIn(true);
      try {
        const res = await fetch(`http://${API_BASE}/article/like/${questionId}`, {
          headers: { Authorization: token },
        });
        const result = await res.text();
        setLiked(result === "좋아요 있음");
      } catch (err) {
        console.error("좋아요 상태 확인 실패:", err);
      }
    };

    fetchQuestion();
    checkLiked();
  }, [questionId]);

  const handleLikeToggle = async () => {
    const token = localStorage.getItem("token");
    if (!token || !isLoggedIn) {
      alert("로그인이 필요합니다.");
      return;
    }

    try {
      await fetch(`http://${API_BASE}/article/likeUp/${questionId}`, {
        method: "POST",
        headers: { Authorization: token },
      });

      setLiked((prev) => !prev);
      setQuestion((prev) => ({
        ...prev,
        likes: liked ? prev.likes - 1 : prev.likes + 1,
      }));
    } catch (err) {
      console.error("좋아요 처리 실패:", err);
    }
  };

  if (!question) return <div className="text-center py-10">로딩 중...</div>;

  return (
    <div className="w-full">
      <BannerSection />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">{question.title}</h1>
        <p className="text-sm text-gray-500">
          📘 관련 문제 번호:{" "}
          <Link
            to={`/problem/${question.problemNumber}`}
            className="text-blue-600 font-medium hover:underline"
          >
            {question.problemNumber}번
          </Link>
        </p>
        <div className="bg-gray-100 rounded-md p-3 text-sm text-gray-600 flex flex-wrap items-center gap-4">
          <span>작성자: {question.memberId}</span>
          <span>작성 시간: {new Date(question.updateDate).toLocaleString()}</span>
          <button
            onClick={handleLikeToggle}
            className="ml-auto flex items-center gap-1 text-red-500 font-medium hover:scale-105 transition"
          >
            {liked ? "❤️" : "🤍"} {question.likes}
          </button>
        </div>

        <div className="bg-white shadow-md rounded-lg p-5 space-y-4">
          <div className="text-gray-800 whitespace-pre-wrap">{question.content}</div>
          {question.code && (
            <pre className="bg-gray-900 text-green-300 font-mono text-sm p-4 rounded-lg overflow-x-auto">
              {question.code}
            </pre>
          )}
        </div>
                {/* ✅ 댓글 리스트 리프레시 트리거 전달 */}
        <QuestionCommentList questionId={questionId} refresh={refreshComments} />

        <QuestionCommentForm
          questionId={questionId}
          onSubmitComment={() => setRefreshComments((prev) => !prev)} // ✅ 새로고침 트리거
        />
      </div>
      <Footer />
    </div>
  );
};

export default QuestionDetail;
