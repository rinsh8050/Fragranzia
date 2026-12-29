import { Navigate, Outlet } from "react-router-dom";
import AdminLayout from "../layout/AdminLayout";
import { useAuth } from "../../contexts/AuthContext";

const AdminProtectedRoute = () => {
  const { auth, loading } = useAuth();
  const token = localStorage.getItem("token");

  // Wait for AuthContext to load from localStorage
  if (loading) {
    return null;
  }

  if (!token || auth.role !== "Admin") {
    return <Navigate to="/login" replace />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
};

export default AdminProtectedRoute;