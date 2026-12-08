import { useEffect, useState } from "react";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function ManageVendors() {
  const [providers, setProviders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await adminService.getProviders({
          status: statusFilter || undefined,
          size: 50,
        });
        if (!active) return;
        setProviders(res.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load providers");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [statusFilter]);

  const handleApproval = async (id, approvalStatus) => {
    let rejectionReason;
    if (approvalStatus === "REJECTED") {
      rejectionReason = window.prompt("Enter rejection reason:");
      if (!rejectionReason || !rejectionReason.trim()) return;
    }
    try {
      await adminService.reviewProviderApproval(id, { approvalStatus, rejectionReason });
      toast.success(`Provider ${approvalStatus.toLowerCase()}`);
      const res = await adminService.getProviders({
        status: statusFilter || undefined,
        size: 50,
      });
      setProviders(res.data?.content || []);
    } catch (err) {
      toast.error(err?.message || "Failed to update approval");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">Manage Kitchens & Vendors</h1>
          <p className="mt-1 text-stone-500">Approve, reject, and monitor registered kitchens.</p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold outline-none focus:border-orange-500"
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>

      {loading ? (
        <div className="grid min-h-[40vh] place-items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
        </div>
      ) : providers.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
          No kitchens found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-6 py-4">Kitchen</th>
                <th className="px-6 py-4">Owner</th>
                <th className="px-6 py-4">City</th>
                <th className="px-6 py-4">Approval</th>
                <th className="px-6 py-4">Active</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {providers.map((p) => (
                <tr key={p.id} className="border-t border-stone-200">
                  <td className="px-6 py-4">
                    <p className="font-bold text-stone-900">{p.kitchenName}</p>
                    <p className="text-xs text-stone-500">{p.contactPhone}</p>
                  </td>
                  <td className="px-6 py-4">{p.ownerName}</td>
                  <td className="px-6 py-4">{p.city} ({p.pincode})</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      p.approvalStatus === "APPROVED"
                        ? "bg-green-100 text-green-700"
                        : p.approvalStatus === "REJECTED"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-800"
                    }`}>
                      {p.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                      p.active ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-700"
                    }`}>
                      {p.active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    {p.approvalStatus !== "APPROVED" && (
                      <button
                        onClick={() => handleApproval(p.id, "APPROVED")}
                        className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-bold text-white hover:bg-green-700"
                      >
                        <FiCheckCircle /> Approve
                      </button>
                    )}
                    {p.approvalStatus !== "REJECTED" && (
                      <button
                        onClick={() => handleApproval(p.id, "REJECTED")}
                        className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700 hover:bg-red-200"
                      >
                        <FiXCircle /> Reject
                      </button>
                    )}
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
