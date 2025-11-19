import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:8000/login", form, {
        headers: { "Content-Type": "application/json" },
      });

      const data = response.data;
      console.log("✅ Login Response:", data);

      // ✅ Save user data to localStorage
      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("user_name", data.name || "");
      localStorage.setItem("user_email", data.email || "");
      localStorage.setItem("user_role", data.role || "");
      localStorage.setItem("profile_completed", data.profile_completed ? "true" : "false");

      // ✅ Notify Navbar and other components of login change
      window.dispatchEvent(new Event("userStateChange"));

      setLoading(false);
      alert("🎉 Login successful!");

      // ✅ Redirect user based on role and profile completion
      if (!data.profile_completed) {
        navigate("/complete-profile");
      } else if (data.role === "student") {
        navigate("/student/dashboard");
      } else if (data.role === "staff") {
        navigate("/teacher/dashboard");
      } else {
        navigate("/"); // fallback if role missing
      }
    } catch (err) {
      console.error("❌ Login error:", err);
      setLoading(false);
      setError(err.response?.data?.detail || "Invalid email or password");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center"
      >
        {/* Header / Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-extrabold text-gray-800 mb-2"
        >
          Welcome Back to <span className="text-blue-600">SuccessNation</span>
        </motion.h1>
        <p className="text-gray-500 mb-6 text-sm sm:text-base">
          Sign in to continue your learning journey 🚀
        </p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="space-y-5 text-left"
        >
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
            />
          </div>

          {/* Error Message */}
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm mt-1"
            >
              {error}
            </motion.p>
          )}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={loading}
            className={`w-full ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            } text-white font-semibold py-2 rounded-lg shadow-md transition-all text-sm sm:text-base`}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>
        </motion.form>

        {/* Footer Links */}
        <div className="mt-6 text-sm text-gray-600 space-y-2">
          <p>
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 hover:underline font-semibold"
            >
              Sign Up
            </Link>
          </p>
          <p>
            <Link
              to="/forgot-password"
              className="text-indigo-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
