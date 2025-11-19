import React from "react";
import Sidebar from "../../components/student/Sidebar";
import Navbar from "../../components/Navbar";

import ReactImg from "../../assets/student/react.jpg";
import JsImg from "../../assets/student/advjs.jpg";
import PyImg from "../../assets/student/python.jpg";

const MyCourses = () => {
  const enrolledCourses = [
    {
      title: "React for Beginners",
      progress: 45,
      instructor: "Nikita Rai",
      image: ReactImg,
    },
    {
      title: "Advanced JavaScript",
      progress: 20,
      instructor: "John Doe",
      image: JsImg,
    },
    {
      title: "Python for Data Science",
      progress: 75,
      instructor: "Jane Smith",
      image: PyImg,
    },
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar />

      <div className="flex bg-gray-100 pt-20 min-h-screen">

        {/* Sidebar (hidden on mobile) */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 md:ml-64 p-6 md:p-10">

          <h1 className="text-3xl font-bold text-gray-800">My Courses</h1>
          <p className="text-gray-600 mt-2">Courses you are currently enrolled in.</p>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {enrolledCourses.map((course, index) => (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition"
              >
                {/* Image */}
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-40 w-full object-cover"
                />

                {/* Course Info */}
                <div className="p-5">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {course.title}
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    Instructor: {course.instructor}
                  </p>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <p className="text-gray-600 text-sm mb-1">Progress</p>

                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>

                    <p className="text-right text-sm text-gray-500 mt-1">
                      {course.progress}%
                    </p>
                  </div>

                  {/* Button */}
                  <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition">
                    Continue Course
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </>
  );
};

export default MyCourses;
