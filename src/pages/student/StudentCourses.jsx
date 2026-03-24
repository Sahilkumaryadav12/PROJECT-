import { useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { courseService } from "../../services/api";
import CourseCard from "../../components/CourseCard";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export default function StudentCourses() {
  const navigate = useNavigate();
  const { data, loading } = useFetch(() => courseService.getEnrolled());
  const courses = data?.courses ?? data ?? [];

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">My Courses</h1>
        <p className="text-slate-500 text-sm mt-1">{courses.length} courses enrolled</p>
      </div>

      {loading && <Loader />}

      {!loading && courses.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">📚</p>
          <p className="font-bold text-slate-700 mb-4">You haven't enrolled in any course yet</p>
          <Button onClick={() => navigate("/courses")}>Browse Courses</Button>
        </div>
      )}

      {!loading && courses.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((c) => <CourseCard key={c._id} course={{ ...c, isEnrolled: true }} />)}
        </div>
      )}
    </div>
  );
}
