import { useEffect, useMemo, useState } from "react";
import { FiUsers } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";

export default function Customers() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const provRes = await vendorService.getMyProvider();
        if (!active) return;
        const [subRes, ordRes] = await Promise.all([
          vendorService.getProviderSubscriptions(provRes.data.id),
          vendorService.getProviderOrders(provRes.data.id),
        ]);
        if (!active) return;
        setSubscriptions(Array.isArray(subRes.data) ? subRes.data : []);
        setOrders(Array.isArray(ordRes.data) ? ordRes.data : []);
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load customers");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const customerSummary = useMemo(() => {
    const map = new Map();
    for (const s of subscriptions) {
      const existing = map.get(s.customerId) || {
        id: s.customerId,
        name: s.customerName,
        orders: 0,
        activePlan: null,
      };
      existing.activePlan = `${s.planName} (${s.status})`;
      map.set(s.customerId, existing);
    }
    for (const o of orders) {
      const existing = map.get(o.customerId) || {
        id: o.customerId,
        name: o.customerName,
        orders: 0,
        activePlan: "One-time orders",
      };
      existing.orders += 1;
      map.set(o.customerId, existing);
    }
    return Array.from(map.values());
  }, [subscriptions, orders]);

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Customers</h1>
        <p className="mt-1 text-stone-500">Customers who have ordered or subscribed to your kitchen.</p>
      </div>

      {customerSummary.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiUsers className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No customers yet</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {customerSummary.map((c) => (
            <div key={c.id} className="rounded-2xl border border-stone-200 bg-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-stone-900">{c.name}</h3>
                <p className="text-xs text-stone-500 mt-1">{c.activePlan}</p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
                {c.orders} orders
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
