import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerSection from "../components/PublicComponents/BannerSection";
import Footer from "../components/PublicComponents/Footer";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const AskQuestion = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [problemNumber, setProblemNumber] = useState("");
  const [content, setContent] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [problemList, setProblemList] = useState([]);  // 배열로 초기화
  const [showDropdown, setShowDropdown] = useState(false);
  const [filteredList, setFilteredList] = useState([]);




  useEffect(() => {
    // 로그인 상태 확인
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_BASE}/me`, {
          method: "GET",
          credentials: "include",
        });
        
        if (!res.ok) {
          alert("로그인 후 이용해주세요.");
          navigate("/login");
          return;
        }
        
        // 문제 번호 전체 리스트 가져오기
        const numbersRes = await fetch(`${API_BASE}/all-numbers`, {
          credentials: "include" // 쿠키 포함
        });
        
        if (numbersRes.ok) {
          const data = await numbersRes.json();
          setProblemList(data);
          setFilteredList(data); // 초기 상태
        } else {
          setProblemList([]);
          setFilteredList([]);
        }
      } catch (error) {
        console.error("인증 또는 데이터 로딩 에러:", error);
        setProblemList([]);
        setFilteredList([]);
      }
    };
    
    checkAuth();
  }, [navigate]);


  const handleSearch = (value) => {
    setProblemNumber(value);
    const filtered = problemList.filter((num) =>
      num.toString().includes(value)
    );
    setFilteredList(filtered);
    setShowDropdown(true);
  };

  // 선택 시 입력창에 반영
  const handleSelect = (num) => {
    setProblemNumber(num);
    setShowDropdown(false);
  };


  const handleSubmit = async (e) => {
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

    const questionData = {
      title,
      content,
      code,
      problemId: Number(problemNumber),
    };

    try {
      const res = await fetch(`${API_BASE}/article/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // HTTP-only 쿠키를 포함하여 요청
        body: JSON.stringify(questionData),
      });

      if (!res.ok) {
        if (res.status === 401) {
          alert("로그인 세션이 만료되었습니다. 다시 로그인해주세요.");
          navigate("/login");
          return;
        }
        throw new Error("서버 오류로 질문 등록 실패");
      }

      const result = await res.json();
      alert(`질문이 성공적으로 등록되었습니다!\n[문제 ${result.problemNumber}] ${result.title}`);
      navigate("/questions");
    } catch (err) {
      console.error(err);
      setError("질문 등록에 실패했습니다. 다시 시도해주세요.");
    }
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

          {/* 문제 번호 드롭다운 */}
          <div className="relative">
            <label className="block text-sm font-medium mb-1">문제 번호</label>
            <input
              type="text"
              value={problemNumber}
              onChange={(e) => handleSearch(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)} // blur 이벤트로 닫기
              placeholder="문제 번호 입력 또는 선택"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              required
            />

            {showDropdown && filteredList.length > 0 && (
              <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md max-h-48 overflow-y-auto shadow-md">
                {filteredList.map((num) => (
                  <li
                    key={num}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer text-sm"
                    onClick={() => handleSelect(num)}
                  >
                    {num}
                  </li>
                ))}
              </ul>
            )}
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
