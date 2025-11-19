import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ role }) => {
  const savedRole = localStorage.getItem("user_role");
  const isCompleted = localStorage.getItem("profile_completed") === "true";

  console.log("🔐 ProtectedRoute Check:");
  console.log("Role in localStorage →", savedRole);
  console.log("Profile Completed →", isCompleted);
  console.log("Required Role →", role);

  if (!savedRole) return <Navigate to="/login" />;
  if (!isCompleted) return <Navigate to="/complete-profile" />;

  if (role && savedRole !== role) {
    console.log("❌ ROLE MISMATCH. Redirecting to Home");
    return <Navigate to="/" />;
  }

  console.log("✅ ACCESS GRANTED");
  return <Outlet />;
};

export default ProtectedRoute;
