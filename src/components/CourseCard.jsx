import { useNavigate } from "react-router-dom";

export default function CourseCard({ course }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/courses/${course._id}`)}
      className="group card overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.thumbnail || `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=280&fit=crop`}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-slate-700 text-xs font-bold px-2.5 py-1 rounded-full">
          {course.category}
        </span>
        {course.isEnrolled && (
          <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            ✓ Enrolled
          </span>
        )}
      </div>

      {/* Body */}
      <div className="p-5">
        <h3 className="font-bold text-slate-800 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-brand-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-slate-400 text-xs mb-3">
          {course.instructor?.name || course.instructorName || "Instructor"}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-amber-400 text-sm">★</span>
          <span className="font-bold text-slate-700 text-sm">{course.rating?.toFixed(1) ?? "4.5"}</span>
          <span className="text-slate-400 text-xs">({course.totalRatings ?? 0})</span>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-slate-800">${course.price}</span>
          <span className="text-slate-400 text-xs">
            {course.duration ?? "–"} · {course.lessons?.length ?? 0} lessons
          </span>
        </div>
      </div>
    </div>
  );
}
