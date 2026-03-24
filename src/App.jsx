import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "./components/layouts/PublicLayout";
import DashboardLayout from "./components/layouts/DashboardLayout";

// Route guards
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";

// Public pages
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

// Auth pages
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

// Student pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentCourses from "./pages/student/StudentCourses";

// Instructor pages
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import AddCoursePage from "./pages/instructor/AddCoursePage";
import EditCoursePage from "./pages/instructor/EditCoursePage";
import MyCourses from "./pages/instructor/MyCourses";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCourses from "./pages/admin/AdminCourses";

// Shared
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  return (
    <Routes>
      {/* ── Public layout (Navbar + Footer) ── */}
      <Route element={<PublicLayout />}>
        <Route path="/"        element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
      </Route>

      {/* ── Auth (no layout) ── */}
      <Route path="/login"    element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ── Student dashboard ── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute allowedRoles={["student"]} />}>
          <Route element={<DashboardLayout role="student" />}>
            <Route path="/dashboard"         element={<StudentDashboard />} />
            <Route path="/dashboard/courses" element={<StudentCourses />} />
          </Route>
        </Route>

        {/* ── Instructor dashboard ── */}
        <Route element={<RoleRoute allowedRoles={["instructor"]} />}>
          <Route element={<DashboardLayout role="instructor" />}>
            <Route path="/instructor"            element={<InstructorDashboard />} />
            <Route path="/instructor/my-courses"  element={<MyCourses />} />
            <Route path="/instructor/add-course"  element={<AddCoursePage />} />
            <Route path="/instructor/edit/:id"    element={<EditCoursePage />} />
          </Route>
        </Route>

        {/* ── Admin dashboard ── */}
        <Route element={<RoleRoute allowedRoles={["admin"]} />}>
          <Route element={<DashboardLayout role="admin" />}>
            <Route path="/admin"         element={<AdminDashboard />} />
            <Route path="/admin/users"   element={<AdminUsers />} />
            <Route path="/admin/courses" element={<AdminCourses />} />
          </Route>
        </Route>

        {/* ── Profile (all roles) ── */}
        <Route element={<DashboardLayout role="any" />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* ── 404 ── */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
