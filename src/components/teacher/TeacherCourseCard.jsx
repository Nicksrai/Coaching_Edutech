import React from "react";

const TeacherCourseCard = ({ title, students, created, image }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
      <img src={image} alt={title} className="rounded-t-xl w-full h-40 object-cover" />

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>

        <p className="text-sm text-gray-500 mt-2">Enrolled Students: {students}</p>
        <p className="text-sm text-gray-400 italic">Created: {created}</p>

        <button className="mt-4 bg-blue-600 w-full text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Manage Course
        </button>
      </div>
    </div>
  );
};

export default TeacherCourseCard;
