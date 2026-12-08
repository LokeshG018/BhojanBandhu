import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function Reports() {
  const [stats, setStats] = useState(null);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const [dashRes, subRes] = await Promise.all([
          adminService.dashboard(),
          adminService.getSubscriptions({ size: 20 }),
        ]);
        if (!active) return;
        setStats(dashRes.data);
        setSubscriptions(subRes.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load reports");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="grid min-h-[40vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Platform Reports & Subscriptions</h1>
        <p className="mt-1 text-stone-500">Live platform metrics and subscription monitoring.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-bold uppercase text-stone-500">Total Revenue</p>
          <strong className="mt-1 block text-2xl font-extrabold text-stone-950">
            ₹{Number(stats?.totalRevenue ?? 0).toLocaleString()}
          </strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-bold uppercase text-stone-500">Active Subscriptions</p>
          <strong className="mt-1 block text-2xl font-extrabold text-stone-950">
            {stats?.activeSubscriptions ?? 0}
          </strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-bold uppercase text-stone-500">Total Orders</p>
          <strong className="mt-1 block text-2xl font-extrabold text-stone-950">
            {stats?.totalOrders ?? 0}
          </strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-5">
          <p className="text-xs font-bold uppercase text-stone-500">Approved Kitchens</p>
          <strong className="mt-1 block text-2xl font-extrabold text-stone-950">
            {stats?.approvedProviders ?? 0}
          </strong>
        </div>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-stone-50 text-xs uppercase text-stone-500">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Kitchen</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Remaining Days</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((s) => (
              <tr key={s.id} className="border-t border-stone-200">
                <td className="px-6 py-4 font-bold">{s.customerName}</td>
                <td className="px-6 py-4">{s.kitchenName}</td>
                <td className="px-6 py-4">{s.planName}</td>
                <td className="px-6 py-4 font-bold">₹{s.planPrice}</td>
                <td className="px-6 py-4">{s.remainingMealDays} / {s.totalMealDays}</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold">{s.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
