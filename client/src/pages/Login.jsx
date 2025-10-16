import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = ({ setUserName }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  


    const handleLogin = (e) => {
    e.preventDefault();

    const storedEmail = localStorage.getItem("userEmail");
    const storedPassword = localStorage.getItem("userPassword");
    const storedName = localStorage.getItem("userName");

   
    if (email === storedEmail && password === storedPassword) {
      if (!storedName || storedName === "null") {
        
        const nameFromEmail = storedEmail.split("@")[0];
        localStorage.setItem("userName", nameFromEmail);
        setUserName(nameFromEmail);
      } else {
        setUserName(storedName);
      }

      toast.success("Login successful!");
      navigate("/home");
    } else {
      toast.error("Invalid credentials!");
    }
  };



  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center text-indigo-600">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/")} className="text-indigo-600 cursor-pointer font-semibold">
            Register
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;




