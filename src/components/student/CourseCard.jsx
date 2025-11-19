import React from "react";

const CourseCard = ({ title, description, instructor, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer">
      <img src={image} className="rounded-t-2xl w-full h-40 object-cover" />

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-500 mt-2">{description}</p>

        <p className="text-sm text-gray-400 italic mt-3">Instructor: {instructor}</p>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 w-full rounded-lg hover:bg-blue-700 transition-all">
          Start Course
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
