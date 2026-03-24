import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())                    e.name     = "Full name is required";
    if (!form.email)                          e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email  = "Enter a valid email";
    if (!form.password)                       e.password = "Password is required";
    else if (form.password.length < 6)        e.password = "Minimum 6 characters";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const user = await register(form);
      toast.success("Account created! Welcome to SkillSphere 🎉");
      navigate(user.role === "instructor" ? "/instructor" : "/dashboard", { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const set = (field, val) => {
    setForm({ ...form, [field]: val });
    setErrors({ ...errors, [field]: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-orange-50 to-amber-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-black">S</span>
            </div>
            <span className="font-black text-2xl text-slate-800">
              Skill<span className="text-brand-500">Sphere</span>
            </span>
          </Link>
          <h1 className="text-2xl font-black text-slate-800">Create your account</h1>
          <p className="text-slate-500 text-sm mt-1">Join 50,000+ learners today</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-brand-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input label="Full Name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="John Smith" error={errors.name} />
            <Input label="Email address" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" error={errors.email} />
            <Input label="Password" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Min. 6 characters" error={errors.password} />

            {/* Role selector */}
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-3">I want to join as</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "student",    label: "🎓 Student",    desc: "I want to learn" },
                  { value: "instructor", label: "👨‍🏫 Instructor", desc: "I want to teach" },
                ].map((r) => (
                  <button
                    type="button"
                    key={r.value}
                    onClick={() => set("role", r.value)}
                    className={`p-4 rounded-2xl border-2 transition-all text-left ${
                      form.role === r.value
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <p className={`font-bold text-sm ${form.role === r.value ? "text-brand-700" : "text-slate-700"}`}>
                      {r.label}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{r.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <Button fullWidth loading={loading} type="submit" size="lg">
              Create Account
            </Button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-600 font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
