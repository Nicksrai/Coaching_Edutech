import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ProfileSetup() {
  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const userId = localStorage.getItem("user_id");
  const profileCompleted = localStorage.getItem("profile_completed") === "true";
  const userRole = localStorage.getItem("user_role");

  // 🚫 Auto redirect if profile already completed
  useEffect(() => {
    if (profileCompleted) {
      navigate(
        userRole === "student"
          ? "/student/dashboard"
          : "/teacher/dashboard"
      );
    }
  }, [profileCompleted, userRole, navigate]);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setFormData({});
    setError("");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!role) return setError("⚠️ Please select your role first.");
    if (!userId) return setError("⚠️ Login expired. Please login again.");

    if (role === "student" && !/^\d{10}$/.test(formData.phone_number || "")) {
      return setError("⚠️ Enter a valid 10-digit phone number.");
    }

    try {
      setLoading(true);

      await axios.post("http://127.0.0.1:8000/complete-profile", {
        user_id: parseInt(userId),
        role,
        ...formData,
      });

      // Save profile status
      localStorage.setItem("profile_completed", "true");
      localStorage.setItem("user_role", role);

      showToast("🎉 Profile completed successfully!");
      setLoading(false);

      navigate(
        role === "student"
          ? "/student/dashboard"
          : "/teacher/dashboard"
      );
    } catch (err) {
      console.error("Profile error:", err);
      setError("❌ Could not save profile. Try again.");
      setLoading(false);
    }
  };

  const showToast = (msg) => {
    const toast = document.createElement("div");
    toast.textContent = msg;
    toast.className =
      "fixed bottom-6 right-6 bg-green-600 text-white px-5 py-2 rounded-lg shadow-lg animate-bounce";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 pt-28 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl"
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-blue-700 mb-4">
          Complete Your Profile
        </h2>
        <p className="text-gray-600 text-center mb-8 text-sm sm:text-base">
          Select your role and fill in the required details.
        </p>

        {/* Role Selection */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {["student", "staff"].map((r) => (
            <motion.button
              key={r}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleRoleSelect(r)}
              className={`px-6 py-2 rounded-lg font-semibold border transition-all ${
                role === r
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-blue-600 border-blue-600"
              }`}
            >
              I’m a {r.charAt(0).toUpperCase() + r.slice(1)}
            </motion.button>
          ))}
        </div>

        {error && (
          <p className="text-red-600 text-center mb-4 font-medium">{error}</p>
        )}

        {/* ROLE BASED FORM */}
        {role && (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {role === "student" ? (
              <>
                {/* STUDENT FORM */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="academic_year"
                    placeholder="Academic Year (e.g., 2025)"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="course"
                    placeholder="Course (e.g., MCA)"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="phone_number"
                    placeholder="Phone Number"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
              </>
            ) : (
              <>
                {/* STAFF FORM */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="designation"
                    placeholder="Designation (e.g., Lecturer)"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />

                  <input
                    type="text"
                    name="experience"
                    placeholder="Experience (in years)"
                    onChange={handleChange}
                    required
                    className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  />
                </div>
              </>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold transition ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Saving..." : "Save Profile"}
            </motion.button>
          </motion.form>
        )}
      </motion.div>
    </section>
  );
}
