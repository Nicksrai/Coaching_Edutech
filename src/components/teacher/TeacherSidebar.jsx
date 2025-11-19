import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiBook,
  FiUpload,
  FiUsers,
  FiBarChart2,
  FiLogOut,
} from "react-icons/fi";

const TeacherSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", icon: <FiHome size={20} />, path: "/teacher/dashboard" },
    { label: "My Courses", icon: <FiBook size={20} />, path: "/teacher/manage-courses" },
    { label: "Upload Course", icon: <FiUpload size={20} />, path: "/teacher/upload" },
    { label: "Students", icon: <FiUsers size={20} />, path: "/teacher/students" },
    { label: "Assignment", icon: <FiBarChart2 size={20} />, path: "/teacher/assignment" },
  ];

  return (
    <div className="h-screen w-64 bg-white border-r shadow-sm fixed top-0 left-0 flex flex-col py-6 z-50">

      {/* Logo / Title */}
      <h2 className="text-3xl font-extrabold text-blue-600 px-6 mb-10">
        Instructor<span className="text-blue-400">Panel</span>
      </h2>

      {/* Menu */}
      <nav className="flex flex-col space-y-2 px-4">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 font-medium 
              transition-all duration-200 hover:bg-blue-50 hover:text-blue-600
              ${isActive ? "bg-blue-100 text-blue-700 shadow-sm" : ""}`}
            >
              <span
                className={`p-2 rounded-lg ${
                  isActive ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"
                }`}
              >
                {item.icon}
              </span>

              <span className="text-lg">{item.label}</span>
            </Link>
          );
        })}

        {/* Logout */}
        <Link
          to="/login"
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 font-medium mt-6
          hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <span className="p-2 bg-red-100 text-red-500 rounded-lg">
            <FiLogOut size={20} />
          </span>
          <span className="text-lg">Logout</span>
        </Link>
      </nav>
    </div>
  );
};

export default TeacherSidebar;
