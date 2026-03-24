import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/api";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

function Card({ title, children }) {
  return (
    <div className="card p-6 mb-5">
      <h2 className="text-base font-black text-slate-800 mb-5">{title}</h2>
      {children}
    </div>
  );
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();

  const [profileForm, setProfileForm] = useState({ name: user?.name ?? "", email: user?.email ?? "" });
  const [profileLoading, setProfileLoading] = useState(false);

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwErrors, setPwErrors] = useState({});
  const [pwLoading, setPwLoading] = useState(false);

  /* ── Profile ── */
  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) { toast.error("Name cannot be empty"); return; }
    setProfileLoading(true);
    try {
      const { data } = await authService.updateProfile({ name: profileForm.name });
      updateUser(data.user ?? { name: profileForm.name });
      toast.success("Profile updated ✅");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setProfileLoading(false);
    }
  };

  /* ── Password ── */
  const validatePw = () => {
    const e = {};
    if (!pwForm.currentPassword)            e.currentPassword = "Enter current password";
    if (!pwForm.newPassword)                e.newPassword     = "Enter new password";
    else if (pwForm.newPassword.length < 6) e.newPassword     = "Minimum 6 characters";
    if (pwForm.newPassword !== pwForm.confirmPassword) e.confirmPassword = "Passwords don't match";
    return e;
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    const errs = validatePw();
    if (Object.keys(errs).length) { setPwErrors(errs); return; }
    setPwLoading(true);
    try {
      await authService.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success("Password changed ✅");
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setPwErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || "Password change failed");
    } finally {
      setPwLoading(false);
    }
  };

  const setPw = (f, v) => { setPwForm({ ...pwForm, [f]: v }); setPwErrors({ ...pwErrors, [f]: "" }); };

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">Profile Settings</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account details</p>
      </div>

      {/* Avatar */}
      <Card title="Profile Picture">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-gradient-to-br from-brand-400 to-orange-500 rounded-2xl flex items-center justify-center text-white font-black text-3xl shadow-lg flex-shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-slate-800">{user?.name}</p>
            <p className="text-slate-400 text-sm capitalize mt-0.5">{user?.role}</p>
            <p className="text-slate-400 text-sm">{user?.email}</p>
            <button className="text-brand-600 hover:text-brand-700 text-sm font-semibold mt-2 transition-colors">
              Upload new photo
            </button>
          </div>
        </div>
      </Card>

      {/* Personal info */}
      <Card title="Personal Information">
        <form onSubmit={handleProfileSave} className="space-y-4">
          <Input
            label="Full Name"
            value={profileForm.name}
            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
          />
          <Input
            label="Email address"
            value={profileForm.email}
            disabled
          />
          <p className="text-xs text-slate-400">Email address cannot be changed</p>
          <Button loading={profileLoading} type="submit">Save Changes</Button>
        </form>
      </Card>

      {/* Password */}
      <Card title="Change Password">
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <Input label="Current Password" type="password" value={pwForm.currentPassword} onChange={(e) => setPw("currentPassword", e.target.value)} error={pwErrors.currentPassword} />
          <Input label="New Password"     type="password" value={pwForm.newPassword}     onChange={(e) => setPw("newPassword",     e.target.value)} error={pwErrors.newPassword} />
          <Input label="Confirm Password" type="password" value={pwForm.confirmPassword} onChange={(e) => setPw("confirmPassword", e.target.value)} error={pwErrors.confirmPassword} />
          <Button variant="dark" loading={pwLoading} type="submit">Update Password</Button>
        </form>
      </Card>
    </div>
  );
}
