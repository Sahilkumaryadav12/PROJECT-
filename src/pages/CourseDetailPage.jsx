import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import useFetch from "../hooks/useFetch";
import { courseService } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/ui/Loader";
import Button from "../components/ui/Button";

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [enrolling, setEnrolling] = useState(false);

  const { data, loading, error, refetch } = useFetch(
    () => courseService.getById(id),
    [id]
  );

  const course = data?.course ?? data;

  const handleEnroll = async () => {
    if (!isAuthenticated) { navigate("/login"); return; }
    setEnrolling(true);
    try {
      await courseService.enroll(id);
      toast.success("Successfully enrolled! 🎉");
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || "Enrollment failed");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <Loader />;
  if (error || !course) return (
    <div className="max-w-7xl mx-auto px-6 py-20 text-center">
      <p className="text-5xl mb-4">😕</p>
      <h2 className="text-2xl font-black text-slate-800 mb-4">Course not found</h2>
      <Button onClick={() => navigate("/courses")}>← Back to courses</Button>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <button
            onClick={() => navigate("/courses")}
            className="text-slate-400 hover:text-white text-sm mb-5 flex items-center gap-1.5 transition-colors"
          >
            ← Back to courses
          </button>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <span className="inline-block bg-brand-500/20 text-brand-400 text-xs font-bold px-3 py-1 rounded-full mb-4">
                {course.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-black leading-tight mb-4">{course.title}</h1>
              <p className="text-slate-300 leading-relaxed mb-6 text-base">{course.description}</p>
              <div className="flex flex-wrap gap-5 text-sm text-slate-400">
                <span>⭐ <strong className="text-white">{course.rating?.toFixed(1) ?? "4.5"}</strong> ({course.totalRatings ?? 0} reviews)</span>
                <span>👨‍🏫 {course.instructor?.name ?? "Instructor"}</span>
                <span>⏱ {course.duration ?? "—"}</span>
                <span>📚 {course.lessons?.length ?? 0} lessons</span>
              </div>
            </div>

            {/* Purchase card */}
            <div className="bg-white text-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={course.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=280&fit=crop"}
                alt={course.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <p className="text-3xl font-black mb-5">${course.price}</p>
                {course.isEnrolled ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
                    <p className="text-emerald-700 font-bold">✅ You're enrolled!</p>
                    <button
                      onClick={() => navigate("/dashboard")}
                      className="text-emerald-600 text-xs mt-1.5 hover:underline font-semibold"
                    >
                      Go to Dashboard →
                    </button>
                  </div>
                ) : (
                  <Button fullWidth loading={enrolling} onClick={handleEnroll}>
                    Enroll Now
                  </Button>
                )}
                <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
                  {[
                    "Full lifetime access",
                    "Certificate of completion",
                    "Downloadable resources",
                    "30-day money-back guarantee",
                  ].map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="text-emerald-500 font-bold">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-black text-slate-800 mb-6">Course Curriculum</h2>
          <div className="space-y-3">
            {(course.lessons?.length ? course.lessons : [
              "Introduction & Setup",
              "Core Concepts",
              "Building Real Projects",
              "Advanced Patterns",
              "Testing & Deployment",
              "Next Steps",
            ]).map((lesson, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-brand-200 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-brand-50 text-brand-700 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-slate-700 font-semibold text-sm">
                    {typeof lesson === "string" ? lesson : lesson.title}
                  </span>
                </div>
                <span className="text-slate-400 text-xs">
                  {typeof lesson === "object" ? lesson.duration : "—"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
