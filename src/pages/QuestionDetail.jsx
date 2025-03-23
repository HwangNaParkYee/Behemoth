import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionCommentList from "../components/Question/QuestionCommentList";
import QuestionCommentForm from "../components/Question/QuestionCommentForm";

const QuestionDetail = () => {
  const { questionId } = useParams(); // ✅ 수정된 부분
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    const fetchQuestion = async () => {
      try {
        const res = await fetch(`http://localhost:8080/article/get/${questionId}`); // ✅ 수정
        if (!res.ok) throw new Error("질문 데이터를 불러올 수 없습니다.");
        const data = await res.json();

        const mapped = {
          id: data.articleId,
          problemNumber: data.problemNumber,
          title: data.title,
          content: data.content,
          code: data.code,
          memberId: data.memberName,
          likes: data.likes,
          updateDate: data.updateDate,
        };

        setQuestion(mapped);
      } catch (error) {
        console.error("❌ 질문 불러오기 실패:", error);
      }
    };

    fetchQuestion();
  }, [questionId]);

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
          <span>좋아요: ❤️ {question.likes}</span>
          <span>{new Date(question.updateDate).toLocaleString()}</span>
        </div>
        <div className="bg-white shadow-md rounded-lg p-5 space-y-4">
          <div className="text-gray-800 whitespace-pre-wrap">{question.content}</div>
          {question.code && (
            <pre className="bg-gray-900 text-green-300 font-mono text-sm p-4 rounded-lg overflow-x-auto">
              {question.code}
            </pre>
          )}
        </div>

        <QuestionCommentList questionId={questionId} />

        <QuestionCommentForm
          questionId={questionId}
          onSubmitComment={(comment) => {
            console.log("댓글 등록됨:", comment);
          }}
        />
      </div>
      <Footer />
    </div>
  );
};

export default QuestionDetail;
