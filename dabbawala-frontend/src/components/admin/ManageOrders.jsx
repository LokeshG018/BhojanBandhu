import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await adminService.getOrders({
          status: statusFilter || undefined,
          size: 50,
        });
        if (!active) return;
        setOrders(res.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load orders");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [statusFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">Monitor Orders</h1>
          <p className="mt-1 text-stone-500">Live platform-wide order and payment status monitoring.</p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-bold outline-none focus:border-orange-500"
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="PREPARING">Preparing</option>
          <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
          <option value="DELIVERED">Delivered</option>
          <option value="CANCELLED">Cancelled</option>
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
                <th className="px-6 py-4">Order #</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Kitchen</th>
                <th className="px-6 py-4">Meal</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-stone-200">
                  <td className="px-6 py-4 font-bold text-orange-700">{o.orderNumber}</td>
                  <td className="px-6 py-4">{o.customerName}</td>
                  <td className="px-6 py-4">{o.kitchenName}</td>
                  <td className="px-6 py-4">{o.mealName} × {o.quantity}</td>
                  <td className="px-6 py-4 font-bold">₹{o.totalAmount}</td>
                  <td className="px-6 py-4">{o.paymentStatus}</td>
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
