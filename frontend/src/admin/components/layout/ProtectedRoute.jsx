import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { adminLogin } from "../../utils/adminPaths";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-outline-subtle border-t-violet-accent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={adminLogin()} replace />;
  }

  return <Outlet />;
}
