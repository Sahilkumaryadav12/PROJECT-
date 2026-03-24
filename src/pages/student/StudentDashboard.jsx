import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import useFetch from "../../hooks/useFetch";
import { courseService } from "../../services/api";
import StatCard from "../../components/ui/StatCard";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, loading } = useFetch(() => courseService.getEnrolled());
  const enrolled = data?.courses ?? data ?? [];

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-slate-500 text-sm mt-1">Continue your learning journey</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <StatCard icon="📚" label="Enrolled Courses" value={enrolled.length}  color="bg-blue-50" />
        <StatCard icon="✅" label="Completed"         value={enrolled.filter(c => c.progress >= 100).length} color="bg-emerald-50" />
        <StatCard icon="🏆" label="Certificates"      value={enrolled.filter(c => c.progress >= 100).length} color="bg-brand-50" />
      </div>

      {/* Enrolled courses */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-black text-slate-800">My Courses</h2>
        <Button size="sm" variant="ghost" onClick={() => navigate("/dashboard/courses")}>
          View all →
        </Button>
      </div>

      {loading && <Loader />}

      {!loading && enrolled.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">📚</p>
          <p className="font-bold text-slate-700 text-base">No courses yet</p>
          <p className="text-slate-400 text-sm mb-5">Browse our catalogue and start learning today</p>
          <Button onClick={() => navigate("/courses")}>Browse Courses</Button>
        </div>
      )}

      {!loading && enrolled.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {enrolled.slice(0, 6).map((c) => {
            const pct = c.progress ?? Math.floor(Math.random() * 70 + 10);
            return (
              <div
                key={c._id}
                onClick={() => navigate(`/courses/${c._id}`)}
                className="card overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <img
                  src={c.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=220&fit=crop"}
                  alt={c.title}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2">{c.title}</h3>
                  <p className="text-slate-400 text-xs mb-3">{c.instructor?.name}</p>
                  <div className="bg-slate-100 rounded-full h-1.5 mb-1.5">
                    <div className="bg-brand-500 h-1.5 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-slate-400 text-xs">{pct}% complete</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
