import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { courseService } from "../../services/api";
import Input, { Select, Textarea } from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";

const CATEGORIES = ["Web Dev", "Data Science", "Design", "Mobile", "Security", "Cloud", "Business", "Marketing"];

export default function EditCoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading,  setLoading]  = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    title: "", description: "", category: "Web Dev",
    price: "", duration: "", thumbnail: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    courseService.getById(id)
      .then((res) => {
        const c = res.data?.course ?? res.data;
        setForm({
          title:       c.title       ?? "",
          description: c.description ?? "",
          category:    c.category    ?? "Web Dev",
          price:       String(c.price ?? ""),
          duration:    c.duration    ?? "",
          thumbnail:   c.thumbnail   ?? "",
        });
      })
      .catch(() => toast.error("Could not load course"))
      .finally(() => setFetching(false));
  }, [id]);

  const set = (f, v) => { setForm({ ...form, [f]: v }); setErrors({ ...errors, [f]: "" }); };

  const validate = () => {
    const e = {};
    if (!form.title.trim())       e.title       = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.price || isNaN(form.price)) e.price = "Enter a valid price";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await courseService.update(id, { ...form, price: Number(form.price) });
      toast.success("Course updated! ✅");
      navigate("/instructor/my-courses");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <Loader />;

  return (
    <div className="p-6 md:p-8 max-w-3xl">
      <div className="mb-8">
        <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-slate-600 text-sm mb-3 flex items-center gap-1">← Back</button>
        <h1 className="text-2xl font-black text-slate-800">Edit Course</h1>
        <p className="text-slate-500 text-sm mt-1">Update your course details</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-6">
        <Input label="Course Title" value={form.title} onChange={(e) => set("title", e.target.value)} error={errors.title} />

        <div className="grid grid-cols-2 gap-5">
          <Select label="Category" value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </Select>
          <Input label="Price ($)" type="number" min="0" value={form.price} onChange={(e) => set("price", e.target.value)} error={errors.price} />
        </div>

        <Input label="Duration" value={form.duration} onChange={(e) => set("duration", e.target.value)} placeholder="e.g. 42h" />
        <Input label="Thumbnail URL" value={form.thumbnail} onChange={(e) => set("thumbnail", e.target.value)} />

        {form.thumbnail && (
          <div className="rounded-xl overflow-hidden h-40">
            <img src={form.thumbnail} alt="Preview" className="w-full h-full object-cover" />
          </div>
        )}

        <Textarea label="Description" value={form.description} onChange={(e) => set("description", e.target.value)} rows={5} error={errors.description} />

        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={loading}>Save Changes</Button>
          <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
