import React from "react";
import Sidebar from "../../components/student/Sidebar";

const Profile = () => {
  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full p-10">
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>

        <div className="bg-white p-6 mt-8 shadow rounded-xl w-full max-w-lg">
          <p className="font-semibold text-gray-700">Name: Nikita Rai</p>
          <p className="text-gray-600 mt-2">Email: nikita@gmail.com</p>
          <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
