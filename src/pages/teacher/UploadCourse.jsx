import React, { useState } from "react";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";

const UploadCourse = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  return (
    <div className="flex">
      <TeacherSidebar />

      <div className="ml-64 w-full p-10">
        
        <h1 className="text-3xl font-bold text-gray-800">Upload New Course</h1>

        <div className="mt-8 bg-white p-6 rounded-xl shadow-md w-full max-w-2xl">
          
          <label className="block font-semibold">Course Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
            placeholder="Enter course name"
          />

          <label className="block mt-4 font-semibold">Description</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full mt-1 p-2 border rounded"
            placeholder="Course description"
          />

          <label className="block mt-4 font-semibold">Upload Thumbnail</label>
          <input type="file" className="w-full mt-1 p-2 border rounded" />

          <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
            Upload Course
          </button>

        </div>

      </div>
    </div>
  );
};

export default UploadCourse;
