import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authService } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem("ss_token"));
  const [loading, setLoading] = useState(true); // checking session on mount

  // ── Restore session on mount ────────────────────────────────────────────────
  useEffect(() => {
    const restore = async () => {
      const saved = localStorage.getItem("ss_token");
      if (!saved) { setLoading(false); return; }
      try {
        const { data } = await authService.getMe();
        setUser(data.user ?? data);
      } catch {
        localStorage.removeItem("ss_token");
        localStorage.removeItem("ss_user");
        setToken(null);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  // ── Login ───────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const { data } = await authService.login({ email, password });
    const { token: tk, user: u } = data;
    localStorage.setItem("ss_token", tk);
    setToken(tk);
    setUser(u);
    return u;
  }, []);

  // ── Register ────────────────────────────────────────────────────────────────
  const register = useCallback(async (payload) => {
    const { data } = await authService.register(payload);
    const { token: tk, user: u } = data;
    localStorage.setItem("ss_token", tk);
    setToken(tk);
    setUser(u);
    return u;
  }, []);

  // ── Logout ──────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    localStorage.removeItem("ss_token");
    localStorage.removeItem("ss_user");
    setToken(null);
    setUser(null);
  }, []);

  // ── Update profile locally after API call ───────────────────────────────────
  const updateUser = useCallback((data) => {
    setUser((prev) => ({ ...prev, ...data }));
  }, []);

  const value = {
    user,
    token,
    loading,
    isAuthenticated: !!token && !!user,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
