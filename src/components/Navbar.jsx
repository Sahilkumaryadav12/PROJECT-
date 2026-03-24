import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-600 transition-colors">
        <span className="text-white font-black text-sm">S</span>
      </div>
      <span className="font-black text-xl text-slate-800 tracking-tight">
        Skill<span className="text-brand-500">Sphere</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const dashPath =
    user?.role === "admin"      ? "/admin" :
    user?.role === "instructor" ? "/instructor" :
                                  "/dashboard";

  const handleLogout = () => {
    logout();
    navigate("/");
    setDropOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors ${isActive ? "text-brand-600" : "text-slate-600 hover:text-brand-600"}`;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/courses" className={navLinkClass}>Courses</NavLink>
            {isAuthenticated && (
              <NavLink to={dashPath} className={navLinkClass}>Dashboard</NavLink>
            )}
          </div>

          {/* Desktop auth */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm px-5 py-2.5 rounded-xl">
                  Get Started
                </Link>
              </>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setDropOpen(!dropOpen)}
                  className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 transition-colors"
                >
                  <div className="w-7 h-7 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-xs">
                    {user?.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{user?.name?.split(" ")[0]}</span>
                  <svg className={`w-3.5 h-3.5 text-slate-400 transition-transform ${dropOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {dropOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="font-bold text-slate-800 text-sm">{user?.name}</p>
                      <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
                    </div>
                    {[
                      { label: "📊 Dashboard", to: dashPath },
                      { label: "👤 Profile",   to: "/profile" },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setDropOpen(false)}
                        className="flex items-center px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors"
                    >
                      🚪 Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-slate-600 rounded transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-slate-600 rounded transition-all ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-slate-600 rounded transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-slate-100 space-y-1">
            <Link to="/courses"   onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">Courses</Link>
            {isAuthenticated && (
              <>
                <Link to={dashPath} onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">Dashboard</Link>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">Profile</Link>
                <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="block w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50">Logout</button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link to="/login"    onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">Login</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-semibold bg-brand-500 text-white text-center">Get Started</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
