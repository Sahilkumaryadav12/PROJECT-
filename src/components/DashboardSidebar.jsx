import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = {
  student: [
    { to: "/dashboard",         icon: "📊", label: "Overview" },
    { to: "/dashboard/courses", icon: "📚", label: "My Courses" },
    { to: "/profile",           icon: "👤", label: "Profile" },
  ],
  instructor: [
    { to: "/instructor",              icon: "📊", label: "Overview" },
    { to: "/instructor/my-courses",   icon: "📚", label: "My Courses" },
    { to: "/instructor/add-course",   icon: "➕", label: "Add Course" },
    { to: "/profile",                 icon: "👤", label: "Profile" },
  ],
  admin: [
    { to: "/admin",          icon: "📊", label: "Overview" },
    { to: "/admin/users",    icon: "👥", label: "All Users" },
    { to: "/admin/courses",  icon: "📚", label: "Manage Courses" },
    { to: "/profile",        icon: "👤", label: "Profile" },
  ],
  any: [
    { to: "/profile", icon: "👤", label: "Profile" },
  ],
};

export default function DashboardSidebar({ role }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = NAV_LINKS[role] ?? NAV_LINKS.student;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-100">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-sm">
            <span className="text-white font-black text-sm">S</span>
          </div>
          <span className="font-black text-lg text-slate-800">
            Skill<span className="text-brand-500">Sphere</span>
          </span>
        </NavLink>
      </div>

      {/* User badge */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center gap-3 px-3 py-3 bg-slate-50 rounded-2xl">
          <div className="w-9 h-9 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-slate-800 text-sm truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to.split("/").length <= 2}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : "sidebar-link-inactive"}`
            }
          >
            <span className="text-base">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="sidebar-link sidebar-link-inactive w-full text-red-500 hover:bg-red-50 hover:text-red-600"
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
