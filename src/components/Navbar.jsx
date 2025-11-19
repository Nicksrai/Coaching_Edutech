import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserCircleIcon,
  ArrowLeftOnRectangleIcon as LogoutIcon,
} from "@heroicons/react/24/outline";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userDetails, setUserDetails] = useState({});
  const navigate = useNavigate();
  const menuRef = useRef();

  // ✅ Function to check login status
  const checkLoginStatus = () => {
    const user_id = localStorage.getItem("user_id");
    const user_name = localStorage.getItem("user_name");
    const user_email = localStorage.getItem("user_email");
    const user_role = localStorage.getItem("user_role");

    if (user_id) {
      setIsLoggedIn(true);
      setUserDetails({
        name: user_name,
        email: user_email,
        role: user_role,
      });
    } else {
      setIsLoggedIn(false);
      setUserDetails({});
    }
  };

  // ✅ Run check on load + listen for login/logout events
  useEffect(() => {
    checkLoginStatus();
    window.addEventListener("userStateChange", checkLoginStatus);
    return () => {
      window.removeEventListener("userStateChange", checkLoginStatus);
    };
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setMenuOpen(false);
    window.dispatchEvent(new Event("userStateChange")); // notify other components
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 hover:text-indigo-600 transition"
        >
          SuccessNation
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            About
          </Link>
          <Link
            to="/solutions"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Solutions
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-blue-600 font-medium transition"
          >
            Contact
          </Link>
        </div>

        {/* Right Side (Account / Login/Register) */}
        <div className="relative" ref={menuRef}>
          {!isLoggedIn ? (
            // 🔹 Show Login & Register when NOT logged in
            <div className="space-x-3">
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium"
              >
                Register
              </Link>
            </div>
          ) : (
            // 🔹 Show Account Icon when logged in
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center focus:outline-none"
              >
                <UserCircleIcon className="w-8 h-8 text-blue-600 hover:text-indigo-700 transition" />
                <span className="ml-2 font-semibold text-gray-800 hidden sm:inline">
                  Hi, {userDetails.name || "User"}
                </span>
              </button>

              {/* Account Dropdown */}
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-64 bg-white border border-gray-200 rounded-xl shadow-lg py-3 z-50"
                  >
                    {/* User Info */}
                    <div className="px-4 pb-3 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {userDetails.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {userDetails.email}
                      </p>
                      <p className="text-xs text-blue-600 capitalize mt-1">
                        {userDetails.role || "student"}
                      </p>
                    </div>

                    {/* Dropdown Options */}
                    <div className="mt-2">
                      <Link
                        to={
                          userDetails.role === "staff"
                            ? "/teacher/dashboard"
                            : "/student/dashboard"
                        }
                        onClick={() => setMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition"
                      >
                        My Dashboard
                      </Link>
                      <Link
                        to="/complete-profile"
                        onClick={() => setMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition"
                      >
                        Edit Profile
                      </Link>

                      {/* Logout */}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center justify-start px-4 py-2 mt-2 text-sm text-red-600 hover:bg-red-50 transition"
                      >
                        <LogoutIcon className="w-5 h-5 mr-2" /> Logout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
