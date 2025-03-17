import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import QuestionTable from "../components/Question/QuestionTable";

const ProblemQuestions = () => {
  const { id } = useParams();

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 문제 상단 버튼 */}
        <ProblemHeader id={id} />

        {/* 질문 목록 테이블 */}
        <QuestionTable problemId={id} />
      </div>

      {/* 푸터 추가 */}
      <Footer />
    </div>
  );
};

export default ProblemQuestions;
