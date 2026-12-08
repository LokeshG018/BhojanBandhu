import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiCreditCard, FiTruck, FiSearch, FiStar, FiMapPin, FiSmile } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { customerService } from "../../services/customerService";
import { AuthContext } from "../../context/contexts";

function CustomerDashboard() {
  const { user } = useContext(AuthContext);
  const [providers, setProviders] = useState([]);
  const [orders, setOrders] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        setLoading(true);
        const [providersRes, ordersRes, subsRes] = await Promise.all([
          customerService.getProviders({ size: 50 }),
          customerService.getCustomerOrders(user.id),
          customerService.getCustomerSubscriptions(user.id),
        ]);
        if (!active) return;
        const providerList = providersRes.data?.content || providersRes.data || [];
        setProviders(Array.isArray(providerList) ? providerList : []);
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
        setSubscriptions(Array.isArray(subsRes.data) ? subsRes.data : []);
      } catch (err) {
        console.error(err);
        if (active) toast.error("Failed to sync dashboard data with server");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user]);

  // Order tracking status steps helper
  const getStatusStepIndex = (status) => {
    const steps = ["PLACED", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED"];
    return steps.indexOf(status);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "PLACED": return "bg-blue-100 text-blue-800";
      case "CONFIRMED": return "bg-indigo-100 text-indigo-800";
      case "PREPARING": return "bg-amber-100 text-amber-800 border-amber-300";
      case "OUT_FOR_DELIVERY": return "bg-orange-100 text-orange-800 animate-pulse";
      case "DELIVERED": return "bg-green-100 text-green-800";
      case "CANCELLED": return "bg-red-100 text-red-800";
      default: return "bg-stone-100 text-stone-800";
    }
  };

  // Filter providers based on search
  const filteredProviders = providers.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      (p.kitchenName || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q) ||
      (p.city || "").toLowerCase().includes(q) ||
      (p.ownerName || "").toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
          <p className="mt-4 font-bold text-stone-700">Loading your food dashboard...</p>
        </div>
      </div>
    );
  }

  const activeOrdersCount = orders.filter(o => o.status !== "DELIVERED" && o.status !== "CANCELLED").length;
  const activeSubsCount = subscriptions.filter(s => s.status === "ACTIVE").length;

  return (
    <div className="space-y-8">
      {/* Top Welcome Bar */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="rounded-full bg-orange-100 text-orange-700 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
            Smart Dabbawala Customer
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-stone-950">
            Welcome back, {user?.firstName || "Guest"}!
          </h1>
          <p className="mt-1 text-stone-600">
            Order fresh meals or manage your daily meal subscriptions.
          </p>
        </div>
        <a href="#kitchens" className="rounded-full bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-700 text-center shadow-lg shadow-orange-600/20">
          Browse Kitchens
        </a>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Active Subscriptions", value: `${activeSubsCount} active`, subText: "Daily tiffin delivery", Icon: FiCalendar, color: "text-orange-600 bg-orange-50" },
          { label: "Active Orders", value: `${activeOrdersCount} pending`, subText: "One-time lunches", Icon: FiClock, color: "text-blue-600 bg-blue-50" },
          { label: "Total Completed Orders", value: `${orders.filter(o => o.status === "DELIVERED").length} delivered`, subText: "Delivered on-time", Icon: FiTruck, color: "text-green-600 bg-green-50" },
          { label: "Remaining Meal Days", value: `${subscriptions.reduce((sum, s) => sum + (s.remainingMealDays || 0), 0)} days`, subText: "Across active plans", Icon: FiCreditCard, color: "text-purple-600 bg-purple-50" }
        ].map(({ label, value, subText, Icon, color }) => (
          <div key={label} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md">
            <span className={`grid h-12 w-12 place-items-center rounded-2xl ${color}`}>
              <Icon size={24} />
            </span>
            <p className="mt-4 text-xs font-bold text-stone-500 uppercase tracking-wider">{label}</p>
            <strong className="mt-1 block text-2xl text-stone-950">{value}</strong>
            <span className="text-xs text-stone-400 font-bold block mt-1">{subText}</span>
          </div>
        ))}
      </div>

      {/* Real-time Order Tracking Status for Active Orders */}
      {orders.filter(o => o.status !== "DELIVERED" && o.status !== "CANCELLED").map(order => {
        const stepIndex = getStatusStepIndex(order.status);
        const steps = ["Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];
        return (
          <section key={order.id} className="rounded-3xl border-2 border-orange-500 bg-orange-50/30 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-4 border-b border-orange-200/50 mb-5">
              <div>
                <span className="rounded-full bg-orange-600 text-white text-[10px] font-extrabold px-2.5 py-0.5 uppercase tracking-wider">
                  Live Tracking
                </span>
                <h3 className="text-lg font-extrabold mt-1 text-stone-950">
                  {order.mealName} from {order.kitchenName}
                </h3>
                <p className="text-xs text-stone-500 font-bold">
                  Order: {order.orderNumber} • Total: ₹{order.totalAmount}
                </p>
              </div>
              <span className={`rounded-full px-3.5 py-1 text-xs font-extrabold uppercase ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>

            {/* Stepper timeline */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-2">
              {steps.map((step, idx) => {
                const isCompleted = idx < stepIndex;
                const isActive = idx === stepIndex;
                return (
                  <div key={step} className="flex flex-col items-center text-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${
                      isActive
                        ? "bg-orange-600 text-white shadow-lg shadow-orange-600/30 animate-bounce"
                        : isCompleted
                          ? "bg-green-600 text-white"
                          : "bg-stone-200 text-stone-400"
                    }`}>
                      {isCompleted ? "✓" : idx + 1}
                    </div>
                    <p className={`mt-2 text-xs font-bold ${
                      isActive ? "text-orange-700" : isCompleted ? "text-green-700" : "text-stone-400"
                    }`}>{step}</p>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Main Content Layout */}
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        
        {/* Kitchens Marketplace Listing */}
        <section id="kitchens" className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-stone-900">Explore Home Kitchens</h2>
              <p className="text-stone-500 text-sm">Authentic home food, certified kitchens and dabbawalas.</p>
            </div>
            {/* Search Bar */}
            <div className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-600 w-full sm:w-64 focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500 transition">
              <FiSearch className="text-stone-400 shrink-0" />
              <input
                type="text"
                placeholder="Search kitchen or dish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full outline-none bg-transparent"
              />
            </div>
          </div>

          {filteredProviders.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-200 bg-stone-50 p-10 text-center">
              <FiSmile className="mx-auto text-stone-400" size={40} />
              <p className="mt-4 font-bold text-stone-700">No home kitchens found matching "{searchQuery}"</p>
              <button onClick={() => setSearchQuery("")} className="mt-2 text-sm font-bold text-orange-600 hover:underline">Clear search</button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredProviders.map((kitchen) => (
                <Link
                  key={kitchen.id}
                  to={`/customer/provider/${kitchen.id}`}
                  className="group rounded-3xl border border-stone-200 bg-white p-4 shadow-sm hover:border-orange-300 hover:shadow-xl hover:shadow-orange-950/5 transition duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Visual Banner placeholder */}
                    <div className="h-32 rounded-2xl bg-gradient-to-br from-orange-100 via-yellow-50 to-green-50 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:12px_12px]" />
                      <span className="text-stone-400 font-semibold text-sm group-hover:scale-105 transition duration-200 uppercase tracking-widest">
                        {(kitchen.kitchenName || "BB").slice(0, 2)} Kitchen
                      </span>
                    </div>
                    <div className="flex justify-between items-start mt-4 gap-2">
                      <h3 className="font-extrabold text-stone-950 text-lg leading-tight group-hover:text-orange-600 transition">
                        {kitchen.kitchenName}
                      </h3>
                      <span className="flex items-center gap-1 rounded-lg bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 font-extrabold shrink-0">
                        <FiStar className="fill-current" /> {kitchen.rating || "4.8"}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-stone-400 mt-1 flex items-center gap-1">
                      <FiMapPin /> {kitchen.city} • {kitchen.ownerName}
                    </p>
                    <p className="text-stone-500 text-xs mt-3 leading-relaxed line-clamp-2">
                      {kitchen.description || "Fresh home-cooked thalis, daily lunch plans, high-protein tiffins made with love."}
                    </p>
                  </div>
                  
                  <div className="mt-5 border-t border-stone-100 pt-3 flex items-center justify-between text-xs font-bold text-orange-600">
                    <span>View Menu & Plans</span>
                    <span>→</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Subscriptions & Side Column */}
        <section className="space-y-6">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-stone-950 mb-4 flex items-center gap-2">
              <FiCalendar className="text-orange-600" /> Active Subscriptions
            </h2>
            {subscriptions.length === 0 ? (
              <div className="rounded-2xl bg-stone-50 border border-stone-150 p-6 text-center text-stone-500">
                <p className="text-sm">You don't have any active subscriptions yet.</p>
                <a href="#kitchens" className="mt-3 inline-block rounded-xl bg-orange-50 border border-orange-200 text-orange-600 px-4 py-2 text-xs font-bold hover:bg-orange-600 hover:text-white transition">
                  Choose a Plan
                </a>
              </div>
            ) : (
              <div className="grid gap-3">
                {subscriptions.map(sub => (
                  <div key={sub.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4 relative">
                    <span className="absolute top-4 right-4 text-[10px] font-extrabold text-green-700 bg-green-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {sub.status}
                    </span>
                    <strong className="block text-stone-900 font-bold text-sm">{sub.planName}</strong>
                    <p className="text-xs text-stone-500 font-semibold mt-1">
                      {sub.kitchenName} • {sub.startDate} to {sub.endDate}
                    </p>
                    <div className="flex justify-between items-center border-t border-stone-200/50 pt-2.5 mt-3">
                      <span className="text-xs font-bold text-stone-700">Paid: ₹{sub.planPrice}</span>
                      <span className="text-xs font-extrabold text-orange-600">{sub.remainingMealDays} days left</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Orders History Summary */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-extrabold text-stone-950 mb-4">Past Orders</h2>
            {orders.filter(o => o.status === "DELIVERED" || o.status === "CANCELLED").length === 0 ? (
              <p className="text-sm text-stone-500 text-center py-4">No completed orders yet.</p>
            ) : (
              <div className="grid gap-3 max-h-72 overflow-y-auto pr-1">
                {orders.filter(o => o.status === "DELIVERED" || o.status === "CANCELLED").slice(0, 5).map(order => (
                  <div key={order.id} className="flex justify-between items-center bg-stone-50 border border-stone-150 rounded-2xl p-3.5 text-xs text-stone-700">
                    <div>
                      <strong className="font-bold text-stone-950 block">{order.orderNumber}</strong>
                      <span className="text-[10px] text-stone-400 font-bold block mt-0.5">{order.kitchenName}</span>
                    </div>
                    <div className="text-right">
                      <strong className="block text-stone-900">₹{order.totalAmount}</strong>
                      <span className={`inline-block text-[9px] font-extrabold rounded-full px-2 mt-0.5 uppercase tracking-wider ${
                        order.status === "DELIVERED" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                      }`}>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}

export default CustomerDashboard;
