import React from "react";
import Sidebar from "../../components/student/Sidebar";

const CoursePlayer = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full p-10">
        <h1 className="text-3xl font-bold text-gray-800">Course Player</h1>

        <div className="mt-8 bg-black rounded-xl overflow-hidden shadow-xl">
          <video controls className="w-full">
            <source src="" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <p className="text-gray-700 mt-4">Video description will appear here.</p>
      </div>
    </div>
  );
};

export default CoursePlayer;
