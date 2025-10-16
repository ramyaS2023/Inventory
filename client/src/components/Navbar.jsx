import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ userName, setUserName }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userName");
    navigate("/");
    setUserName(" ");
  };

  return (
    <nav className="bg-indigo-600 p-4 shadow-md flex justify-between items-center">
      <h1
        onClick={() => navigate("/home")}
        className="text-white text-2xl font-bold cursor-pointer"
      >
        📦 Product Inventory
      </h1>

      {userName ? (
        <div className="flex items-center gap-3 text-white">
          <span> {userName} </span>
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 px-3 py-1 rounded-md font-semibold hover:bg-indigo-100"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="bg-white text-indigo-600 px-3 py-1 rounded-md font-semibold hover:bg-indigo-100"
        >
          Login
        </button>
      )}
    </nav>
  );
};

export default Navbar;
