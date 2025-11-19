import React, { useEffect, useState } from "react";
import axios from "axios";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";

const StudentsList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/students");
        setStudents(response.data);
      } catch (error) {
        console.error("Error fetching students:", error);
      }
      setLoading(false);
    };
    fetchStudents();
  }, []);

  return (
    <div className="flex">
      <TeacherSidebar />

      <div className="ml-64 w-full p-10">
        <h1 className="text-3xl font-bold text-gray-800">Students</h1>

        {loading ? (
          <p className="mt-10 text-gray-600">Loading students...</p>
        ) : (
          <table className="w-full mt-8 bg-white rounded-xl shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Course</th>
                <th className="p-3 text-left">Year</th>
                <th className="p-3 text-left">Phone</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} className="border-t">
                  <td className="p-3">{s.full_name}</td>
                  <td className="p-3">{s.course}</td>
                  <td className="p-3">{s.academic_year}</td>
                  <td className="p-3">{s.phone_number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default StudentsList;
