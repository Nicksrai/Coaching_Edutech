import React, { useState } from "react";
import { FiPlus, FiEdit, FiTrash2 } from "react-icons/fi";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";

const Assignments = () => {
  const [showModal, setShowModal] = useState(false);
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: "JavaScript Basics",
      course: "JavaScript Deep Dive",
      dueDate: "2025-02-20",
      status: "Published",
    },
    {
      id: 2,
      title: "React Props & State",
      course: "React Masterclass",
      dueDate: "2025-02-25",
      status: "Pending",
    },
  ]);

  // FORM STATE
  const [form, setForm] = useState({
    title: "",
    course: "",
    dueDate: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newAssignment = {
      id: assignments.length + 1,
      ...form,
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);
    setForm({ title: "", course: "", dueDate: "" });
    setShowModal(false);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <TeacherSidebar />

      <div className="ml-64 w-full p-10">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Assignments</h1>

          {/* Add Assignment Button */}
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
          >
            <FiPlus /> Add Assignment
          </button>
        </div>

        {/* Assignment Table */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left text-gray-600">
                <th className="py-3">Title</th>
                <th className="py-3">Course</th>
                <th className="py-3">Due Date</th>
                <th className="py-3">Status</th>
                <th className="py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {assignments.map((a) => (
                <tr key={a.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium">{a.title}</td>
                  <td className="py-3">{a.course}</td>
                  <td className="py-3">{a.dueDate}</td>
                  <td className="py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        a.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>

                  <td className="py-3 flex gap-4">
                    <button className="text-blue-600 hover:text-blue-800 transition">
                      <FiEdit size={18} />
                    </button>
                    <button className="text-red-600 hover:text-red-800 transition">
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {assignments.length === 0 && (
            <p className="text-center text-gray-500 py-6">No assignments yet.</p>
          )}
        </div>

        {/* ADD ASSIGNMENT MODAL */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-xl">

              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Create Assignment
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="font-medium text-gray-700">Title</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter assignment title"
                  />
                </div>

                <div>
                  <label className="font-medium text-gray-700">Course</label>
                  <input
                    type="text"
                    required
                    value={form.course}
                    onChange={(e) =>
                      setForm({ ...form, course: e.target.value })
                    }
                    className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Enter course name"
                  />
                </div>

                <div>
                  <label className="font-medium text-gray-700">Due Date</label>
                  <input
                    type="date"
                    required
                    value={form.dueDate}
                    onChange={(e) =>
                      setForm({ ...form, dueDate: e.target.value })
                    }
                    className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-lg border"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                  >
                    Save
                  </button>
                </div>
              </form>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Assignments;
