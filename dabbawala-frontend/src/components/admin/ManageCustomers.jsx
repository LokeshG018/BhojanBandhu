import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function ManageCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const res = await adminService.getUsers({ role: "ROLE_CUSTOMER", size: 50 });
        if (!active) return;
        setCustomers(res.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load customers");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const handleToggle = async (customer) => {
    try {
      await adminService.updateUserStatus(customer.id, { enabled: !customer.enabled });
      toast.success(`Customer ${!customer.enabled ? "enabled" : "disabled"}`);
      const res = await adminService.getUsers({ role: "ROLE_CUSTOMER", size: 50 });
      setCustomers(res.data?.content || []);
    } catch (err) {
      toast.error(err?.message || "Failed to update customer");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Manage Customers</h1>
        <p className="mt-1 text-stone-500">View registered customer accounts and manage access.</p>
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
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-t border-stone-200">
                  <td className="px-6 py-4">
                    <p className="font-bold text-stone-900">{c.firstName} {c.lastName}</p>
                    <p className="text-xs text-stone-500">{c.email}</p>
                  </td>
                  <td className="px-6 py-4">{c.phone || "-"}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      c.enabled ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {c.enabled ? "Active" : "Disabled"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleToggle(c)}
                      className={`rounded-full px-3.5 py-1 text-xs font-bold ${
                        c.enabled ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"
                      }`}
                    >
                      {c.enabled ? "Disable" : "Enable"}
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
