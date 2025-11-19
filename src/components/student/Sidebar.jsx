import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiHome, FiBook, FiClipboard, FiLayers, FiUser, FiLogOut, FiMenu } from "react-icons/fi";

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    window.dispatchEvent(new Event("userStateChange"));
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 bg-blue-500 text-white p-2 rounded-lg z-50"
      >
        <FiMenu size={22} />
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-xl transition-transform duration-300 
        z-40 pt-20 md:translate-x-0 
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <nav className="p-6 space-y-8 text-gray-700 text-lg">

          <Link className="flex items-center gap-3" to="/student/dashboard">
            <FiHome size={22} /> Dashboard
          </Link>

          <Link className="flex items-center gap-3" to="/student/my-courses">
            <FiBook size={22} /> My Courses
          </Link>

          <Link className="flex items-center gap-3" to="/student/assignments">
            <FiClipboard size={22} /> Assignments
          </Link>

          <Link className="flex items-center gap-3" to="/student/notes">
            <FiLayers size={22} /> Resources
          </Link>

          <Link className="flex items-center gap-3" to="/student/profile">
            <FiUser size={22} /> Profile
          </Link>

          {/* Logout */}
          <button
            onClick={logout}
            className="flex items-center gap-3 text-red-600"
          >
            <FiLogOut size={22} /> Logout
          </button>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
