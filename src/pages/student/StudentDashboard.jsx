import React from "react";
import Sidebar from "../../components/student/Sidebar";
import CourseCard from "../../components/student/CourseCard";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import Banner from "../../assets/student/banner.jpg";
import ReactImg from "../../assets/student/s1.jpg";
import JsImg from "../../assets/student/s2.jpg";
import PyImg from "../../assets/student/s3.jpg";

const StudentDashboard = () => {
  const studentName = localStorage.getItem("user_name") || "Student";

  const courses = [
    {
      title: "React for Beginners",
      description: "Start your React journey with hands-on examples.",
      instructor: "Nikita Rai",
      image: ReactImg,
    },
    {
      title: "Advanced JavaScript",
      description: "Deep dive into modern JavaScript concepts.",
      instructor: "John Doe",
      image: JsImg,
    },
    {
      title: "Python for Data Science",
      description: "Data analysis, ML, Pandas & NumPy.",
      instructor: "Jane Smith",
      image: PyImg,
    },
  ];

  return (
    <>
      {/* ⭐ NAVBAR */}
      <Navbar />

      <div className="flex bg-gray-100 pt-20 min-h-screen">

        {/* ⭐ SIDEBAR (fixed on large screens, sliding on mobile) */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* ⭐ MAIN DASHBOARD CONTENT */}
        <div className="flex-1 md:ml-64 p-6 md:p-10">

          {/* Banner Section */}
          <div
            className="w-full h-48 md:h-56 rounded-3xl bg-cover bg-center shadow-xl"
            style={{ backgroundImage: `url(${Banner})` }}
          >
            <div className="w-full h-full bg-black/40 rounded-3xl flex flex-col justify-center px-6 md:px-10">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Welcome, {studentName} 👋
              </h1>
              <p className="text-white text-lg mt-2">
                Continue your learning journey with personalized insights.
              </p>
            </div>
          </div>

          {/* Courses Section */}
          <h2 className="text-2xl font-bold text-gray-800 mt-10">Your Courses</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {courses.map((c, i) => (
              <CourseCard key={i} {...c} />
            ))}
          </div>
        </div>
      </div>

      {/* ⭐ FOOTER */}
      
    </>
  );
};

export default StudentDashboard;
