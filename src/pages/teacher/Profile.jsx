import React from "react";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";

const Profile = () => {
  return (
    <div className="flex">
      <TeacherSidebar />

      <div className="ml-64 w-full p-10">
        
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>

        <div className="bg-white p-6 mt-8 rounded-xl shadow w-full max-w-lg">
          <p className="font-semibold text-gray-700">Name: Prof. Nikita Rai</p>
          <p className="text-gray-600 mt-2">Email: teacher@gmail.com</p>
          <button className="mt-6 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
            Edit Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;
