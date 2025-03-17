const LoginForm = () => {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="w-full max-w-md p-6 bg-white shadow-md rounded-2xl">
          <div className="p-4">
            <h2 className="text-2xl font-semibold text-center mb-6">Log in</h2>
            <input type="text" placeholder="UserID" className="w-full p-2 border rounded-md mb-2" />
            <input type="password" placeholder="Password" className="w-full p-2 border rounded-md mb-4" />
            <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-md">Log in</button>
          </div>
        </div>
      </div>
    );
  };
  
  export default LoginForm;