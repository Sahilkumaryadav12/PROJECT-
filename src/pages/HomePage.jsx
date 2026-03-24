import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import Button from "../components/ui/Button";
import { courseService } from "../services/api";

const CATEGORIES = [
  { name: "Web Dev",      icon: "🌐", count: 124, bg: "bg-blue-50",   text: "text-blue-700" },
  { name: "Data Science", icon: "📊", count: 89,  bg: "bg-purple-50", text: "text-purple-700" },
  { name: "Design",       icon: "🎨", count: 67,  bg: "bg-pink-50",   text: "text-pink-700" },
  { name: "Mobile",       icon: "📱", count: 45,  bg: "bg-emerald-50",text: "text-emerald-700" },
  { name: "Cloud",        icon: "☁️", count: 38,  bg: "bg-sky-50",    text: "text-sky-700" },
  { name: "Security",     icon: "🔒", count: 29,  bg: "bg-red-50",    text: "text-red-700" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    courseService.getAll({ limit: 4, sort: "-rating" })
      .then((res) => setFeatured(res.data?.courses ?? res.data ?? []))
      .catch(() => setFeatured([]));
  }, []);

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
              <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
              50,000+ learners trust SkillSphere
            </span>
            <h1 className="text-4xl md:text-6xl font-black leading-none mb-6">
              Master Skills That<br />
              <span className="text-brand-400">Move the World</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed max-w-lg">
              Learn from industry experts. Build real projects. Get hired. Join thousands of professionals leveling up their careers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => navigate("/courses")}>
                Explore Courses →
              </Button>
              <button
                onClick={() => navigate("/register")}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-8 py-4 rounded-2xl transition-all backdrop-blur text-base"
              >
                Start Teaching
              </button>
            </div>
            <div className="mt-12 flex gap-12">
              {[["500+","Courses"],["50K+","Students"],["4.8★","Rating"]].map(([v,l]) => (
                <div key={l}>
                  <p className="text-3xl font-black text-brand-400">{v}</p>
                  <p className="text-slate-400 text-sm mt-1">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES ──────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">Browse by Category</h2>
        <p className="text-slate-500 mb-8">Find the perfect course for your goals</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => navigate(`/courses?category=${cat.name}`)}
              className={`${cat.bg} rounded-2xl p-5 text-center hover:scale-105 transition-transform cursor-pointer border border-transparent hover:shadow-sm`}
            >
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className={`font-bold text-sm ${cat.text}`}>{cat.name}</p>
              <p className="text-xs text-slate-400 mt-1">{cat.count} courses</p>
            </button>
          ))}
        </div>
      </section>

      {/* ─── FEATURED COURSES ────────────────────────────────────────────────── */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-1">Featured Courses</h2>
              <p className="text-slate-500">Top-rated courses loved by students</p>
            </div>
            <button
              onClick={() => navigate("/courses")}
              className="text-brand-600 hover:text-brand-700 font-bold text-sm hidden sm:block"
            >
              View all →
            </button>
          </div>
          {featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((c) => <CourseCard key={c._id} course={c} />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Skeleton placeholders while loading */}
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card overflow-hidden animate-pulse">
                  <div className="h-44 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                    <div className="h-5 bg-slate-200 rounded w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-brand-500 to-orange-500 rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Ready to Level Up?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
            Join thousands of learners who've transformed their careers with SkillSphere.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="bg-white text-brand-600 font-black px-10 py-4 rounded-2xl hover:shadow-2xl transition-all text-base hover:scale-105"
          >
            Start Learning Free
          </button>
        </div>
      </section>
    </div>
  );
}
