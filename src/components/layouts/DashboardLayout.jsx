import { Outlet } from "react-router-dom";
import DashboardSidebar from "../DashboardSidebar";
import { useAuth } from "../../context/AuthContext";

export default function DashboardLayout({ role }) {
  const { user } = useAuth();
  // If role="any", derive from user's actual role
  const sidebarRole = role === "any" ? (user?.role ?? "student") : role;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar – hidden on mobile */}
      <div className="hidden md:block">
        <DashboardSidebar role={sidebarRole} />
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
