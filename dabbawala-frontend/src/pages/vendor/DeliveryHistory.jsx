import { useEffect, useState } from "react";
import { FiTruck } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";

export default function DeliveryHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const provRes = await vendorService.getMyProvider();
        if (!active) return;
        const ordRes = await vendorService.getProviderOrders(provRes.data.id);
        if (!active) return;
        setOrders(Array.isArray(ordRes.data) ? ordRes.data : []);
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load delivery history");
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Delivery History</h1>
        <p className="mt-1 text-stone-500">All past and fulfilled tiffin deliveries.</p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiTruck className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No delivery records yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-6 py-4">Order #</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Meal</th>
                <th className="px-6 py-4">Date & Session</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-stone-200">
                  <td className="px-6 py-4 font-bold text-orange-700">{o.orderNumber}</td>
                  <td className="px-6 py-4">{o.customerName}</td>
                  <td className="px-6 py-4">{o.mealName} × {o.quantity}</td>
                  <td className="px-6 py-4">{o.orderDate} ({o.mealSession})</td>
                  <td className="px-6 py-4 font-bold">₹{o.totalAmount}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-700">
                      {o.status}
                    </span>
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
