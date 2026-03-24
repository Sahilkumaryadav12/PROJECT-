import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import Loader from "../components/ui/Loader";
import { courseService } from "../services/api";

const CATEGORIES = ["All", "Web Dev", "Data Science", "Design", "Mobile", "Security", "Cloud"];

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const search   = searchParams.get("search")   || "";
  const category = searchParams.get("category") || "All";
  const sort     = searchParams.get("sort")     || "rating";

  const setParam = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val === "" || val === "All") next.delete(key);
    else next.set(key, val);
    setSearchParams(next);
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = { sort: sort === "price-asc" ? "price" : sort === "price-desc" ? "-price" : "-rating" };
    if (search)           params.search   = search;
    if (category !== "All") params.category = category;

    courseService.getAll(params)
      .then((res) => setCourses(res.data?.courses ?? res.data ?? []))
      .catch(() => setError("Failed to load courses. Please try again."))
      .finally(() => setLoading(false));
  }, [search, category, sort]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-800 mb-1">All Courses</h1>
        <p className="text-slate-500">{courses.length} courses available</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">🔍</span>
          <input
            value={search}
            onChange={(e) => setParam("search", e.target.value)}
            placeholder="Search courses or instructors…"
            className="input-base pl-11"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setParam("sort", e.target.value)}
          className="input-base md:w-52"
        >
          <option value="rating">Top Rated</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setParam("category", cat)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              category === cat
                ? "bg-brand-500 text-white shadow-md"
                : "bg-white border border-slate-200 text-slate-600 hover:border-brand-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading && <Loader />}

      {!loading && error && (
        <div className="text-center py-16 text-red-500 font-semibold">{error}</div>
      )}

      {!loading && !error && courses.length === 0 && (
        <div className="text-center py-20 text-slate-400">
          <p className="text-5xl mb-4">😕</p>
          <p className="font-bold text-slate-600 text-lg">No courses found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}

      {!loading && !error && courses.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c) => <CourseCard key={c._id} course={c} />)}
        </div>
      )}
    </div>
  );
}
