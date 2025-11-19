import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// PUBLIC PAGES
import Home from "./pages/Home";
import About from "./pages/About";
import Solutions from "./pages/Solutions";
import Contact from "./pages/Contact";

// AUTH
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProfileSetup from "./pages/auth/ProfileSetup";

// STUDENT
import StudentDashboard from "./pages/student/StudentDashboard";
import MyCourses from "./pages/student/MyCourses";
import Assignments from "./pages/student/Assignments";
import Notes from "./pages/student/Notes";
import Profile from "./pages/student/Profile";

// TEACHER
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import ManageCourses from "./pages/teacher/ManageCourses";
import UploadCourse from "./pages/teacher/UploadCourse";
import StudentsList from "./pages/teacher/StudentsList";
import Assignment from "./pages/teacher/Assignment";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="pt-20 min-h-screen">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/complete-profile" element={<ProfileSetup />} />

          {/* STUDENT ROUTES */}
          <Route element={<ProtectedRoute role="student" />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/my-courses" element={<MyCourses />} />
            <Route path="/student/assignments" element={<Assignments />} />
            <Route path="/student/notes" element={<Notes />} />
            <Route path="/student/profile" element={<Profile />} />
          </Route>

          {/* TEACHER ROUTES */}
          <Route element={<ProtectedRoute role="staff" />}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/manage-courses" element={<ManageCourses />} />
            <Route path="/teacher/upload" element={<UploadCourse />} />
            <Route path="/teacher/students" element={<StudentsList />} />
            <Route path="/teacher/assignment" element={<Assignment />} />
          </Route>
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
