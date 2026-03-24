import { useState } from "react";
import toast from "react-hot-toast";
import useFetch from "../../hooks/useFetch";
import { courseService } from "../../services/api";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export default function AdminCourses() {
  const { data, loading, refetch } = useFetch(() => courseService.getAll());
  const courses = data?.courses ?? data ?? [];
  const [removing, setRemoving] = useState(null);
  const [search, setSearch] = useState("");

  const handleRemove = async (id) => {
    if (!window.confirm("Remove this course permanently?")) return;
    setRemoving(id);
    try {
      await courseService.delete(id);
      toast.success("Course removed");
      refetch();
    } catch {
      toast.error("Failed to remove");
    } finally {
      setRemoving(null);
    }
  };

  const filtered = courses.filter(
    (c) =>
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">Manage Courses</h1>
        <p className="text-slate-500 text-sm mt-1">{courses.length} total courses</p>
      </div>

      <div className="mb-6 relative max-w-sm">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses…" className="input-base pl-11" />
      </div>

      {loading && <Loader />}

      {!loading && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {["Course", "Category", "Instructor", "Price", "Students", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={c.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=60&h=60&fit=crop"} className="w-10 h-10 rounded-xl object-cover flex-shrink-0" alt={c.title} />
                        <span className="font-semibold text-slate-800 text-sm line-clamp-1 max-w-xs">{c.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-500 text-sm whitespace-nowrap">{c.category}</td>
                    <td className="px-5 py-4 text-slate-500 text-sm whitespace-nowrap">{c.instructor?.name ?? "—"}</td>
                    <td className="px-5 py-4 font-bold text-slate-800 whitespace-nowrap">${c.price}</td>
                    <td className="px-5 py-4 text-slate-500 text-sm whitespace-nowrap">{(c.enrolledStudents ?? 0).toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <Button
                        size="xs"
                        variant="danger"
                        loading={removing === c._id}
                        onClick={() => handleRemove(c._id)}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="py-12 text-center text-slate-400 text-sm">No courses found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
