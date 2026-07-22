// import { useState, useEffect, useContext } from "react";
// import { FiDollarSign, FiPackage, FiTruck, FiUsers, FiPlusCircle, FiList, FiTrendingUp, FiCheckCircle } from "react-icons/fi";
// import { toast } from "react-hot-toast";
// import { vendorService } from "../../services/vendorService";
// import { customerService } from "../../services/customerService";
// import { AuthContext } from "../../context/AuthContext";

// function VendorDashboard() {
//   const { user } = useContext(AuthContext);
//   const [provider, setProvider] = useState(null);
//   const [loadingProvider, setLoadingProvider] = useState(true);

//   // Form states for onboarding
//   const [orgName, setOrgName] = useState("");
//   const [description, setDescription] = useState("");
//   const [creatingProvider, setCreatingProvider] = useState(false);

//   // Tab state: "orders" | "menu" | "plans" | "subscriptions"
//   const [activeTab, setActiveTab] = useState("orders");

//   // Operational states
//   const [orders, setOrders] = useState([]);
//   const [meals, setMeals] = useState([]);
//   const [plans, setPlans] = useState([]);
//   const [subscriptions, setSubscriptions] = useState([]);
//   const [loadingData, setLoadingData] = useState(false);

//   // Create Meal Form State
//   const [mealName, setMealName] = useState("");
//   const [mealTitle, setMealTitle] = useState("");
//   const [mealDesc, setMealDesc] = useState("");
//   const [mealType, setMealType] = useState("LUNCH"); // BREAKFAST, LUNCH, DINNER
//   const [mealPrice, setMealPrice] = useState("");
//   const [mealCalories, setMealCalories] = useState("");
//   const [mealImage, setMealImage] = useState("");
//   const [creatingMeal, setCreatingMeal] = useState(false);

//   // Create Plan Form State
//   const [planName, setPlanName] = useState("");
//   const [planMealType, setPlanMealType] = useState("LUNCH");
//   const [planPrice, setPlanPrice] = useState("");
//   const [planDuration, setPlanDuration] = useState("30");
//   const [planDesc, setPlanDesc] = useState("");
//   const [creatingPlan, setCreatingPlan] = useState(false);

//   // Fetch provider record associated with the user
//   const fetchProviderRecord = async () => {
//     try {
//       setLoadingProvider(true);
//       const res = await vendorService.getProviders();
//       const myProvider = res.data.find((p) => p.userId === user.id);
//       if (myProvider) {
//         setProvider(myProvider);
//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to check merchant onboarding status");
//     } finally {
//       setLoadingProvider(false);
//     }
//   };

//   useEffect(() => {
//     if (user?.id) {
//       fetchProviderRecord();
//     }
//   }, [user]);

//   // Load operational data when provider is set
//   const loadOperationalData = async () => {
//     if (!provider?.id) return;
//     try {
//       setLoadingData(true);
//       // Fetch orders
//       const ordersRes = await vendorService.getProviderOrders(provider.id);
//       setOrders(ordersRes.data || []);

//       // Fetch subscriptions
//       const subsRes = await vendorService.getProviderSubscriptions(provider.id);
//       setSubscriptions(subsRes.data || []);

//       // Fetch meals
//       const mealsRes = await customerService.getProviderMeals(provider.id);
//       setMeals(mealsRes.data || []);

//       // Fetch plans
//       const plansRes = await customerService.getProviderPlans(provider.id);
//       setPlans(plansRes.data || []);
//     } catch (err) {
//       console.error(err);
//       toast.error("Failed to load operations data");
//     } finally {
//       setLoadingData(false);
//     }
//   };

//   useEffect(() => {
//     if (provider?.id) {
//       loadOperationalData();
//     }
//   }, [provider]);

//   // Handle provider onboarding submission
//   const handleOnboardSubmit = async (e) => {
//     e.preventDefault();
//     if (!orgName || !description) {
//       toast.error("Please fill in all fields");
//       return;
//     }
//     setCreatingProvider(true);
//     try {
//       const response = await vendorService.createProvider({
//         userId: user.id,
//         orgName,
//         ownerName: user.name,
//         description,
//       });
//       setProvider(response.data);
//       toast.success("Welcome aboard! Your kitchen is now online.");
//     } catch (err) {
//       console.error(err);
//       toast.error(err.message || "Failed to onboard kitchen");
//     } finally {
//       setCreatingProvider(false);
//     }
//   };

//   // Handle order status transition
//   const handleUpdateStatus = async (orderId, newStatus) => {
//     try {
//       const description = `Order status updated to ${newStatus}`;
//       await vendorService.updateOrderStatus(orderId, { status: newStatus, description });
//       toast.success(`Order marked as ${newStatus}`);
//       loadOperationalData();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.message || "Failed to update order status");
//     }
//   };

//   // Handle Create Meal
//   const handleCreateMeal = async (e) => {
//     e.preventDefault();
//     if (!mealName || !mealPrice) {
//       toast.error("Meal name and price are required");
//       return;
//     }
//     setCreatingMeal(true);
//     try {
//       const payload = {
//         name: mealName,
//         title: mealTitle || undefined,
//         description: mealDesc || undefined,
//         mealType,
//         price: Number(mealPrice),
//         totalCalories: mealCalories ? Number(mealCalories) : undefined,
//         imageUrl: mealImage || undefined,
//       };
//       await vendorService.createMeal(provider.id, payload);
//       toast.success("New meal added to catalog!");
//       // Reset form
//       setMealName("");
//       setMealTitle("");
//       setMealDesc("");
//       setMealPrice("");
//       setMealCalories("");
//       setMealImage("");
//       loadOperationalData();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.message || "Failed to create meal");
//     } finally {
//       setCreatingMeal(false);
//     }
//   };

//   // Handle Create Plan
//   const handleCreatePlan = async (e) => {
//     e.preventDefault();
//     if (!planName || !planPrice || !planDuration) {
//       toast.error("Plan name, price and duration are required");
//       return;
//     }
//     setCreatingPlan(true);
//     try {
//       const payload = {
//         name: planName,
//         mealType: planMealType,
//         price: Number(planPrice),
//         durationDays: Number(planDuration),
//         description: planDesc || undefined,
//       };
//       await vendorService.createPlan(provider.id, payload);
//       toast.success("New subscription plan activated!");
//       // Reset form
//       setPlanName("");
//       setPlanPrice("");
//       setPlanDesc("");
//       loadOperationalData();
//     } catch (err) {
//       console.error(err);
//       toast.error(err.message || "Failed to create plan");
//     } finally {
//       setCreatingPlan(false);
//     }
//   };

//   if (loadingProvider) {
//     return (
//       <div className="grid min-h-[60vh] place-items-center">
//         <div className="text-center">
//           <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
//           <p className="mt-4 font-bold text-stone-700">Loading merchant status...</p>
//         </div>
//       </div>
//     );
//   }

//   // ONBOARDING SCREEN
//   if (!provider) {
//     return (
//       <div className="mx-auto max-w-2xl px-4 py-8">
//         <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-xl">
//           <span className="rounded-full bg-green-100 text-green-800 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
//             Vendor Portal
//           </span>
//           <h1 className="mt-4 text-3xl font-extrabold text-stone-950">Onboard Your Home Kitchen</h1>
//           <p className="mt-2 text-stone-600">
//             Tell us about your kitchen, thali, or catering center so customer users can find you and subscribe to your meals.
//           </p>

//           <form onSubmit={handleOnboardSubmit} className="mt-8 space-y-6">
//             <label className="grid gap-2 text-sm font-bold text-stone-700">
//               Kitchen / Organization Name
//               <input
//                 type="text"
//                 value={orgName}
//                 onChange={(e) => setOrgName(e.target.value)}
//                 className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-green-500"
//                 placeholder="e.g. Aai's Kitchen, Healthy Handi"
//                 required
//               />
//             </label>

//             <label className="grid gap-2 text-sm font-bold text-stone-700">
//               Kitchen Description
//               <textarea
//                 value={description}
//                 onChange={(e) => setDescription(e.target.value)}
//                 rows={4}
//                 className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-green-500"
//                 placeholder="Tell users what makes your food special (e.g. homemade, organic ingredients, spice levels)..."
//                 required
//               />
//             </label>

//             <button
//               type="submit"
//               disabled={creatingProvider}
//               className={`w-full rounded-full bg-green-700 px-6 py-3.5 font-bold text-white transition ${
//                 creatingProvider ? "opacity-70 cursor-not-allowed" : "hover:bg-green-800"
//               }`}
//             >
//               {creatingProvider ? "Launching..." : "Launch Kitchen Online"}
//             </button>
//           </form>
//         </div>
//       </div>
//     );
//   }

//   // CALCULATE STATS
//   const totalRevenue = orders
//     .filter((o) => o.status === "DELIVERED")
//     .reduce((sum, o) => sum + Number(o.totalAmount), 0);
//   const pendingOrdersCount = orders.filter(
//     (o) => o.status !== "DELIVERED" && o.status !== "CANCELLED"
//   ).length;

//   return (
//     <div className="space-y-8">
//       {/* Top Welcome Header */}
//       <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
//         <div>
//           <span className="rounded-full bg-green-150 text-green-800 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider">
//             Vendor Operations
//           </span>
//           <h1 className="mt-2 text-3xl font-extrabold text-stone-950">{provider.orgName}</h1>
//           <p className="mt-1 text-stone-600">Managed by {provider.ownerName} • Kitchen is online</p>
//         </div>
//         <button
//           onClick={loadOperationalData}
//           className="rounded-full border border-stone-300 bg-white hover:bg-stone-50 px-5 py-2.5 text-sm font-bold text-stone-700 transition"
//         >
//           Refresh Sync
//         </button>
//       </div>

//       {/* Metric Cards */}
//       <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         {[
//           { label: "Today's Orders", value: orders.length, subText: "One-time lunches", Icon: FiPackage, color: "text-green-700 bg-green-50" },
//           { label: "Active Subscribers", value: subscriptions.length, subText: "Recurring meals", Icon: FiUsers, color: "text-blue-700 bg-blue-50" },
//           { label: "Pending Prep & Dispatch", value: pendingOrdersCount, subText: "Awaiting delivery", Icon: FiTruck, color: "text-amber-700 bg-amber-50" },
//           { label: "Estimated Payout due", value: `₹${totalRevenue}`, subText: "Delivered earnings", Icon: FiDollarSign, color: "text-purple-700 bg-purple-50" }
//         ].map(({ label, value, subText, Icon, color }) => (
//           <div key={label} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
//             <span className={`grid h-12 w-12 place-items-center rounded-2xl ${color}`}>
//               <Icon size={24} />
//             </span>
//             <p className="mt-4 text-xs font-bold text-stone-500 uppercase tracking-wider">{label}</p>
//             <strong className="mt-1 block text-2xl text-stone-950">{value}</strong>
//             <span className="text-xs text-stone-400 font-bold block mt-1">{subText}</span>
//           </div>
//         ))}
//       </div>

//       {/* Tabs Selector */}
//       <div className="border-b border-stone-200">
//         <div className="flex gap-6">
//           {[
//             { id: "orders", label: `Incoming Orders (${orders.length})` },
//             { id: "menu", label: "Manage Menu" },
//             { id: "plans", label: "Manage Subscription Plans" },
//             { id: "subscriptions", label: "Subscribers List" }
//           ].map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`pb-4 text-sm font-extrabold border-b-2 transition ${
//                 activeTab === tab.id
//                   ? "border-green-700 text-green-700"
//                   : "border-transparent text-stone-500 hover:text-stone-700"
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Tab Contents */}
//       {loadingData ? (
//         <div className="text-center py-12">
//           <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-stone-200 border-t-green-600" />
//           <p className="mt-3 text-stone-500 font-semibold text-sm">Syncing operational data...</p>
//         </div>
//       ) : (
//         <div className="space-y-6">
//           {/* ORDERS TAB */}
//           {activeTab === "orders" && (
//             <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-extrabold mb-4">Live Order Preparation Queue</h2>
//               {orders.length === 0 ? (
//                 <div className="py-12 text-center text-stone-500">
//                   <FiPackage className="mx-auto text-stone-300 mb-3" size={32} />
//                   No orders have been received yet today.
//                 </div>
//               ) : (
//                 <div className="grid gap-4">
//                   {orders.map((order) => (
//                     <div key={order.id} className="rounded-2xl border border-stone-200 p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition hover:border-green-200">
//                       <div>
//                         <div className="flex items-center gap-2.5">
//                           <span className="font-extrabold text-stone-900 text-base">Order ORD-{order.id}</span>
//                           <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
//                             order.status === "DELIVERED"
//                               ? "bg-green-100 text-green-800"
//                               : order.status === "CANCELLED"
//                                 ? "bg-red-100 text-red-800"
//                                 : "bg-orange-100 text-orange-800"
//                           }`}>
//                             {order.status}
//                           </span>
//                         </div>
//                         <p className="text-xs text-stone-500 font-bold mt-1">Customer ID: #{order.customerId} • Name: {order.customerName || "Customer"}</p>
                        
//                         {/* Order line items details */}
//                         <div className="mt-3 bg-stone-50 rounded-xl p-3 border border-stone-150 max-w-md">
//                           <p className="text-[10px] font-extrabold uppercase text-stone-400 mb-1">Ordered Items</p>
//                           <div className="space-y-1">
//                             {order.items?.map(item => (
//                               <div key={item.mealId} className="flex justify-between text-xs text-stone-700 font-semibold">
//                                 <span>{item.mealName} <span className="text-stone-400">x{item.quantity}</span></span>
//                                 <span>₹{item.total}</span>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       </div>

//                       <div className="flex flex-col items-end gap-3 shrink-0">
//                         <strong className="text-lg text-stone-950">₹{order.totalAmount}</strong>
                        
//                         {/* Order Action Buttons */}
//                         <div className="flex gap-2">
//                           {order.status === "PLACED" && (
//                             <button
//                               onClick={() => handleUpdateStatus(order.id, "CONFIRMED")}
//                               className="rounded-xl bg-green-700 text-white hover:bg-green-800 px-4 py-2 text-xs font-bold transition"
//                             >
//                               Confirm Order
//                             </button>
//                           )}
//                           {order.status === "CONFIRMED" && (
//                             <button
//                               onClick={() => handleUpdateStatus(order.id, "PREPARING")}
//                               className="rounded-xl bg-amber-600 text-white hover:bg-amber-700 px-4 py-2 text-xs font-bold transition"
//                             >
//                               Start Preparing
//                             </button>
//                           )}
//                           {order.status === "PREPARING" && (
//                             <button
//                               onClick={() => handleUpdateStatus(order.id, "OUT_FOR_DELIVERY")}
//                               className="rounded-xl bg-orange-600 text-white hover:bg-orange-700 px-4 py-2 text-xs font-bold transition"
//                             >
//                               Out for Delivery
//                             </button>
//                           )}
//                           {order.status === "OUT_FOR_DELIVERY" && (
//                             <button
//                               onClick={() => handleUpdateStatus(order.id, "DELIVERED")}
//                               className="rounded-xl bg-green-700 text-white hover:bg-green-800 px-4 py-2 text-xs font-bold transition"
//                             >
//                               Mark Delivered
//                             </button>
//                           )}
//                           {order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
//                             <button
//                               onClick={() => handleUpdateStatus(order.id, "CANCELLED")}
//                               className="rounded-xl border border-red-200 text-red-600 hover:bg-red-50 px-3 py-2 text-xs font-bold transition"
//                             >
//                               Cancel
//                             </button>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </section>
//           )}

//           {/* MENU TAB */}
//           {activeTab === "menu" && (
//             <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
//               {/* Add Meal Form */}
//               <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm h-fit">
//                 <h2 className="text-xl font-extrabold mb-4 flex items-center gap-1.5 text-stone-900">
//                   <FiPlusCircle className="text-green-700" /> Add New Meal
//                 </h2>
//                 <form onSubmit={handleCreateMeal} className="space-y-4">
//                   <div className="grid gap-4 sm:grid-cols-2">
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Meal Name
//                       <input
//                         type="text"
//                         value={mealName}
//                         onChange={(e) => setMealName(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. Special Veg Thali"
//                         required
//                       />
//                     </label>
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Meal Type
//                       <select
//                         value={mealType}
//                         onChange={(e) => setMealType(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500 bg-white"
//                       >
//                         <option value="BREAKFAST">BREAKFAST</option>
//                         <option value="LUNCH">LUNCH</option>
//                         <option value="DINNER">DINNER</option>
//                       </select>
//                     </label>
//                   </div>

//                   <div className="grid gap-4 sm:grid-cols-2">
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Price (₹)
//                       <input
//                         type="number"
//                         value={mealPrice}
//                         onChange={(e) => setMealPrice(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. 120"
//                         required
//                       />
//                     </label>
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Calories (kcal)
//                       <input
//                         type="number"
//                         value={mealCalories}
//                         onChange={(e) => setMealCalories(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. 650"
//                       />
//                     </label>
//                   </div>

//                   <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                     Image URL
//                     <input
//                       type="text"
//                       value={mealImage}
//                       onChange={(e) => setMealImage(e.target.value)}
//                       className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                       placeholder="https://images.unsplash.com/..."
//                     />
//                   </label>

//                   <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                     Dish Description
//                     <textarea
//                       value={mealDesc}
//                       onChange={(e) => setMealDesc(e.target.value)}
//                       rows={3}
//                       className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                       placeholder="2 rotis, paneer sabzi, rice, salad..."
//                     />
//                   </label>

//                   <button
//                     type="submit"
//                     disabled={creatingMeal}
//                     className="w-full rounded-xl bg-green-700 text-white hover:bg-green-800 py-2.5 font-bold transition text-sm"
//                   >
//                     {creatingMeal ? "Adding..." : "Add to Menu"}
//                   </button>
//                 </form>
//               </section>

//               {/* Meal Catalog List */}
//               <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//                 <h2 className="text-xl font-extrabold mb-4 flex items-center gap-1.5">
//                   <FiList className="text-green-700" /> Active Menu Catalog ({meals.length})
//                 </h2>
//                 {meals.length === 0 ? (
//                   <p className="text-stone-500 text-sm text-center py-12 border border-dashed border-stone-200 rounded-2xl">Your meal catalog is currently empty.</p>
//                 ) : (
//                   <div className="grid gap-3">
//                     {meals.map((meal) => (
//                       <div key={meal.id} className="flex justify-between items-center border border-stone-200 rounded-2xl p-4 transition hover:border-green-200">
//                         <div>
//                           <strong className="block text-stone-900 text-sm">{meal.name}</strong>
//                           <span className="text-[10px] text-stone-400 font-extrabold tracking-wide uppercase">{meal.mealType} • {meal.totalCalories || "N/A"} kcal</span>
//                           {meal.description && <p className="text-xs text-stone-500 mt-1">{meal.description}</p>}
//                         </div>
//                         <strong className="text-green-800 text-base shrink-0">₹{meal.price}</strong>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </section>
//             </div>
//           )}

//           {/* PLANS TAB */}
//           {activeTab === "plans" && (
//             <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
//               {/* Add Plan Form */}
//               <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm h-fit">
//                 <h2 className="text-xl font-extrabold mb-4 flex items-center gap-1.5 text-stone-900">
//                   <FiPlusCircle className="text-green-700" /> Create Subscription Plan
//                 </h2>
//                 <form onSubmit={handleCreatePlan} className="space-y-4">
//                   <div className="grid gap-4 sm:grid-cols-2">
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Plan Name
//                       <input
//                         type="text"
//                         value={planName}
//                         onChange={(e) => setPlanName(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. Monthly Lunch"
//                         required
//                       />
//                     </label>
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Meal Type
//                       <select
//                         value={planMealType}
//                         onChange={(e) => setPlanMealType(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500 bg-white"
//                       >
//                         <option value="BREAKFAST">BREAKFAST</option>
//                         <option value="LUNCH">LUNCH</option>
//                         <option value="DINNER">DINNER</option>
//                       </select>
//                     </label>
//                   </div>

//                   <div className="grid gap-4 sm:grid-cols-2">
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Price (₹)
//                       <input
//                         type="number"
//                         value={planPrice}
//                         onChange={(e) => setPlanPrice(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. 3000"
//                         required
//                       />
//                     </label>
//                     <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                       Duration (Days)
//                       <input
//                         type="number"
//                         value={planDuration}
//                         onChange={(e) => setPlanDuration(e.target.value)}
//                         className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                         placeholder="e.g. 30"
//                         required
//                       />
//                     </label>
//                   </div>

//                   <label className="grid gap-1.5 text-xs font-bold text-stone-700">
//                     Plan Description
//                     <textarea
//                       value={planDesc}
//                       onChange={(e) => setPlanDesc(e.target.value)}
//                       rows={3}
//                       className="rounded-xl border border-stone-300 px-3 py-2 outline-none focus:border-green-500"
//                       placeholder="Details of the monthly subscription package (e.g. Pause options, Sunday holidays)..."
//                     />
//                   </label>

//                   <button
//                     type="submit"
//                     disabled={creatingPlan}
//                     className="w-full rounded-xl bg-green-700 text-white hover:bg-green-800 py-2.5 font-bold transition text-sm"
//                   >
//                     {creatingPlan ? "Activating..." : "Activate Plan"}
//                   </button>
//                 </form>
//               </section>

//               {/* Active Plan List */}
//               <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//                 <h2 className="text-xl font-extrabold mb-4 flex items-center gap-1.5">
//                   <FiList className="text-green-700" /> Active Subscription Plans ({plans.length})
//                 </h2>
//                 {plans.length === 0 ? (
//                   <p className="text-stone-500 text-sm text-center py-12 border border-dashed border-stone-200 rounded-2xl">No plans have been created yet.</p>
//                 ) : (
//                   <div className="grid gap-4 sm:grid-cols-2">
//                     {plans.map((plan) => (
//                       <div key={plan.id} className="border-2 border-stone-200 rounded-2xl p-4 flex flex-col justify-between transition hover:border-green-400 relative">
//                         <span className="absolute top-3 right-3 text-[9px] font-extrabold text-green-700 bg-green-50 px-2 py-0.5 rounded uppercase tracking-wider">
//                           {plan.mealType}
//                         </span>
//                         <div>
//                           <strong className="block text-stone-900 text-base">{plan.name}</strong>
//                           <p className="text-xs text-stone-500 mt-2">{plan.description}</p>
//                         </div>
//                         <div className="flex justify-between items-end border-t border-stone-100 pt-2.5 mt-4">
//                           <span className="text-xs font-bold text-stone-400">{plan.durationDays} days</span>
//                           <strong className="text-green-800 text-lg">₹{plan.price}</strong>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </section>
//             </div>
//           )}

//           {/* SUBSCRIBERS TAB */}
//           {activeTab === "subscriptions" && (
//             <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//               <h2 className="text-xl font-extrabold mb-4">Active Subscriber Ledger</h2>
//               {subscriptions.length === 0 ? (
//                 <div className="py-12 text-center text-stone-500">
//                   <FiUsers className="mx-auto text-stone-300 mb-3" size={32} />
//                   No subscription orders have been placed yet.
//                 </div>
//               ) : (
//                 <div className="grid gap-3">
//                   {subscriptions.map((sub) => (
//                     <div key={sub.id} className="rounded-2xl border border-stone-200 p-4 bg-stone-50 flex justify-between items-center">
//                       <div>
//                         <div className="flex items-center gap-2.5">
//                           <strong className="text-stone-950 font-bold text-sm">Subscriber ID: #{sub.id}</strong>
//                           <span className="rounded-full bg-green-100 text-green-800 text-[10px] font-extrabold px-2 py-0.5 uppercase tracking-wider">
//                             {sub.status}
//                           </span>
//                         </div>
//                         <p className="text-xs text-stone-500 font-bold mt-1">Customer ID: #{sub.customerId} • Plan ID: #{sub.planId}</p>
//                         <p className="text-xs text-stone-400 font-semibold mt-0.5">Delivery Window: {sub.startDate} to {sub.endDate}</p>
//                       </div>
//                       <div className="text-right">
//                         <strong className="text-stone-900 block text-base">₹{sub.amount}</strong>
//                         <span className="text-[10px] text-green-700 font-extrabold uppercase">Paid Plan</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </section>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// export default VendorDashboard;



import {
  FiCalendar,
  FiClock,
  FiDollarSign,
  FiPackage,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiUsers,
} from "react-icons/fi";

export default function VendorDashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome */}

      <section className="rounded-3xl bg-gradient-to-r from-orange-600 to-orange-500 p-8 text-white shadow-xl">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-orange-100">

              Welcome Back 👋

            </p>

            <h1 className="mt-2 text-4xl font-black">

              Annapurna Kitchen

            </h1>

            <p className="mt-4 max-w-2xl text-orange-100">

              Here's what's happening in your kitchen today.
              Monitor orders, deliveries, revenue and customer activity
              from one place.

            </p>

          </div>

          <div className="rounded-3xl bg-white/15 p-6 backdrop-blur">

            <p className="text-sm text-orange-100">

              Today's Revenue

            </p>

            <h2 className="mt-2 text-5xl font-black">

              ₹5,480

            </h2>

            <p className="mt-2 text-orange-100">

              ↑ 18% from yesterday

            </p>

          </div>

        </div>

      </section>

      {/* Dashboard Cards */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiShoppingBag className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Today's Orders

          </p>

          <h2 className="mt-2 text-3xl font-black">

            28

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiDollarSign className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Revenue

          </p>

          <h2 className="mt-2 text-3xl font-black">

            ₹5,480

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiTruck className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            Deliveries

          </p>

          <h2 className="mt-2 text-3xl font-black">

            21

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiStar className="text-3xl text-yellow-500" />

          <p className="mt-4 text-sm text-stone-500">

            Rating

          </p>

          <h2 className="mt-2 text-3xl font-black">

            4.9

          </h2>

        </div>

      </div>

      {/* Business Overview */}

      <div className="grid gap-6 xl:grid-cols-2">

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-bold">

            Business Overview

          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">

            <div>

              <FiUsers className="text-3xl text-orange-600" />

              <p className="mt-3 text-sm text-stone-500">

                Customers

              </p>

              <h3 className="text-3xl font-black">

                248

              </h3>

            </div>

            <div>

              <FiPackage className="text-3xl text-green-600" />

              <p className="mt-3 text-sm text-stone-500">

                Active Meals

              </p>

              <h3 className="text-3xl font-black">

                24

              </h3>

            </div>

            <div>

              <FiCalendar className="text-3xl text-blue-600" />

              <p className="mt-3 text-sm text-stone-500">

                Monthly Orders

              </p>

              <h3 className="text-3xl font-black">

                894

              </h3>

            </div>

            <div>

              <FiClock className="text-3xl text-purple-600" />

              <p className="mt-3 text-sm text-stone-500">

                Avg Prep Time

              </p>

              <h3 className="text-3xl font-black">

                18 min

              </h3>

            </div>

          </div>

        </section>

        {/* Performance */}

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-bold">

            Performance

          </h2>

          <div className="mt-8 space-y-6">

            <div>

              <div className="flex justify-between">

                <span>Customer Satisfaction</span>

                <span className="font-bold">98%</span>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[98%] rounded-full bg-green-500"></div>

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>On-Time Delivery</span>

                <span className="font-bold">96%</span>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[96%] rounded-full bg-orange-500"></div>

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Kitchen Efficiency</span>

                <span className="font-bold">92%</span>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[92%] rounded-full bg-blue-500"></div>

              </div>

            </div>

          </div>

        </section>

      </div>
            {/* Recent Orders & Delivery Status */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Recent Orders */}

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold text-stone-900">

              Recent Orders

            </h2>

            <button className="text-sm font-semibold text-orange-600 hover:underline">

              View All

            </button>

          </div>

          <div className="mt-8 space-y-4">

            {[
              {
                customer: "Lokesh Gakhre",
                meal: "Veg Deluxe Thali",
                amount: "₹260",
                status: "Preparing",
              },
              {
                customer: "Rahul Sharma",
                meal: "Paneer Combo",
                amount: "₹180",
                status: "Ready",
              },
              {
                customer: "Sneha Patil",
                meal: "South Indian Combo",
                amount: "₹150",
                status: "Delivered",
              },
            ].map((order) => (

              <div
                key={order.customer}
                className="flex items-center justify-between rounded-2xl border border-stone-200 p-4"
              >

                <div>

                  <h3 className="font-bold">

                    {order.customer}

                  </h3>

                  <p className="text-sm text-stone-500">

                    {order.meal}

                  </p>

                </div>

                <div className="text-right">

                  <p className="font-bold text-green-700">

                    {order.amount}

                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Ready"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* Delivery Status */}

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <div className="flex items-center justify-between">

            <h2 className="text-2xl font-bold">

              Delivery Status

            </h2>

            <button className="text-sm font-semibold text-orange-600 hover:underline">

              View Routes

            </button>

          </div>

          <div className="mt-8 space-y-5">

            {[
              {
                partner: "Rahul Sharma",
                orders: 8,
                status: "On Route",
              },
              {
                partner: "Amit Kumar",
                orders: 6,
                status: "Delivering",
              },
              {
                partner: "Vikas Singh",
                orders: 7,
                status: "Completed",
              },
            ].map((driver) => (

              <div
                key={driver.partner}
                className="flex items-center justify-between rounded-2xl border border-stone-200 p-4"
              >

                <div>

                  <h3 className="font-bold">

                    {driver.partner}

                  </h3>

                  <p className="text-sm text-stone-500">

                    {driver.orders} Orders Assigned

                  </p>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    driver.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : driver.status === "Delivering"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >

                  {driver.status}

                </span>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* Top Meals & Customers */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Top Meals */}

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-bold">

            Top Selling Meals

          </h2>

          <div className="mt-8 space-y-5">

            {[
              ["Veg Deluxe Thali", 156],
              ["Paneer Special", 121],
              ["South Indian Combo", 98],
              ["Jain Thali", 76],
            ].map((meal) => (

              <div
                key={meal[0]}
                className="flex items-center justify-between"
              >

                <span className="font-semibold">

                  {meal[0]}

                </span>

                <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-orange-700">

                  {meal[1]} Orders

                </span>

              </div>

            ))}

          </div>

        </section>

        {/* Recent Customers */}

        <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-bold">

            Recent Customers

          </h2>

          <div className="mt-8 space-y-5">

            {[
              "Lokesh Gakhre",
              "Rahul Sharma",
              "Sneha Patil",
              "Amit Verma",
            ].map((customer) => (

              <div
                key={customer}
                className="flex items-center justify-between rounded-2xl border border-stone-200 p-4"
              >

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

                    {customer.charAt(0)}

                  </div>

                  <span className="font-semibold">

                    {customer}

                  </span>

                </div>

                <button className="rounded-xl border border-orange-300 px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-50">

                  View

                </button>

              </div>

            ))}

          </div>

        </section>

      </div>

      {/* Quick Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Quick Actions

        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <button className="rounded-2xl bg-orange-600 px-6 py-5 font-semibold text-white transition hover:bg-orange-700">

            Add Meal

          </button>

          <button className="rounded-2xl border border-stone-300 px-6 py-5 font-semibold transition hover:bg-stone-100">

            View Orders

          </button>

          <button className="rounded-2xl border border-stone-300 px-6 py-5 font-semibold transition hover:bg-stone-100">

            Manage Customers

          </button>

          <button className="rounded-2xl border border-stone-300 px-6 py-5 font-semibold transition hover:bg-stone-100">

            Earnings Report

          </button>

        </div>

      </section>
            {/* Notifications */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <h2 className="text-2xl font-bold text-stone-900">

            Recent Notifications

          </h2>

          <button className="text-sm font-semibold text-orange-600 hover:underline">

            View All

          </button>

        </div>

        <div className="mt-8 space-y-4">

          {[
            {
              title: "New Order Received",
              description: "Order #ORD-2105 has been placed.",
              time: "2 min ago",
            },
            {
              title: "Delivery Completed",
              description: "Order #ORD-2098 delivered successfully.",
              time: "15 min ago",
            },
            {
              title: "Low Inventory Alert",
              description: "Paneer Special has only 8 servings left.",
              time: "1 hour ago",
            },
            {
              title: "Weekly Payout Processed",
              description: "₹18,250 has been transferred.",
              time: "Yesterday",
            },
          ].map((item) => (

            <div
              key={item.title}
              className="flex items-start justify-between rounded-2xl border border-stone-200 p-5"
            >

              <div>

                <h3 className="font-bold text-stone-900">

                  {item.title}

                </h3>

                <p className="mt-1 text-sm text-stone-500">

                  {item.description}

                </p>

              </div>

              <span className="text-xs font-semibold text-stone-400">

                {item.time}

              </span>

            </div>

          ))}

        </div>

      </section>

      {/* Business Insights */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Business Insights

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Revenue Growth

            </p>

            <h3 className="mt-2 text-3xl font-black text-green-700">

              +18%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Compared with last month.

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Repeat Customers

            </p>

            <h3 className="mt-2 text-3xl font-black text-blue-700">

              72%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Loyal customers ordering regularly.

            </p>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Kitchen Efficiency

            </p>

            <h3 className="mt-2 text-3xl font-black text-orange-700">

              92%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Average preparation performance.

            </p>

          </div>

        </div>

      </section>

      {/* Daily Goals */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Daily Goals

        </h2>

        <div className="mt-8 space-y-6">

          <div>

            <div className="mb-2 flex justify-between">

              <span className="font-semibold">

                Orders Completed

              </span>

              <span className="font-bold">

                24 / 30

              </span>

            </div>

            <div className="h-3 rounded-full bg-stone-200">

              <div className="h-3 w-4/5 rounded-full bg-orange-600"></div>

            </div>

          </div>

          <div>

            <div className="mb-2 flex justify-between">

              <span className="font-semibold">

                Revenue Goal

              </span>

              <span className="font-bold">

                ₹5,480 / ₹7,000

              </span>

            </div>

            <div className="h-3 rounded-full bg-stone-200">

              <div className="h-3 w-[78%] rounded-full bg-green-600"></div>

            </div>

          </div>

        </div>

      </section>

      {/* Recommendations */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Recommendations

            </h2>

            <p className="mt-2 max-w-3xl text-stone-600">

              Your Veg Deluxe Thali is your highest-selling meal.
              Consider increasing its stock during lunch hours.
              Also, replenish Paneer Special inventory soon to avoid
              missed orders.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            View Analytics

          </button>

        </div>

      </section>

      {/* Dashboard Footer */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Vendor Dashboard Summary

            </h2>

            <p className="mt-2 text-stone-500">

              You're operating efficiently today. Continue monitoring
              orders, deliveries, and inventory to maintain excellent
              customer satisfaction and business growth.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            Refresh Dashboard

          </button>

        </div>

      </section>

    </div>

  );

}