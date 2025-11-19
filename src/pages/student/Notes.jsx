import React from "react";
import Sidebar from "../../components/student/Sidebar";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { FaMicrophoneAlt, FaFileAlt } from "react-icons/fa";

const Notes = () => {
  const textNotes = [
    {
      title: "React Basics Notes",
      subject: "Web Development",
      date: "2025-01-18",
    },
    {
      title: "JavaScript Revision Notes",
      subject: "Programming",
      date: "2025-01-10",
    },
  ];

  const voiceNotes = [
    {
      title: "AI Voice Note – JS Hoisting",
      duration: "1 min 45 sec",
      date: "2025-01-12",
    },
    {
      title: "React Components Overview",
      duration: "2 min 10 sec",
      date: "2025-01-05",
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      <div className="flex bg-gray-100 min-h-screen pt-20">
        
        {/* SIDEBAR */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* MAIN CONTENT */}
        <div className="flex-1 p-6 md:p-10 md:ml-64">

          <h1 className="text-3xl font-bold text-gray-800">Notes</h1>
          <p className="text-gray-600 mt-2">Your study notes & AI voice notes.</p>

          {/* ---- Text Notes Section ---- */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-gray-700 mb-4">📘 Study Notes</h2>

            {textNotes.length === 0 ? (
              <p className="bg-white p-6 shadow rounded-lg">No notes saved yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {textNotes.map((note, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 shadow-lg border border-gray-200 rounded-xl hover:shadow-xl transition"
                  >
                    <div className="flex items-center gap-3">
                      <FaFileAlt className="text-blue-600 text-2xl" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">{note.title}</h3>
                        <p className="text-gray-600 text-sm">{note.subject}</p>
                        <p className="text-gray-500 text-xs mt-1">Added on {note.date}</p>
                      </div>
                    </div>

                    <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                      View Note
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ---- Voice Notes Section ---- */}
          <div className="mt-12">
            <h2 className="text-xl font-bold text-gray-700 mb-4">🎙 AI Voice Notes</h2>

            {voiceNotes.length === 0 ? (
              <p className="bg-white p-6 shadow rounded-lg">No voice notes available.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {voiceNotes.map((vn, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 shadow-lg border border-gray-200 rounded-xl hover:shadow-xl transition"
                  >
                    <div className="flex items-center gap-3">
                      <FaMicrophoneAlt className="text-purple-600 text-2xl" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {vn.title}
                        </h3>
                        <p className="text-gray-600 text-sm">Duration: {vn.duration}</p>
                        <p className="text-gray-500 text-xs mt-1">Recorded on {vn.date}</p>
                      </div>
                    </div>

                    <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                      Play Audio
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upload Section */}
          <div className="mt-14 flex justify-center">
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-lg hover:bg-green-700 transition">
              + Add New Note
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Notes;
