import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";

const AskQuestion = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [problemNumber, setProblemNumber] = useState("");
  const [content, setContent] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("로그인 후 이용해주세요.");
      navigate("/login");
      return;
    }

    // 사용자 정보 받아오기
    fetch("http://localhost:8080/getMemberId", {
      headers: { Authorization: token },
    })
      .then((res) => res.text())
      .then((id) => setUserId(id))
      .catch(() => {
        alert("사용자 정보를 불러오지 못했습니다.");
        navigate("/");
      });

    // 자동 문제 번호 추천
    fetch("http://localhost:8080/getMaxProblemNumber")
      .then((res) => res.json())
      .then((maxNum) => setProblemNumber(maxNum + 1))
      .catch(() => setProblemNumber(""));
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // 유효성 검사
    if (!title || !content || !problemNumber) {
      setError("제목, 내용, 문제 번호는 필수입니다.");
      return;
    }
    if (isNaN(problemNumber)) {
      setError("문제 번호는 숫자만 입력 가능합니다.");
      return;
    }

    const questionData = { title, content, code, problemNumber };

    console.log("제출할 질문:", questionData);
    // TODO: API 요청

    alert("질문이 등록되었습니다!");
    navigate("/questions");
  };

  return (
    <div className="w-full">
      <BannerSection />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-xl font-bold text-gray-800">📝 질문 작성</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 제목 입력 */}
          <div>
            <label className="block text-sm font-medium mb-1">제목</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              placeholder="질문 제목을 입력하세요"
              required
            />
          </div>

          {/* 문제 번호 */}
          <div>
            <label className="block text-sm font-medium mb-1">문제 번호</label>
            <input
              type="number"
              value={problemNumber}
              onChange={(e) => setProblemNumber(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />
          </div>

          {/* 내용 */}
          <div>
            <label className="block text-sm font-medium mb-1">내용</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 h-40"
              placeholder="문제 상황을 자세히 설명해주세요."
              required
            />
          </div>

          {/* 코드 */}
          <div>
            <label className="block text-sm font-medium mb-1">관련 코드</label>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full bg-gray-900 text-green-300 font-mono text-sm px-3 py-2 rounded-md h-40"
              placeholder="예: chmod +x script.sh"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="text-right">
            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md font-semibold"
            >
              질문 등록
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default AskQuestion;
