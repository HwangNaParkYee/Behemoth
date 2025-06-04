import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../components/PublicComponents/Footer";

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
      console.log(`${API_BASE}/login 요청 시작`);
      
      // 로그인 전 상태 확인
      console.log("로그인 전 쿠키:", document.cookie);
      
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // HTTP-only 쿠키 받기 위해 필수
        body: JSON.stringify({ memberId: userId, password }),
      });
      
      console.log("로그인 응답 상태:", response.status);
      console.log("로그인 응답 헤더:", [...response.headers.entries()]);
      
      if (response.ok) {
        console.log("로그인 성공");
        alert("로그인 성공!");
        
        // 사용자 정보 즉시 조회하여 상태 업데이트
        try {
          const meResponse = await fetch(`${API_BASE}/me`, {
            method: "GET",
            credentials: "include",
            cache: "no-store"
          });
          
          console.log("me API 응답:", meResponse.status);
          
          if (meResponse.ok) {
            const userData = await meResponse.json();
            console.log("사용자 정보:", userData);
          }
        } catch (err) {
          console.error("사용자 정보 조회 실패:", err);
        }
        
        // 쿠키가 브라우저에 제대로 설정되었는지 확인
        console.log("로그인 후 쿠키:", document.cookie);
        
        // 페이지 새로고침 (약간 지연 후)
        setTimeout(() => {
          window.location.href = "/";
        }, 300);
      } else {
        const errorText = await response.text();
        console.error("로그인 실패:", errorText);
        alert("로그인 실패. 아이디 또는 비밀번호를 확인하세요.");
      }
    } catch (error) {
      console.error("로그인 요청 오류:", error);
      alert("서버 연결에 문제가 발생했습니다.");
    }
  };

  return (
  <div className="flex flex-col min-h-screen"> {/* Add flex-col and min-h-screen here */}
    <div className="flex-grow flex justify-center items-center bg-col">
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
  <Footer />
  </div>
  );
};

export default Login;