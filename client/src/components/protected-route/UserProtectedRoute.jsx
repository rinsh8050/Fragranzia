import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const UserProtectedRoute = () => {
  const { auth } = useAuth();
  const token = localStorage.getItem("token");

  if (!token || !auth.role) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default UserProtectedRoute;