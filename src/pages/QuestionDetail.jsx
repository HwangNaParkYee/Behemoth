import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ 추가
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import QuestionCommentList from "../components/Question/QuestionCommentList";
import QuestionCommentForm from "../components/Question/QuestionCommentForm";


const QuestionDetail = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    // ✅ 예시 데이터
    const dummy = {
      id,
      title: "chmod 권한 설정이 안돼요",
      content: "파일에 권한을 줬는데 실행이 안됩니다. 도와주세요!",
      code: "chmod +x script.sh",
      memberId: "linux_guru",
      likes: 5,
      updateDate: "2025-03-24T10:30:00",
      problemNumber: 1000, // ✅ 예시 문제 번호 추가
    };

    setQuestion(dummy); // 나중에 fetch로 교체 가능
  }, [id]);

  if (!question) return <div className="text-center py-10">로딩 중...</div>;

  return (
    <div className="w-full">
      <BannerSection />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 제목 */}
        <h1 className="text-2xl font-bold text-gray-800">{question.title}</h1>

        {/* 문제 번호 (제목 바로 아래) */}
        <p className="text-sm text-gray-500">
          📘 관련 문제 번호:{" "}
          <Link
            to={`/problem/${question.problemNumber}`} // ✅ 클릭 시 이동
            className="text-blue-600 font-medium hover:underline"
          >
            {question.problemNumber}번
          </Link>
        </p>

        {/* 메타 정보 */}
        <div className="bg-gray-100 rounded-md p-3 text-sm text-gray-600 flex flex-wrap items-center gap-4">
          <span>작성자: {question.memberId}</span>
          <span>좋아요: ❤️ {question.likes}</span>
          <span>{new Date(question.updateDate).toLocaleString()}</span>
        </div>

        {/* 질문 내용 + 코드 묶음 */}
        <div className="bg-white shadow-md rounded-lg p-5 space-y-4">
          {/* 질문 내용 */}
          <div className="text-gray-800 whitespace-pre-wrap">{question.content}</div>

          {/* 코드 블록 */}
          {question.code && (
            <pre className="bg-gray-900 text-green-300 font-mono text-sm p-4 rounded-lg overflow-x-auto">
              {question.code}
            </pre>
          )}
        </div>

        {/* 댓글 목록 */}
        <QuestionCommentList questionId={id} />

        <QuestionCommentForm
        questionId={id}
        onSubmitComment={(comment) => {
            console.log("댓글 등록됨:", comment);
            // ✅ 여기서 API 요청 혹은 상태 업데이트 해도 됨
        }}
        />
      </div>
      <Footer />
    </div>
  );
};

export default QuestionDetail;
