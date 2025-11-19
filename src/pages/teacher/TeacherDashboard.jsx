import React from "react";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import TeacherCourseCard from "../../components/teacher/TeacherCourseCard";

import Banner from "../../assets/teacher/banner.jpg";
import C1 from "../../assets/teacher/t1.jpg";
import C2 from "../../assets/teacher/t2.jpg";

const TeacherDashboard = () => {
  
  // ✅ Get logged-in teacher name from localStorage
  const instructor = localStorage.getItem("user_name") || "Instructor";

  const courses = [
    {
      title: "React Masterclass",
      students: 128,
      created: "Jan 2025",
      image: C1,
    },
    {
      title: "JavaScript Deep Dive",
      students: 210,
      created: "Feb 2025",
      image: C2,
    },
  ];

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <TeacherSidebar />

      <div className="ml-64 w-full p-10">

        {/* Banner */}
        <div
          className="w-full h-56 rounded-3xl bg-cover bg-center shadow-xl"
          style={{ backgroundImage: `url(${Banner})` }}
        >
          <div className="w-full h-full bg-black/40 rounded-3xl flex flex-col justify-center px-10">
            <h1 className="text-4xl font-bold text-white">
              Hello, {instructor} 
            </h1>
            <p className="text-white text-lg mt-2">
              Manage your courses and students efficiently.
            </p>
          </div>
        </div>

        {/* Analytics */}
        <h2 className="text-2xl font-bold text-gray-800 mt-10">Dashboard Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-700">Total Students</h3>
            <p className="text-3xl font-bold text-blue-600 mt-3">338</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-700">Courses Published</h3>
            <p className="text-3xl font-bold text-blue-600 mt-3">12</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-gray-700">Earnings</h3>
            <p className="text-3xl font-bold text-green-600 mt-3">₹45,800</p>
          </div>
        </div>

        {/* Courses */}
        <h2 className="text-2xl font-bold text-gray-800 mt-10">Your Courses</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
          {courses.map((course, i) => (
            <TeacherCourseCard key={i} {...course} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default TeacherDashboard;
