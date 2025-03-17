import { useState } from "react";
import { useParams } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
import ProblemHeader from "../components/problem/ProblemHeader";
import ProblemInfoTable from "../components/problem/ProblemInfoTable";
import ProblemDescription from "../components/problem/ProblemDescription";
import ProblemConsole from "../components/problem/ProblemConsole";
import ProblemHint from "../components/problem/ProblemHint";

const ProblemDetail = () => {
  const [code, setCode] = useState("// 여기에 코드를 작성하세요.");
  const [output, setOutput] = useState("실행 결과가 여기에 표시됩니다.");
  const [showHint, setShowHint] = useState(false);
  const { id } = useParams(); // URL에서 문제 ID 가져오기

  return (
    <div className="w-full">
      {/* 광고 배너 */}
      <BannerSection />

      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* 문제 상단 버튼 */}
        <ProblemHeader id={id} />

        {/* 문제 정보 테이블 */}
        <ProblemInfoTable />

        {/* 문제 설명 */}
        <ProblemDescription />

        {/* 코드 작성 & 실행 */}
        <ProblemConsole code={code} setCode={setCode} output={output} setOutput={setOutput} />

        {/* 힌트 보기 */}
        <ProblemHint showHint={showHint} setShowHint={setShowHint} />
      </div>

      {/* 푸터 추가 */}
      <Footer />
    </div>
  );
};

export default ProblemDetail;
