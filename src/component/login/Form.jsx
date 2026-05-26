import React from 'react'

const Form = ({ type }) => {
  return (
    <div className="h-screen flex justify-center items-center">

      <div className="border p-6 rounded-xl w-80 flex flex-col gap-4 shadow-lg">

        <h1 className="text-2xl font-bold text-center">
          {type === "login" ? "Login" : "Signup"}
        </h1>

        {type !== "login" && (
          <>
            <input
              className="border p-2 rounded"
              type="text"
              placeholder="Name"
            />

            <input
              className="border p-2 rounded"
              type="text"
              placeholder="Address"
            />

            <input
              className="border p-2 rounded"
              type="text"
              placeholder="Phone"
            />
          </>
        )}

        <input
          className="border p-2 rounded"
          type="email"
          placeholder="Email"
        />

        <input
          className="border p-2 rounded"
          type="password"
          placeholder="Password"
        />

        <button className="bg-black text-white p-2 rounded transition-all duration-300 hover:bg-gray-800">
          {type === "login" ? "Login" : "Signup"}
        </button>

      </div>
    </div>
  )
}

export default Form;