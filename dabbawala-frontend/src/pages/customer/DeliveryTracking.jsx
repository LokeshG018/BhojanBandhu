import { useContext, useEffect, useState } from "react";
import { FiTruck } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/contexts";
import { customerService } from "../../services/customerService";

const STEPS = ["PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];

export default function DeliveryTracking() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        setLoading(true);
        const res = await customerService.getCustomerOrders(user.id);
        if (!active) return;
        setOrders(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load delivery tracking");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user?.id]);

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  const activeOrders = orders.filter((o) => o.status !== "CANCELLED");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Delivery Tracking</h1>
        <p className="mt-1 text-stone-500">Live preparation and doorstep delivery status for your orders.</p>
      </div>

      {activeOrders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiTruck className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No active deliveries</p>
        </div>
      ) : (
        <div className="space-y-5">
          {activeOrders.map((order) => {
            const currentIdx = STEPS.indexOf(order.status);
            return (
              <div key={order.id} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <span className="text-xs font-extrabold text-orange-700">{order.orderNumber}</span>
                    <h2 className="text-lg font-extrabold text-stone-950">
                      {order.mealName} × {order.quantity} ({order.kitchenName})
                    </h2>
                    <p className="text-xs text-stone-500">
                      {order.orderDate} • {order.mealSession} • {order.deliveryAddress}
                    </p>
                  </div>
                  <strong className="text-xl font-extrabold text-stone-950">₹{order.totalAmount}</strong>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {STEPS.map((step, idx) => {
                    const done = idx <= currentIdx;
                    return (
                      <div key={step} className="flex flex-col items-center text-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${
                          done ? "bg-orange-600 text-white" : "bg-stone-200 text-stone-500"
                        }`}>
                          {idx + 1}
                        </div>
                        <span className={`mt-1.5 text-[11px] font-bold ${done ? "text-stone-900" : "text-stone-400"}`}>
                          {step.replaceAll("_", " ")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
