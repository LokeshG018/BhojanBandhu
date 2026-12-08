import { useContext, useEffect, useMemo, useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiMapPin,
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiXCircle,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/contexts";
import { customerService } from "../../services/customerService";

const STATUS_BADGES = {
  PENDING: "bg-blue-100 text-blue-700",
  CONFIRMED: "bg-indigo-100 text-indigo-700",
  PREPARING: "bg-amber-100 text-amber-700",
  OUT_FOR_DELIVERY: "bg-orange-100 text-orange-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default function Orders() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        const res = await customerService.getCustomerOrders(user.id);
        if (!active) return;
        setOrders(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load orders");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user]);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      setCancellingId(orderId);
      await customerService.cancelOrder(orderId);
      toast.success("Order cancelled");
      if (user?.id) {
        const res = await customerService.getCustomerOrders(user.id);
        setOrders(Array.isArray(res.data) ? res.data : []);
      }
    } catch (err) {
      toast.error(err?.message || "Cannot cancel this order");
    } finally {
      setCancellingId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    const q = search.toLowerCase();
    return orders.filter((o) => {
      const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
      const matchesQuery =
        !q ||
        (o.orderNumber || "").toLowerCase().includes(q) ||
        (o.mealName || "").toLowerCase().includes(q) ||
        (o.kitchenName || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [orders, search, statusFilter]);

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
        <h1 className="text-3xl font-extrabold text-stone-900">My Orders</h1>
        <p className="mt-1 text-stone-500">
          Track active tiffins and review your complete order history.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 sm:w-80">
          <FiSearch className="text-stone-400" />
          <input
            type="text"
            placeholder="Search order #, meal, or kitchen..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["ALL", "PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                statusFilter === st
                  ? "bg-orange-600 text-white"
                  : "border border-stone-200 bg-white text-stone-600 hover:border-orange-300"
              }`}
            >
              {st.replaceAll("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiShoppingBag className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No orders found</p>
          <p className="mt-1 text-sm text-stone-500">
            Browse approved kitchens from your dashboard to place your first meal order.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredOrders.map((order) => {
            const canCancel = order.status === "PENDING" || order.status === "CONFIRMED";
            return (
              <div
                key={order.id}
                className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-orange-700 text-sm">{order.orderNumber}</span>
                    <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${STATUS_BADGES[order.status] || "bg-stone-100 text-stone-700"}`}>
                      {order.status.replaceAll("_", " ")}
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-600">
                      {order.paymentStatus} ({order.paymentMethod})
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-stone-900">
                    {order.mealName} × {order.quantity}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs font-semibold text-stone-500">
                    <span className="flex items-center gap-1"><FiPackage /> {order.kitchenName}</span>
                    <span className="flex items-center gap-1"><FiCalendar /> {order.orderDate}</span>
                    <span className="flex items-center gap-1"><FiClock /> {order.mealSession}</span>
                    <span className="flex items-center gap-1"><FiMapPin /> {order.deliveryAddress}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between md:flex-col md:items-end gap-3">
                  <strong className="text-2xl font-extrabold text-stone-950">₹{order.totalAmount}</strong>
                  {canCancel && (
                    <button
                      onClick={() => handleCancelOrder(order.id)}
                      disabled={cancellingId === order.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
                    >
                      <FiXCircle /> {cancellingId === order.id ? "Cancelling..." : "Cancel Order"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
