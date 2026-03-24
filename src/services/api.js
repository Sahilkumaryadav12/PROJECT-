import axios from "axios";

// ─── Axios instance ────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
  withCredentials: false,
});

// ─── Request interceptor – attach JWT token ────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("ss_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor – handle 401 globally ───────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("ss_token");
      localStorage.removeItem("ss_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;

// ─── Auth service ──────────────────────────────────────────────────────────────
export const authService = {
  login:    (data)    => api.post("/auth/login", data),
  register: (data)    => api.post("/auth/register", data),
  getMe:    ()        => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/profile", data),
  changePassword:(data) => api.put("/auth/change-password", data),
};

// ─── Course service ────────────────────────────────────────────────────────────
export const courseService = {
  getAll:    (params) => api.get("/courses", { params }),
  getById:   (id)     => api.get(`/courses/${id}`),
  create:    (data)   => api.post("/courses", data),
  update:    (id, data) => api.put(`/courses/${id}`, data),
  delete:    (id)     => api.delete(`/courses/${id}`),
  getMyCourses: ()    => api.get("/courses/instructor/my-courses"),
  enroll:    (id)     => api.post(`/courses/${id}/enroll`),
  getEnrolled: ()     => api.get("/courses/enrolled"),
};

// ─── User service (admin) ──────────────────────────────────────────────────────
export const userService = {
  getAll:   ()       => api.get("/users"),
  getById:  (id)     => api.get(`/users/${id}`),
  update:   (id, d)  => api.put(`/users/${id}`, d),
  delete:   (id)     => api.delete(`/users/${id}`),
  suspend:  (id)     => api.put(`/users/${id}/suspend`),
};
