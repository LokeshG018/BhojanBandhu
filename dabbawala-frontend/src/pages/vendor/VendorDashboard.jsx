import { useCallback, useContext, useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiDollarSign,
  FiList,
  FiPackage,
  FiPlusCircle,
  FiTrash2,
  FiUsers,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/contexts";
import { vendorService } from "../../services/vendorService";
import { customerService } from "../../services/customerService";

const NEXT_ORDER_STATUS = {
  PENDING: "CONFIRMED",
  CONFIRMED: "PREPARING",
  PREPARING: "OUT_FOR_DELIVERY",
  OUT_FOR_DELIVERY: "DELIVERED",
};

export default function VendorDashboard() {
  const { user } = useContext(AuthContext);
  const [provider, setProvider] = useState(null);
  const [loadingProvider, setLoadingProvider] = useState(true);
  const [activeTab, setActiveTab] = useState("orders");

  // Onboarding form
  const [kitchenName, setKitchenName] = useState("");
  const [description, setDescription] = useState("");
  const [contactPhone, setContactPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [serviceAreas, setServiceAreas] = useState("");
  const [creatingProvider, setCreatingProvider] = useState(false);

  // Operational data
  const [orders, setOrders] = useState([]);
  const [meals, setMeals] = useState([]);
  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  // Meal form
  const [mealName, setMealName] = useState("");
  const [mealDesc, setMealDesc] = useState("");
  const [mealCategory, setMealCategory] = useState("Thali");
  const [mealType, setMealType] = useState("LUNCH");
  const [dietaryType, setDietaryType] = useState("VEG");
  const [mealPrice, setMealPrice] = useState("");
  const [mealCalories, setMealCalories] = useState("");
  const [creatingMeal, setCreatingMeal] = useState(false);

  // Plan form
  const [planName, setPlanName] = useState("");
  const [planDesc, setPlanDesc] = useState("");
  const [planMealType, setPlanMealType] = useState("LUNCH");
  const [planDuration, setPlanDuration] = useState("30");
  const [planMealsPerDay, setPlanMealsPerDay] = useState("1");
  const [planPrice, setPlanPrice] = useState("");
  const [creatingPlan, setCreatingPlan] = useState(false);

  const loadOperationalData = useCallback(async (providerId) => {
    try {
      const [ordersRes, mealsRes, plansRes, subsRes] = await Promise.all([
        vendorService.getProviderOrders(providerId),
        customerService.getProviderMeals(providerId),
        customerService.getProviderPlans(providerId),
        vendorService.getProviderSubscriptions(providerId),
      ]);
      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      setMeals(Array.isArray(mealsRes.data) ? mealsRes.data : []);
      setPlans(Array.isArray(plansRes.data) ? plansRes.data : []);
      setSubscriptions(Array.isArray(subsRes.data) ? subsRes.data : []);
    } catch (err) {
      toast.error(err?.message || "Failed to load kitchen operations");
    }
  }, []);

  const fetchMyProvider = useCallback(async () => {
    try {
      setLoadingProvider(true);
      const res = await vendorService.getMyProvider();
      setProvider(res.data);
      if (res.data?.id) {
        await loadOperationalData(res.data.id);
      }
    } catch (err) {
      if (err?.status === 404) {
        setProvider(null);
      } else {
        toast.error(err?.message || "Failed to load vendor kitchen");
      }
    } finally {
      setLoadingProvider(false);
    }
  }, [loadOperationalData]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await vendorService.getMyProvider();
        if (!active) return;
        setProvider(res.data);
        if (res.data?.id) {
          await loadOperationalData(res.data.id);
        }
      } catch (err) {
        if (!active) return;
        if (err?.status === 404) {
          setProvider(null);
        } else {
          toast.error(err?.message || "Failed to load vendor kitchen");
        }
      } finally {
        if (active) setLoadingProvider(false);
      }
    }
    load();
    return () => { active = false; };
  }, [loadOperationalData]);

  const handleCreateProvider = async (e) => {
    e.preventDefault();
    try {
      setCreatingProvider(true);
      const res = await vendorService.createProvider({
        kitchenName,
        description,
        contactPhone,
        contactEmail: user?.email,
        address,
        city,
        pincode,
        serviceAreas,
      });
      setProvider(res.data);
      toast.success("Kitchen registered! Pending admin approval.");
      await loadOperationalData(res.data.id);
    } catch (err) {
      toast.error(err?.message || "Failed to register kitchen");
    } finally {
      setCreatingProvider(false);
    }
  };

  const handleCreateMeal = async (e) => {
    e.preventDefault();
    if (!provider?.id) return;
    try {
      setCreatingMeal(true);
      await vendorService.createMeal(provider.id, {
        name: mealName,
        description: mealDesc,
        category: mealCategory,
        mealType,
        dietaryType,
        price: Number(mealPrice),
        calories: mealCalories ? Number(mealCalories) : undefined,
        isAvailable: true,
      });
      toast.success("Meal added to menu");
      setMealName("");
      setMealDesc("");
      setMealPrice("");
      setMealCalories("");
      await loadOperationalData(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to create meal");
    } finally {
      setCreatingMeal(false);
    }
  };

  const handleToggleMeal = async (meal) => {
    try {
      await vendorService.updateMealAvailability(provider.id, meal.id, !meal.isAvailable);
      toast.success("Meal availability updated");
      await loadOperationalData(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to update meal");
    }
  };

  const handleDeleteMeal = async (mealId) => {
    if (!window.confirm("Delete this meal from your menu?")) return;
    try {
      await vendorService.deleteMeal(provider.id, mealId);
      toast.success("Meal deleted");
      await loadOperationalData(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to delete meal");
    }
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    if (!provider?.id) return;
    try {
      setCreatingPlan(true);
      await vendorService.createPlan(provider.id, {
        name: planName,
        description: planDesc,
        mealType: planMealType,
        durationDays: Number(planDuration),
        mealsPerDay: planMealType === "BOTH" ? Number(planMealsPerDay) : 1,
        price: Number(planPrice),
        isActive: true,
      });
      toast.success("Subscription plan created");
      setPlanName("");
      setPlanDesc("");
      setPlanPrice("");
      await loadOperationalData(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to create plan");
    } finally {
      setCreatingPlan(false);
    }
  };

  const handleAdvanceOrder = async (orderId, nextStatus) => {
    try {
      await vendorService.updateOrderStatus(orderId, nextStatus);
      toast.success(`Order updated to ${nextStatus}`);
      await loadOperationalData(provider.id);
    } catch (err) {
      toast.error(err?.message || "Failed to update order status");
    }
  };

  if (loadingProvider) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold uppercase text-orange-700">
          Vendor Onboarding
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-stone-950">Register Your Kitchen</h1>
        <p className="mt-1 text-sm text-stone-500">
          Set up your kitchen profile to start publishing meals and subscription plans.
        </p>

        <form onSubmit={handleCreateProvider} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Kitchen Name *"
            value={kitchenName}
            onChange={(e) => setKitchenName(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500 sm:col-span-2"
            required
          />
          <textarea
            placeholder="Kitchen Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500 sm:col-span-2"
          />
          <input
            type="text"
            placeholder="Contact Phone (10-digit) *"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500"
            required
          />
          <input
            type="text"
            placeholder="City *"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500"
            required
          />
          <input
            type="text"
            placeholder="Street Address *"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500"
            required
          />
          <input
            type="text"
            placeholder="6-digit Pincode *"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500"
            required
          />
          <input
            type="text"
            placeholder="Service Areas (e.g., Baner, Aundh)"
            value={serviceAreas}
            onChange={(e) => setServiceAreas(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-orange-500 sm:col-span-2"
          />
          <button
            type="submit"
            disabled={creatingProvider}
            className="sm:col-span-2 rounded-full bg-orange-600 py-3 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
          >
            {creatingProvider ? "Submitting..." : "Submit Kitchen for Approval"}
          </button>
        </form>
      </div>
    );
  }

  const orderRevenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const subRevenue = subscriptions
    .filter((s) => s.status !== "CANCELLED")
    .reduce((sum, s) => sum + Number(s.planPrice || 0), 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full px-3 py-0.5 text-xs font-extrabold uppercase ${
                provider.approvalStatus === "APPROVED"
                  ? "bg-green-100 text-green-700"
                  : provider.approvalStatus === "REJECTED"
                  ? "bg-red-100 text-red-700"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {provider.approvalStatus}
            </span>
            <span className="text-xs font-bold text-stone-500">{provider.city}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-stone-950">{provider.kitchenName}</h1>
          <p className="text-sm text-stone-500">
            Lunch cutoff: {provider.lunchCutoffTime} • Dinner cutoff: {provider.dinnerCutoffTime}
          </p>
          {provider.rejectionReason && (
            <p className="mt-2 text-xs font-bold text-red-600">
              Rejection reason: {provider.rejectionReason}
            </p>
          )}
        </div>

        <button
          onClick={async () => {
            await vendorService.updateProviderStatus(provider.id, !provider.active);
            await fetchMyProvider();
          }}
          className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition ${
            provider.active
              ? "bg-green-100 text-green-800 hover:bg-green-200"
              : "bg-stone-200 text-stone-700 hover:bg-stone-300"
          }`}
        >
          {provider.active ? "Kitchen Online (Click to Pause)" : "Kitchen Offline (Click to Activate)"}
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Orders", value: orders.length, Icon: FiPackage, color: "bg-orange-50 text-orange-600" },
          { label: "Menu Items", value: meals.length, Icon: FiList, color: "bg-blue-50 text-blue-600" },
          { label: "Active Subscriptions", value: subscriptions.filter((s) => s.status === "ACTIVE").length, Icon: FiUsers, color: "bg-green-50 text-green-600" },
          { label: "Total Revenue", value: `₹${(orderRevenue + subRevenue).toLocaleString()}`, Icon: FiDollarSign, color: "bg-purple-50 text-purple-600" },
        ].map(({ label, value, Icon, color }) => (
          <div key={label} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
            <span className={`grid h-11 w-11 place-items-center rounded-2xl ${color}`}>
              <Icon size={20} />
            </span>
            <p className="mt-3 text-xs font-bold uppercase tracking-wider text-stone-500">{label}</p>
            <strong className="mt-1 block text-2xl font-extrabold text-stone-950">{value}</strong>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3">
        {[
          { id: "orders", label: `Orders (${orders.length})` },
          { id: "meals", label: `Menu Meals (${meals.length})` },
          { id: "plans", label: `Subscription Plans (${plans.length})` },
          { id: "subscriptions", label: `Customer Subscriptions (${subscriptions.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              activeTab === tab.id
                ? "bg-orange-600 text-white"
                : "bg-white text-stone-600 border border-stone-200 hover:border-orange-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "orders" && (
        <div className="grid gap-4">
          {orders.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
              No incoming orders yet.
            </div>
          ) : (
            orders.map((order) => {
              const nextStatus = NEXT_ORDER_STATUS[order.status];
              return (
                <div key={order.id} className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-orange-700 text-sm">{order.orderNumber}</span>
                      <span className="rounded-full bg-stone-100 px-3 py-0.5 text-xs font-bold text-stone-700">
                        {order.status}
                      </span>
                    </div>
                    <h3 className="mt-1 font-bold text-stone-900">
                      {order.mealName} × {order.quantity} — {order.customerName}
                    </h3>
                    <p className="text-xs text-stone-500">
                      {order.orderDate} ({order.mealSession}) • {order.deliveryAddress}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <strong className="text-lg font-extrabold text-stone-950">₹{order.totalAmount}</strong>
                    {nextStatus && (
                      <button
                        onClick={() => handleAdvanceOrder(order.id, nextStatus)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:bg-orange-700"
                      >
                        <FiCheckCircle /> Mark {nextStatus.replaceAll("_", " ")}
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === "meals" && (
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleCreateMeal} className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4 h-fit">
            <h2 className="text-xl font-extrabold text-stone-950 flex items-center gap-2">
              <FiPlusCircle className="text-orange-600" /> Add New Meal
            </h2>
            <input
              type="text"
              placeholder="Meal Name *"
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              required
            />
            <textarea
              placeholder="Description"
              value={mealDesc}
              onChange={(e) => setMealDesc(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Category *"
                value={mealCategory}
                onChange={(e) => setMealCategory(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
              <select
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="LUNCH">Lunch</option>
                <option value="DINNER">Dinner</option>
                <option value="BOTH">Both</option>
              </select>
              <select
                value={dietaryType}
                onChange={(e) => setDietaryType(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="VEG">Veg</option>
                <option value="JAIN">Jain</option>
                <option value="VEGAN">Vegan</option>
                <option value="NON_VEG">Non-Veg</option>
              </select>
              <input
                type="number"
                min="1"
                step="0.01"
                placeholder="Price (₹) *"
                value={mealPrice}
                onChange={(e) => setMealPrice(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
            </div>
            <input
              type="number"
              min="50"
              placeholder="Calories (optional)"
              value={mealCalories}
              onChange={(e) => setMealCalories(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              disabled={creatingMeal}
              className="w-full rounded-full bg-orange-600 py-2.5 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
            >
              {creatingMeal ? "Adding..." : "Add Meal"}
            </button>
          </form>

          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{meal.name}</span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold text-stone-600">
                      {meal.mealType} • {meal.dietaryType}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">{meal.description}</p>
                  <strong className="text-sm text-orange-700 mt-1 block">₹{meal.price}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleMeal(meal)}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      meal.isAvailable ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {meal.isAvailable ? "Available" : "Unavailable"}
                  </button>
                  <button
                    onClick={() => handleDeleteMeal(meal.id)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                    title="Delete meal"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "plans" && (
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={handleCreatePlan} className="rounded-3xl border border-stone-200 bg-white p-6 space-y-4 h-fit">
            <h2 className="text-xl font-extrabold text-stone-950 flex items-center gap-2">
              <FiPlusCircle className="text-orange-600" /> Create Subscription Plan
            </h2>
            <input
              type="text"
              placeholder="Plan Name *"
              value={planName}
              onChange={(e) => setPlanName(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              required
            />
            <textarea
              placeholder="Description"
              value={planDesc}
              onChange={(e) => setPlanDesc(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={planMealType}
                onChange={(e) => setPlanMealType(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
              >
                <option value="LUNCH">Lunch</option>
                <option value="DINNER">Dinner</option>
                <option value="BOTH">Both (Lunch & Dinner)</option>
              </select>
              <input
                type="number"
                min="1"
                placeholder="Duration (Days) *"
                value={planDuration}
                onChange={(e) => setPlanDuration(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
              {planMealType === "BOTH" && (
                <select
                  value={planMealsPerDay}
                  onChange={(e) => setPlanMealsPerDay(e.target.value)}
                  className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                >
                  <option value="1">1 Meal/Day</option>
                  <option value="2">2 Meals/Day</option>
                </select>
              )}
              <input
                type="number"
                min="1"
                step="0.01"
                placeholder="Price (₹) *"
                value={planPrice}
                onChange={(e) => setPlanPrice(e.target.value)}
                className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={creatingPlan}
              className="w-full rounded-full bg-orange-600 py-2.5 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
            >
              {creatingPlan ? "Creating..." : "Create Plan"}
            </button>
          </form>

          <div className="space-y-3">
            {plans.map((plan) => (
              <div key={plan.id} className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-stone-900">{plan.name}</h3>
                  <p className="text-xs text-stone-500">
                    {plan.durationDays} days • {plan.mealType} • {plan.mealsPerDay} meal/day
                  </p>
                  <strong className="text-sm text-orange-700 mt-1 block">₹{plan.price}</strong>
                </div>
                <button
                  onClick={async () => {
                    await vendorService.updatePlanStatus(provider.id, plan.id, !plan.isActive);
                    await loadOperationalData(provider.id);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    plan.isActive ? "bg-green-100 text-green-700" : "bg-stone-200 text-stone-600"
                  }`}
                >
                  {plan.isActive ? "Active" : "Inactive"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "subscriptions" && (
        <div className="grid gap-4">
          {subscriptions.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
              No customer subscriptions yet.
            </div>
          ) : (
            subscriptions.map((sub) => (
              <div key={sub.id} className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">{sub.customerName}</span>
                    <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700">
                      {sub.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">
                    {sub.planName} ({sub.mealType}) • {sub.startDate} to {sub.endDate} • {sub.remainingMealDays} days left
                  </p>
                </div>
                <strong className="text-lg font-extrabold text-stone-950">₹{sub.planPrice}</strong>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
