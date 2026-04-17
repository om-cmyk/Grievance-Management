import { Navigate } from "react-router";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "admin" | "user";
}

export default function ProtectedRoute({ children, requiredRole = "user" }: ProtectedRouteProps) {
  const adminSession = localStorage.getItem("admin_session_id");
  const userSession = localStorage.getItem("session_id");

  if (requiredRole === "admin") {
    if (!adminSession) {
      return <Navigate to="/admin-login" replace />;
    }
  } else if (requiredRole === "user") {
    if (!userSession) {
      return <Navigate to="/login" replace />;
    }
  }

  return <>{children}</>;
}
