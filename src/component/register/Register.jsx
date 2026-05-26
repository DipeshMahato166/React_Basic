const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Register
        </h1>

        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Enter Name"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Enter Address"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

          <input
            type="tel"
            placeholder="Enter Phone Number"
            className="border border-gray-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />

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
            className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600"
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
};

export default Register;