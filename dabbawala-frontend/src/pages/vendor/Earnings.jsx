import { useEffect, useState } from "react";
import { FiBriefcase, FiCreditCard, FiDollarSign, FiTrendingUp } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";

export default function Earnings() {
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const provRes = await vendorService.getMyProvider();
        if (!active) return;
        const [ordRes, subRes] = await Promise.all([
          vendorService.getProviderOrders(provRes.data.id),
          vendorService.getProviderSubscriptions(provRes.data.id),
        ]);
        if (!active) return;
        setOrders(Array.isArray(ordRes.data) ? ordRes.data : []);
        setSubscriptions(Array.isArray(subRes.data) ? subRes.data : []);
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load earnings");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  const orderRevenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const subRevenue = subscriptions
    .filter((s) => s.status !== "CANCELLED")
    .reduce((sum, s) => sum + Number(s.planPrice || 0), 0);
  const totalRevenue = orderRevenue + subRevenue;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Earnings</h1>
        <p className="mt-1 text-stone-500">Live revenue summary from orders and meal subscriptions.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <FiDollarSign className="text-3xl text-green-600" />
          <p className="mt-4 text-sm text-stone-500">Total Revenue</p>
          <strong className="mt-1 block text-3xl font-extrabold text-stone-950">₹{totalRevenue.toLocaleString()}</strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <FiBriefcase className="text-3xl text-blue-600" />
          <p className="mt-4 text-sm text-stone-500">Order Revenue</p>
          <strong className="mt-1 block text-3xl font-extrabold text-stone-950">₹{orderRevenue.toLocaleString()}</strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <FiCreditCard className="text-3xl text-purple-600" />
          <p className="mt-4 text-sm text-stone-500">Subscription Revenue</p>
          <strong className="mt-1 block text-3xl font-extrabold text-stone-950">₹{subRevenue.toLocaleString()}</strong>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <FiTrendingUp className="text-3xl text-orange-600" />
          <p className="mt-4 text-sm text-stone-500">Completed Orders</p>
          <strong className="mt-1 block text-3xl font-extrabold text-stone-950">
            {orders.filter((o) => o.status === "DELIVERED").length}
          </strong>
        </div>
      </div>
    </div>
  );
}
