import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiArrowLeft, FiPlus, FiMinus, FiShoppingBag, FiStar, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { customerService } from "../../services/customerService";

function CustomerProviderView() {
  const { providerId } = useParams();
  const navigate = useNavigate();

  const [provider, setProvider] = useState(null);
  const [meals, setMeals] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cart state for meals
  const [cart, setCart] = useState({}); // { mealId: { meal, quantity } }
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [mealSession, setMealSession] = useState("LUNCH");
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split("T")[0]);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  // Subscription modal state
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [startDate, setStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [subAddress, setSubAddress] = useState("");
  const [subPaymentMethod, setSubPaymentMethod] = useState("UPI");
  const [subscribing, setSubscribing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [providerRes, mealsRes, plansRes] = await Promise.all([
          customerService.getProviderById(providerId),
          customerService.getProviderMeals(providerId),
          customerService.getProviderPlans(providerId),
        ]);
        setProvider(providerRes.data);
        setMeals(Array.isArray(mealsRes.data) ? mealsRes.data : []);
        setPlans(Array.isArray(plansRes.data) ? plansRes.data : []);
      } catch (err) {
        console.error(err);
        toast.error(err?.message || "Failed to load kitchen details");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [providerId]);

  const updateCart = (meal, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const current = next[meal.id];
      const nextQty = (current ? current.quantity : 0) + delta;
      if (nextQty <= 0) {
        delete next[meal.id];
      } else {
        next[meal.id] = { meal, quantity: nextQty };
      }
      return next;
    });
  };

  const getCartTotals = () => {
    const items = Object.values(cart);
    const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + item.quantity * Number(item.meal.price), 0);
    return { items, totalQty, totalPrice };
  };

  const handlePlaceOrder = async () => {
    const { items } = getCartTotals();
    if (items.length === 0) return;

    if (!deliveryAddress.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }

    setPlacingOrder(true);
    try {
      await Promise.all(
        items.map((item) =>
          customerService.placeOrder({
            mealId: item.meal.id,
            quantity: item.quantity,
            orderDate,
            mealSession,
            deliveryAddress: deliveryAddress.trim(),
            paymentMethod,
          })
        )
      );
      toast.success("Order placed successfully!");
      setCart({});
      navigate("/customer/orders");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!selectedPlan) return;
    if (!subAddress.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }

    setSubscribing(true);
    try {
      await customerService.createSubscription({
        planId: selectedPlan.id,
        startDate,
        deliveryAddress: subAddress.trim(),
        paymentMethod: subPaymentMethod,
      });
      toast.success(`Subscribed to ${selectedPlan.name} plan!`);
      setSelectedPlan(null);
      navigate("/customer/subscription");
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Failed to subscribe");
    } finally {
      setSubscribing(false);
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
          <p className="mt-4 font-bold text-stone-700">Loading kitchen menu...</p>
        </div>
      </div>
    );
  }

  const { totalQty, totalPrice } = getCartTotals();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-32">
      <Link to="/customer/dashboard" className="inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-700 mb-6">
        <FiArrowLeft /> Back to kitchens
      </Link>

      {/* Header Banner */}
      <div className="rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm mb-8">
        <div className="h-48 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 relative flex items-end p-6 text-white">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur px-3 py-1 text-xs font-bold mb-3">
              <FiMapPin /> Fresh Home Food
            </span>
            <h1 className="text-3xl font-extrabold">{provider?.kitchenName}</h1>
            <p className="text-orange-55 text-sm mt-1">
              {provider?.city} • Managed by {provider?.ownerName}
            </p>
          </div>
        </div>
        <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <p className="text-stone-600 leading-relaxed max-w-xl">{provider?.description}</p>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-center bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3">
              <span className="flex items-center gap-1 text-yellow-600 font-extrabold text-xl justify-center">
                <FiStar /> {provider?.rating || "4.8"}
              </span>
              <p className="text-xs text-stone-500 font-bold mt-1">Customer Rating</p>
            </div>
            <div className="text-center bg-stone-50 border border-stone-200 rounded-2xl px-4 py-3">
              <span className="text-green-600 font-extrabold text-xl">100%</span>
              <p className="text-xs text-stone-500 font-bold mt-1">Hygiene Checked</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Meals Column */}
        <div>
          <h2 className="text-2xl font-extrabold text-stone-900 mb-5 flex items-center gap-2">
            <FiShoppingBag className="text-orange-600" /> Daily Meals (One-time Orders)
          </h2>
          {meals.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50 p-8 text-center text-stone-500">
              No daily meals are currently available from this provider.
            </div>
          ) : (
            <div className="grid gap-4">
              {meals.map((meal) => {
                const cartItem = cart[meal.id];
                return (
                  <div key={meal.id} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col sm:flex-row justify-between gap-4 transition hover:border-orange-200">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`inline-block h-3.5 w-3.5 rounded border ${meal.mealType === "DINNER" ? "border-red-500" : "border-green-600"} p-0.5`}>
                          <span className={`block h-2 w-2 rounded-full ${meal.mealType === "DINNER" ? "bg-red-500" : "bg-green-600"}`} />
                        </span>
                        <span className="text-xs font-bold text-stone-500 tracking-wider uppercase">{meal.mealType}</span>
                      </div>
                      <h3 className="text-lg font-bold text-stone-950 mt-1">{meal.name}</h3>
                      {meal.title && <p className="text-xs font-semibold text-orange-700 mt-0.5">{meal.title}</p>}
                      <p className="text-sm text-stone-600 mt-2">{meal.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-stone-500 font-bold">
                        {meal.calories && <span>{meal.calories} kcal</span>}
                        <span>{meal.dietaryType}</span>
                        <span>{meal.category}</span>
                      </div>
                    </div>
                    
                    <div className="flex sm:flex-col justify-between items-center sm:items-end gap-3 shrink-0">
                      <strong className="text-xl text-stone-950">₹{meal.price}</strong>
                      {cartItem ? (
                        <div className="flex items-center bg-orange-600 text-white rounded-full px-1.5 py-1">
                          <button onClick={() => updateCart(meal, -1)} className="p-1 hover:bg-orange-700 rounded-full transition">
                            <FiMinus size={14} />
                          </button>
                          <span className="px-3 font-bold text-sm min-w-8 text-center">{cartItem.quantity}</span>
                          <button onClick={() => updateCart(meal, 1)} className="p-1 hover:bg-orange-700 rounded-full transition">
                            <FiPlus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => updateCart(meal, 1)}
                          className="rounded-full border border-orange-200 bg-orange-50 text-orange-600 hover:bg-orange-600 hover:text-white px-5 py-1.5 text-sm font-bold transition flex items-center gap-1.5"
                        >
                          <FiPlus /> Add
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Subscriptions Column */}
        <div>
          <h2 className="text-2xl font-extrabold text-stone-900 mb-5 flex items-center gap-2">
            <FiCalendar className="text-orange-600" /> Subscription Plans
          </h2>
          {plans.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50 p-8 text-center text-stone-500">
              No subscription plans are currently configured by this provider.
            </div>
          ) : (
            <div className="grid gap-4">
              {plans.map((plan) => (
                <div key={plan.id} className="rounded-2xl border-2 border-stone-200 bg-white p-5 shadow-sm transition hover:border-orange-400 relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-bl-xl tracking-wider uppercase">
                    {plan.mealType}
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-stone-950 mt-1">{plan.name}</h3>
                    <p className="text-sm text-stone-600 mt-2">{plan.description}</p>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-stone-950">₹{plan.price}</span>
                      <span className="text-stone-500 text-sm font-semibold">/ {plan.durationDays} days</span>
                    </div>
                    <div className="mt-4 flex flex-col gap-2 border-t border-stone-100 pt-3">
                      <span className="flex items-center gap-2 text-xs font-semibold text-stone-700">
                        <FiCheckCircle className="text-green-600" /> Free delivery to doorstep
                      </span>
                      <span className="flex items-center gap-2 text-xs font-semibold text-stone-700">
                        <FiCheckCircle className="text-green-600" /> Pause & resume plan anytime
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedPlan(plan)}
                    className="mt-5 w-full rounded-xl bg-orange-600 text-white font-bold hover:bg-orange-700 py-2.5 text-sm transition"
                  >
                    Subscribe Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Cart Footer Bar */}
      {totalQty > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-[0_-8px_30px_rgb(0,0,0,0.1)] px-4 py-4 z-40">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-100 text-orange-700">
                <FiShoppingBag size={20} />
              </span>
              <div>
                <strong className="text-stone-950 text-base block">{totalQty} {totalQty === 1 ? "item" : "items"} in cart</strong>
                <span className="text-stone-500 font-extrabold text-lg">Total: ₹{totalPrice}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <input
                type="date"
                value={orderDate}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setOrderDate(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2 text-sm font-semibold outline-none focus:border-orange-500 bg-white"
              />
              <select
                value={mealSession}
                onChange={(e) => setMealSession(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold outline-none focus:border-orange-500 bg-white"
              >
                <option value="LUNCH">Lunch</option>
                <option value="DINNER">Dinner</option>
              </select>
              <input
                type="text"
                placeholder="Delivery address..."
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 bg-white min-w-[200px]"
              />
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2 text-sm font-bold outline-none focus:border-orange-500 bg-white"
              >
                <option value="UPI">UPI</option>
                <option value="CARD">Card</option>
                <option value="NET_BANKING">Net Banking</option>
                <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
              </select>

              <button
                onClick={handlePlaceOrder}
                disabled={placingOrder}
                className={`w-full sm:w-auto rounded-full bg-orange-600 px-8 py-3 font-bold text-white transition text-center ${
                  placingOrder ? "opacity-70 cursor-not-allowed" : "hover:bg-orange-700 shadow-lg shadow-orange-600/20"
                }`}
              >
                {placingOrder ? "Placing Order..." : "Confirm & Place Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subscribe Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 font-extrabold"
            >
              ✕
            </button>
            <h3 className="text-xl font-extrabold text-stone-950">Confirm Subscription</h3>
            <p className="text-stone-600 text-sm mt-1">Start daily tiffin deliveries from {provider?.kitchenName}.</p>
            
            <div className="mt-4 bg-orange-50 rounded-2xl p-4 border border-orange-100">
              <strong className="block text-orange-950 font-bold">{selectedPlan.name}</strong>
              <p className="text-stone-600 text-sm mt-1">
                {selectedPlan.durationDays} days • {selectedPlan.mealType} • {selectedPlan.mealsPerDay} meal/day
              </p>
              <div className="mt-2 text-xl font-extrabold text-stone-950">Total Amount: ₹{selectedPlan.price}</div>
            </div>

            <form onSubmit={handleSubscribe} className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Choose Start Date
                <input
                  type="date"
                  value={startDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="rounded-xl border border-stone-300 px-4 py-2.5 font-semibold text-stone-800 outline-none focus:border-orange-500 bg-white"
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Delivery Address
                <input
                  type="text"
                  placeholder="Flat / Street / Area / Landmark"
                  value={subAddress}
                  onChange={(e) => setSubAddress(e.target.value)}
                  className="rounded-xl border border-stone-300 px-4 py-2.5 font-semibold text-stone-800 outline-none focus:border-orange-500 bg-white"
                  required
                />
              </label>

              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Payment Method (Demo Gateway)
                <select
                  value={subPaymentMethod}
                  onChange={(e) => setSubPaymentMethod(e.target.value)}
                  className="rounded-xl border border-stone-300 px-4 py-2.5 font-semibold text-stone-800 outline-none focus:border-orange-500 bg-white"
                >
                  <option value="UPI">UPI</option>
                  <option value="CARD">Card</option>
                  <option value="NET_BANKING">Net Banking</option>
                </select>
              </label>

              <button
                type="submit"
                disabled={subscribing}
                className={`mt-2 w-full rounded-full bg-orange-600 py-3 font-bold text-white transition ${
                  subscribing ? "opacity-70 cursor-not-allowed" : "hover:bg-orange-700 shadow-lg shadow-orange-600/20"
                }`}
              >
                {subscribing ? "Processing..." : `Pay & Subscribe (₹${selectedPlan.price})`}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerProviderView;
