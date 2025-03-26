import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const API_BASE = import.meta.env.VITE_API_BASE_URL;


const Login = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate(); // 로그인 성공 시 이동

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("로그인 시도:", { userId, password, rememberMe });

    
    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ memberId: userId, password }),
      });
      
      const result = await response.text();
      if (response.ok) {
        console.log("로그인 성공:", result);
        localStorage.setItem("token", result); // ✅ JWT 토큰 로컬스토리지에 저장
        alert("로그인 성공!");
        navigate("/"); // 로그인 성공 후 홈으로 이동
      } else {
        console.error("로그인 실패:", result);
        alert("로그인 실패. 아이디 또는 비밀번호를 확인하세요.");
      }
    } catch (error) {
      console.error("로그인 요청 오류:", error);
      alert("서버 연결에 문제가 발생했습니다.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Log in</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-600 text-sm mb-1">UserID</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-600 text-sm mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="mr-2"
            />
            <label className="text-gray-600 text-sm">Remember me</label>
          </div>

          <button
            type="submit"
            className="w-full bg-gray-400 text-white py-2 rounded-md hover:bg-gray-500 transition"
          >
            Log in
          </button>
        </form>

        <div className="text-center mt-4 text-sm text-gray-600">
          <Link to="#" className="hover:underline">Forgot your password?</Link>
        </div>
        <div className="text-center mt-2 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">Sign up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;