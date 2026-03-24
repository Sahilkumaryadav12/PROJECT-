import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import useFetch from "../../hooks/useFetch";
import { courseService } from "../../services/api";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

export default function MyCourses() {
  const navigate = useNavigate();
  const { data, loading, refetch } = useFetch(() => courseService.getMyCourses());
  const courses = data?.courses ?? data ?? [];
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    setDeleting(id);
    try {
      await courseService.delete(id);
      toast.success("Course deleted");
      refetch();
    } catch {
      toast.error("Failed to delete course");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-800">My Courses</h1>
          <p className="text-slate-500 text-sm mt-1">{courses.length} courses created</p>
        </div>
        <Button onClick={() => navigate("/instructor/add-course")}>+ Add Course</Button>
      </div>

      {loading && <Loader />}

      {!loading && courses.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">📚</p>
          <p className="font-bold text-slate-700 mb-4">You haven't created any courses yet</p>
          <Button onClick={() => navigate("/instructor/add-course")}>Create First Course</Button>
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="space-y-3">
          {courses.map((c) => (
            <div key={c._id} className="card p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
              <img
                src={c.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&h=80&fit=crop"}
                alt={c.title}
                className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 truncate">{c.title}</h3>
                <p className="text-slate-400 text-sm mt-0.5">
                  {c.category} · {(c.enrolledStudents ?? 0)} students · ★ {c.rating?.toFixed(1) ?? "—"}
                </p>
              </div>
              <span className="font-black text-slate-800 text-lg flex-shrink-0">${c.price}</span>
              <div className="flex gap-2 flex-shrink-0">
                <Button size="sm" variant="secondary" onClick={() => navigate(`/instructor/edit/${c._id}`)}>
                  ✏️ Edit
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  loading={deleting === c._id}
                  onClick={() => handleDelete(c._id)}
                >
                  🗑 Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
