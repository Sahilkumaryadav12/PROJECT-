import { useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { userService, courseService } from "../../services/api";
import StatCard from "../../components/ui/StatCard";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { data: userData,   loading: uLoading } = useFetch(() => userService.getAll());
  const { data: courseData, loading: cLoading } = useFetch(() => courseService.getAll({ limit: 5 }));

  const users   = userData?.users   ?? userData   ?? [];
  const courses = courseData?.courses ?? courseData ?? [];

  const totalStudents    = users.filter(u => u.role === "student").length;
  const totalInstructors = users.filter(u => u.role === "instructor").length;
  const totalCourses     = courseData?.total ?? courses.length;
  const totalRevenue     = courses.reduce((s, c) => s + (c.price * (c.enrolledStudents ?? 0)), 0);

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Platform overview and management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard icon="👥" label="Total Users"      value={users.length}                            color="bg-blue-50"    />
        <StatCard icon="📚" label="Total Courses"    value={totalCourses}                             color="bg-brand-50"   />
        <StatCard icon="💰" label="Est. Revenue"     value={`$${(totalRevenue/1000).toFixed(1)}K`}   color="bg-emerald-50" />
        <StatCard icon="🎓" label="Students"         value={totalStudents}                            color="bg-purple-50"  />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent users */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-black text-slate-800">Recent Users</h2>
            <Button size="xs" variant="ghost" onClick={() => navigate("/admin/users")}>View all →</Button>
          </div>
          {uLoading ? <Loader /> : (
            <div className="divide-y divide-slate-100">
              {users.slice(0, 5).map((u) => (
                <div key={u._id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                    {u.name?.[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{u.name}</p>
                    <p className="text-xs text-slate-400 truncate">{u.email}</p>
                  </div>
                  <span className={`badge capitalize ${u.role === "admin" ? "bg-red-100 text-red-600" : u.role === "instructor" ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"}`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top courses */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-black text-slate-800">Top Courses</h2>
            <Button size="xs" variant="ghost" onClick={() => navigate("/admin/courses")}>View all →</Button>
          </div>
          {cLoading ? <Loader /> : (
            <div className="divide-y divide-slate-100">
              {courses.slice(0, 5).map((c) => (
                <div key={c._id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <img src={c.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=60&h=60&fit=crop"} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" alt={c.title} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 text-sm truncate">{c.title}</p>
                    <p className="text-xs text-slate-400">{(c.enrolledStudents ?? 0).toLocaleString()} students</p>
                  </div>
                  <span className="font-black text-slate-800">${c.price}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
