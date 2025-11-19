import React from "react";
import Sidebar from "../../components/student/Sidebar";
import Navbar from "../../components/Navbar";

const Assignments = () => {
  const assignmentList = [
    {
      title: "React Basics – Build a Component",
      subject: "Web Development",
      deadline: "2025-02-10",
      status: "Pending",
    },
    {
      title: "JavaScript ES6 Concepts",
      subject: "Programming",
      deadline: "2025-02-06",
      status: "Submitted",
    },
    {
      title: "Python Pandas Mini Project",
      subject: "Data Science",
      deadline: "2025-01-30",
      status: "Overdue",
    },
  ];

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    Submitted: "bg-green-100 text-green-700",
    Overdue: "bg-red-100 text-red-700",
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      <div className="flex bg-gray-100 min-h-screen pt-20">

        {/* Sidebar */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 md:ml-64 p-6 md:p-10">
          <h1 className="text-3xl font-bold text-gray-800">Assignments</h1>
          <p className="text-gray-600 mt-2">Your upcoming and submitted tasks.</p>

          <div className="mt-8 space-y-6">

            {assignmentList.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 shadow-lg rounded-xl border border-gray-200 hover:shadow-xl transition"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                  {/* Left Section */}
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      {item.title}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1">
                      Subject: {item.subject}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Deadline: <span className="font-medium">{item.deadline}</span>
                    </p>
                  </div>

                  {/* Right section: Status + Button */}
                  <div className="mt-4 md:mt-0 text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor[item.status]}`}
                    >
                      {item.status}
                    </span>

                    <button className="block md:inline-block mt-3 md:mt-0 md:ml-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition">
                      {item.status === "Submitted" ? "View" : "Upload"}
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </>
  );
};

export default Assignments;
