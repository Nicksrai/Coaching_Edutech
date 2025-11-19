import React from "react";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";

const ManageCourses = () => {
  const courses = [
    {
      id: 1,
      title: "React Masterclass",
      students: 128,
      created: "Jan 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=60",
    },
    {
      id: 2,
      title: "JavaScript Deep Dive",
      students: 210,
      created: "Feb 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=60",
    },
    {
      id: 3,
      title: "Python for Data Science",
      students: 188,
      created: "Mar 2025",
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=60",
    },
  ];

  return (
    <div className="flex">
      {/* Sidebar */}
      <TeacherSidebar />

      {/* Main Content */}
      <div className="w-full p-8 md:ml-64 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold text-gray-800">Manage Courses</h1>
        <p className="text-gray-600 mt-1">View, edit, or delete your courses.</p>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Thumbnail */}
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-40 object-cover"
              />

              {/* Course Details */}
              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-800">
                  {course.title}
                </h3>

                <p className="text-gray-600 mt-1 text-sm">
                  Students Enrolled:{" "}
                  <span className="font-semibold">{course.students}</span>
                </p>

                <p className="text-gray-600 text-sm">
                  Created:{" "}
                  <span className="font-semibold">{course.created}</span>
                </p>

                {/* Buttons */}
                <div className="flex gap-3 mt-5">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg shadow transition">
                    Edit
                  </button>

                  <button className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg shadow transition">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default ManageCourses;
