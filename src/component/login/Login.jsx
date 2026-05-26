const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-300">
      
      <div className="bg-green-400 p-8 rounded-xl shadow-lg w-[350px] h-[50%} ">
        
        <h1 className="text-3xl font-bold text-center mb-6 text-white italic">
          Login
        </h1>

        <form className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Enter Email"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

          <button
            className="bg-pink-400 text-white p-3 rounded-lg hover:bg-blue-600 cursor-pointer ml-[200px]"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;