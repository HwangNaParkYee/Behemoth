import { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  
  const handleSignUp = (e) => {
    e.preventDefault();
    console.log("회원가입 시도:", { userId, password });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Create an account
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        {/* 회원가입 폼 */}
        <form onSubmit={handleSignUp} className="space-y-4">
          {/* User ID */}
          <div>
            <label className="block text-gray-600 text-sm mb-1">
              UserID
              <span className="ml-2 text-gray-400 text-xs">(We will use your email as your user ID)</span>
            </label>
            <input
              type="email"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 text-sm mb-1">Password</label>
            <div className="relative">
              <input
                type={passwordVisible ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setPasswordVisible(!passwordVisible)}
                className="absolute right-3 top-3 text-gray-500"
              >
                {passwordVisible ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* 비밀번호 조건 */}
          <ul className="text-xs text-gray-500 space-y-1">
            <li>✔ Use 8 or more characters</li>
            <li>✔ Use upper and lower case letters (e.g. Aa)</li>
            <li>✔ Use a number (e.g. 1234)</li>
            <li>✔ Use a symbol (e.g. !@#$)</li>
          </ul>

          {/* 회원가입 버튼 */}
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
          >
            Sign in
          </button>
        </form>

        {/* 이용약관 & 로그인 링크 */}
        <p className="text-center text-xs text-gray-500 mt-4">
          By creating an account, you agree to the{" "}
          <Link to="#" className="underline">
            Terms of use
          </Link>{" "}
          and{" "}
          <Link to="#" className="underline">
            Privacy Policy
          </Link>.
        </p>

        <div className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
