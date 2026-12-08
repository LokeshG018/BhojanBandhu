import { useEffect, useMemo, useState } from "react";
import { FiCheckCircle, FiSearch, FiShoppingBag } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";

const NEXT_STATUS = {
  PENDING: "CONFIRMED",
  CONFIRMED: "PREPARING",
  PREPARING: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED",
};

export default function TodaysOrders() {
  const [provider, setProvider] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const provRes = await vendorService.getMyProvider();
        if (!active) return;
        setProvider(provRes.data);
        const today = new Date().toISOString().split("T")[0];
        const ordRes = await vendorService.getProviderOrders(provRes.data.id, today);
        if (!active) return;
        setOrders(Array.isArray(ordRes.data) ? ordRes.data : []);
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load today's orders");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const handleAdvance = async (orderId, nextStatus) => {
    try {
      await vendorService.updateOrderStatus(orderId, nextStatus);
      toast.success(`Order moved to ${nextStatus}`);
      if (provider?.id) {
        const today = new Date().toISOString().split("T")[0];
        const res = await vendorService.getProviderOrders(provider.id, today);
        setOrders(Array.isArray(res.data) ? res.data : []);
      }
    } catch (err) {
      toast.error(err?.message || "Failed to update order");
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return orders.filter((o) => {
      const matchStatus = statusFilter === "ALL" || o.status === statusFilter;
      const matchSearch =
        !q ||
        (o.orderNumber || "").toLowerCase().includes(q) ||
        (o.customerName || "").toLowerCase().includes(q) ||
        (o.mealName || "").toLowerCase().includes(q);
      return matchStatus && matchSearch;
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
        <h1 className="text-3xl font-extrabold text-stone-900">Today&apos;s Orders</h1>
        <p className="mt-1 text-stone-500">
          {provider ? `Live orders scheduled today for ${provider.kitchenName}` : "Register your kitchen in Dashboard first."}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 py-2.5 sm:w-80">
          <FiSearch className="text-stone-400" />
          <input
            type="text"
            placeholder="Search order #, customer, meal..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["ALL", "PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                statusFilter === st ? "bg-orange-600 text-white" : "border border-stone-200 bg-white text-stone-600"
              }`}
            >
              {st.replaceAll("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiShoppingBag className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No orders scheduled for today</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((o) => {
            const next = NEXT_STATUS[o.status];
            return (
              <div key={o.id} className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-orange-700 text-sm">{o.orderNumber}</span>
                    <span className="rounded-full bg-stone-100 px-3 py-0.5 text-xs font-bold text-stone-700">
                      {o.status}
                    </span>
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-bold text-orange-700">
                      {o.mealSession}
                    </span>
                  </div>
                  <h3 className="mt-1 font-bold text-stone-900">
                    {o.mealName} × {o.quantity} — {o.customerName}
                  </h3>
                  <p className="text-xs text-stone-500">{o.deliveryAddress}</p>
                </div>
                <div className="flex items-center gap-3">
                  <strong className="text-lg font-extrabold text-stone-950">₹{o.totalAmount}</strong>
                  {next && (
                    <button
                      onClick={() => handleAdvance(o.id, next)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700"
                    >
                      <FiCheckCircle /> Mark {next.replaceAll("_", " ")}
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
