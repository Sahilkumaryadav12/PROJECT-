import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { courseService } from "../../services/api";
import StatCard from "../../components/ui/StatCard";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

export default function InstructorDashboard() {
  const { user } = useAuth();
  const navigate  = useNavigate();
  const { data, loading } = useFetch(() => courseService.getMyCourses());
  const courses = data?.courses ?? data ?? [];

  const totalStudents = courses.reduce((sum, c) => sum + (c.enrolledStudents ?? 0), 0);
  const avgRating     = courses.length
    ? (courses.reduce((s, c) => s + (c.rating ?? 0), 0) / courses.length).toFixed(1)
    : "—";

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800">Instructor Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your courses and content</p>
        </div>
        <Button onClick={() => navigate("/instructor/add-course")}>+ Add Course</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard icon="📚" label="Total Courses"  value={courses.length}                       color="bg-brand-50"   />
        <StatCard icon="👥" label="Total Students" value={totalStudents.toLocaleString()}        color="bg-blue-50"    />
        <StatCard icon="⭐" label="Avg Rating"     value={avgRating}                             color="bg-purple-50"  />
      </div>

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-black text-slate-800">Recent Courses</h2>
        <Button size="sm" variant="ghost" onClick={() => navigate("/instructor/my-courses")}>
          View all →
        </Button>
      </div>

      {loading && <Loader />}

      {!loading && courses.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">🎓</p>
          <p className="font-bold text-slate-700 mb-4">No courses yet</p>
          <Button onClick={() => navigate("/instructor/add-course")}>Create First Course</Button>
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["Course", "Students", "Rating", "Price", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.slice(0, 5).map((c) => (
                <tr key={c._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src={c.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&h=80&fit=crop"} className="w-10 h-10 rounded-xl object-cover" alt={c.title} />
                      <span className="font-semibold text-slate-800 text-sm line-clamp-1 max-w-xs">{c.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-500 text-sm">{(c.enrolledStudents ?? 0).toLocaleString()}</td>
                  <td className="px-5 py-4 text-slate-500 text-sm">★ {c.rating?.toFixed(1) ?? "—"}</td>
                  <td className="px-5 py-4 font-bold text-slate-800">${c.price}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2">
                      <Button size="xs" variant="secondary" onClick={() => navigate(`/instructor/edit/${c._id}`)}>Edit</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
