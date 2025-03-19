import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

   
    console.log("로그인 시도:", { userId, password, rememberMe });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Log in</h2>

        {/* 로그인 폼 */}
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

          {/* 기억하기 체크박스 */}
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="mr-2"
            />
            <label className="text-gray-600 text-sm">Remember me</label>
          </div>

          {/* 로그인 버튼 */}
          <button
            type="submit"
            className="w-full bg-gray-400 text-white py-2 rounded-md hover:bg-gray-500 transition"
          >
            Log in
          </button>
        </form>

        {/* 비밀번호 찾기 & 회원가입 링크 */}
        <div className="text-center mt-4 text-sm text-gray-600">
          <Link to="#" className="hover:underline">Forgot your password?</Link>
        </div>
        <div className="text-center mt-2 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">Sign up</Link>
        </div>

        {/* 소셜 로그인 */}
        <div className="mt-6">
          <p className="text-center text-gray-500 text-sm">Or continue with</p>
          <div className="flex justify-center mt-3 space-x-4">
            <button className="text-blue-600 text-2xl">🔵</button>
            <button className="text-gray-900 text-2xl">🍏</button>
            <button className="text-red-600 text-2xl">🔴</button>
            <button className="text-blue-400 text-2xl">🔷</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
