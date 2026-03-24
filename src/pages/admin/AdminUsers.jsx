import { useState } from "react";
import toast from "react-hot-toast";
import useFetch from "../../hooks/useFetch";
import { userService } from "../../services/api";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

const ROLE_STYLES = {
  admin:      "bg-red-100 text-red-600",
  instructor: "bg-purple-100 text-purple-600",
  student:    "bg-blue-100 text-blue-600",
};

export default function AdminUsers() {
  const { data, loading, refetch } = useFetch(() => userService.getAll());
  const users = data?.users ?? data ?? [];
  const [suspending, setSuspending] = useState(null);
  const [search, setSearch] = useState("");

  const handleSuspend = async (id) => {
    setSuspending(id);
    try {
      await userService.suspend(id);
      toast.success("User suspended");
      refetch();
    } catch {
      toast.error("Action failed");
    } finally {
      setSuspending(null);
    }
  };

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-800">All Users</h1>
        <p className="text-slate-500 text-sm mt-1">{users.length} registered users</p>
      </div>

      {/* Search */}
      <div className="mb-6 relative max-w-sm">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users…" className="input-base pl-11" />
      </div>

      {loading && <Loader />}

      {!loading && (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {["User", "Email", "Role", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                        {u.name?.[0]?.toUpperCase()}
                      </div>
                      <span className="font-semibold text-slate-800 text-sm">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-500 text-sm">{u.email}</td>
                  <td className="px-5 py-4">
                    <span className={`badge capitalize ${ROLE_STYLES[u.role] ?? "bg-slate-100 text-slate-600"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`badge ${u.isSuspended ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"}`}>
                      {u.isSuspended ? "Suspended" : "Active"}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <Button
                      size="xs"
                      variant="danger"
                      loading={suspending === u._id}
                      onClick={() => handleSuspend(u._id)}
                    >
                      {u.isSuspended ? "Unsuspend" : "Suspend"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-sm">No users found</div>
          )}
        </div>
      )}
    </div>
  );
}
