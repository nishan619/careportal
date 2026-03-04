import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Top() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to log out?"
    );

    if (confirmLogout) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      navigate("/");
    }
  };

  return (
    <header className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white shadow-2xl border-b-4 border-yellow-500">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-wide drop-shadow-lg pointer-events-none">
  MEDFLOW
</h1>


        <nav className="space-x-8 text-lg font-bold">
          {/* Home */}
          <Link
            to="/home"
            className="text-yellow-100 hover:text-yellow-300 hover:underline transition"
          >
            Home
          </Link>

          {/* Doctors */}
          <Link
            to="/doctors"
            className="text-yellow-100 hover:text-yellow-300 hover:underline transition"
          >
            Doctors
          </Link>

          {/* Appointments */}
          <Link
            to="/appointments"
            className="text-yellow-100 hover:text-yellow-300 hover:underline transition"
          >
            Appointments
          </Link>

          {/* Admin (ONLY admin users) */}
          {isLoggedIn && role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="text-yellow-100 hover:text-yellow-300 hover:underline transition"
            >
              Admin
            </Link>
          )}

          {/* Logout (ONLY if logged in) */}
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="text-yellow-100 hover:text-red-200 hover:underline transition"
            >
              Log Out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
