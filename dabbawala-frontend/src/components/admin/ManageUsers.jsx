import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await adminService.getUsers({
          role: roleFilter || undefined,
          size: 50,
        });
        if (!active) return;
        setUsers(res.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load users");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [roleFilter]);

  const handleToggleUser = async (user) => {
    try {
      await adminService.updateUserStatus(user.id, { enabled: !user.enabled });
      toast.success(`User ${!user.enabled ? "enabled" : "disabled"}`);
      const res = await adminService.getUsers({
        role: roleFilter || undefined,
        size: 50,
      });
      setUsers(res.data?.content || []);
    } catch (err) {
      toast.error(err?.message || "Failed to update user status");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">Manage Users</h1>
          <p className="mt-1 text-stone-500">View and moderate customer, vendor, and admin accounts.</p>
        </div>
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold outline-none focus:border-orange-500"
        >
          <option value="">All Roles</option>
          <option value="ROLE_CUSTOMER">Customer</option>
          <option value="ROLE_VENDOR">Vendor</option>
          <option value="ROLE_ADMIN">Admin</option>
        </select>
      </div>

      {loading ? (
        <div className="grid min-h-[40vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t border-stone-200">
                  <td className="px-6 py-4">
                    <p className="font-bold text-stone-900">{u.firstName} {u.lastName}</p>
                    <p className="text-xs text-stone-500">{u.email}</p>
                  </td>
                  <td className="px-6 py-4">{u.phone || "-"}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-700">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      u.enabled ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {u.enabled ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleToggleUser(u)}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                        u.enabled
                          ? "bg-red-50 text-red-700 hover:bg-red-100"
                          : "bg-green-50 text-green-700 hover:bg-green-100"
                      }`}
                    >
                      {u.enabled ? "Disable" : "Enable"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
