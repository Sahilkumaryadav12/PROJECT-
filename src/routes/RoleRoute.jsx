import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Restricts access by role.
 * allowedRoles: array of roles that can access child routes.
 */
export default function RoleRoute({ allowedRoles }) {
  const { user } = useAuth();

  if (!user) return null;

  if (!allowedRoles.includes(user.role)) {
    // Redirect each role to its own home
    const fallback =
      user.role === "admin"      ? "/admin" :
      user.role === "instructor" ? "/instructor" :
                                   "/dashboard";
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
}
