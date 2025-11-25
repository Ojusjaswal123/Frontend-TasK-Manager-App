// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-indigo-600 text-white relative">
      <h1
        onClick={() => navigate("/")}
        className="text-xl font-bold cursor-pointer"
      >
        TaskManager
      </h1>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-6 items-center">
        {!token ? (
          <>
            <Link className="hover:text-gray-200" to="/login">
              Login
            </Link>
            <Link className="hover:text-gray-200" to="/signup">
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link className="hover:text-gray-200" to="/dashboard">
              Dashboard
            </Link>
            <Link className="hover:text-gray-200" to="/profile">
              Profile
            </Link>
            <span className="text-sm">Hello, {user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white"
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden bg-white text-indigo-600 px-3 py-1 rounded font-semibold"
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-14 right-4 bg-white text-indigo-600 w-40 rounded-lg shadow-lg p-3 flex flex-col gap-3 md:hidden">
          {!token ? (
            <>
              <Link
                className="hover:bg-indigo-100 px-2 py-1 rounded"
                to="/login"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                className="hover:bg-indigo-100 px-2 py-1 rounded"
                to="/signup"
                onClick={() => setOpen(false)}
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <Link
                className="hover:bg-indigo-100 px-2 py-1 rounded"
                to="/dashboard"
                onClick={() => setOpen(false)}
              >
                Dashboard
              </Link>
              {/* <Link
                className="hover:bg-indigo-100 px-2 py-1 rounded"
                to="/profile"
                onClick={() => setOpen(false)}
              >
                Profile
              </Link> */}
              <button
                onClick={() => {
                  handleLogout();
                  setOpen(false);
                }}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
