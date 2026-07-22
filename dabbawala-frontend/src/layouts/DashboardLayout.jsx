// import { NavLink, Outlet } from "react-router-dom";
// import { FiBell, FiGrid, FiLogOut, FiSearch } from "react-icons/fi";

// const navByRole = {
//   customer: [
//     ["Dashboard", "/customer/dashboard"], ["Profile", "/customer/profile"], ["Orders", "/customer/orders"], ["Live Tracking", "/customer/live-tracking"], ["Subscriptions", "/customer/subscriptions"], ["Wallet", "/customer/wallet"], ["Notifications", "/customer/notifications"], ["Wishlist", "/customer/wishlist"], ["Reviews", "/customer/reviews"], ["Support", "/customer/support-tickets"], ["Settings", "/customer/settings"], ["AI Nutrition", "/customer/ai-nutrition-suggestions"]
//   ],
//   vendor: [
//     ["Dashboard", "/vendor/dashboard"], ["Today's Orders", "/vendor/today-orders"], ["Pending", "/vendor/pending-orders"], ["Meals", "/vendor/meal-management"], ["Inventory", "/vendor/inventory"], ["Subscriptions", "/vendor/subscriptions"], ["Delivery", "/vendor/delivery-tracking"], ["Drivers", "/vendor/drivers"], ["Earnings", "/vendor/earnings"], ["Analytics", "/vendor/analytics"], ["Documents", "/vendor/documents"], ["Settings", "/vendor/business-settings"]
//   ],
//   admin: [
//     ["Dashboard", "/admin/dashboard"], ["Customers", "/admin/customers"], ["Vendors", "/admin/vendors"], ["Approvals", "/admin/approvals"], ["Orders", "/admin/orders"], ["Payments", "/admin/payments"], ["Meals", "/admin/meals"], ["Coupons", "/admin/coupons"], ["Zones", "/admin/zones"], ["Reports", "/admin/reports"], ["Roles", "/admin/roles"], ["System Health", "/admin/system-health"]
//   ],
// };

// function DashboardLayout({ role = "customer" }) {
//   const nav = navByRole[role] || navByRole.customer;
//   const label = role.charAt(0).toUpperCase() + role.slice(1);

//   return (
//     <div className="dashboard-grid min-h-screen bg-stone-50">
//       <aside className="hidden max-h-screen overflow-y-auto border-r border-stone-200 bg-white p-5 lg:block">
//         <div className="sticky top-0 z-10 bg-white pb-5">
//           <div className="flex items-center gap-3">
//             <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-600 font-black text-white">SD</span>
//             <div><strong className="block text-stone-950">Smart Dabbawala</strong><span className="text-xs font-bold text-orange-700">{label} portal</span></div>
//           </div>
//         </div>
//         <nav className="grid gap-2">
//           {nav.map(([name, path]) => (
//             <NavLink key={path} to={path} className={({ isActive }) => `rounded-2xl px-4 py-3 text-sm font-bold transition ${isActive ? "bg-orange-100 text-orange-800" : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"}`}>
//               {name}
//             </NavLink>
//           ))}
//         </nav>
//         <button type="button" className="mt-8 flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-stone-500 hover:bg-stone-100"><FiLogOut /> Logout</button>
//       </aside>
//       <main className="min-w-0">
//         <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-xl">
//           <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
//             <div className="hidden items-center gap-3 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-500 sm:flex"><FiSearch /> Search orders, meals, users, tickets</div>
//             <div className="lg:hidden"><strong>{label} Portal</strong></div>
//             <div className="flex items-center gap-3">
//               <button className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white"><FiBell /></button>
//               <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-950 font-bold text-white"><FiGrid /></span>
//             </div>
//           </div>
//         </header>
//         <div className="px-4 py-8 sm:px-6 lg:px-8"><Outlet /></div>
//       </main>
//     </div>
//   );
// }

// export default DashboardLayout;


import { useContext } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { FiBell, FiGrid, FiLogOut, FiSearch } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext";

const navByRole = {
  customer: [
    ["Dashboard", "/customer/dashboard"],
    ["Profile", "/customer/profile"],
    ["Orders", "/customer/orders"],
    ["Live Tracking", "/customer/live-tracking"],
    ["Subscriptions", "/customer/subscriptions"],
    ["Wallet", "/customer/wallet"],
    ["Notifications", "/customer/notifications"],
    ["Wishlist", "/customer/wishlist"],
    ["Reviews", "/customer/reviews"],
    ["Support", "/customer/support-tickets"],
    ["Settings", "/customer/settings"],
    ["AI Nutrition", "/customer/ai-nutrition-suggestions"],
  ],

  vendor: [
    ["Dashboard", "/vendor/dashboard"],
    ["Today's Orders", "/vendor/today-orders"],
    ["Pending", "/vendor/pending-orders"],
    ["Meals", "/vendor/meal-management"],
    ["Inventory", "/vendor/inventory"],
    ["Subscriptions", "/vendor/subscriptions"],
    ["Delivery", "/vendor/delivery-tracking"],
    ["Drivers", "/vendor/drivers"],
    ["Earnings", "/vendor/earnings"],
    ["Analytics", "/vendor/analytics"],
    ["Documents", "/vendor/documents"],
    ["Settings", "/vendor/business-settings"],
  ],

  admin: [
    ["Dashboard", "/admin/dashboard"],
    ["Customers", "/admin/customers"],
    ["Vendors", "/admin/vendors"],
    ["Approvals", "/admin/approvals"],
    ["Orders", "/admin/orders"],
    ["Payments", "/admin/payments"],
    ["Meals", "/admin/meals"],
    ["Coupons", "/admin/coupons"],
    ["Zones", "/admin/zones"],
    ["Reports", "/admin/reports"],
    ["Roles", "/admin/roles"],
    ["System Health", "/admin/system-health"],
  ],
};

function DashboardLayout({ role = "customer" }) {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const nav = navByRole[role] || navByRole.customer;
  const label = role.charAt(0).toUpperCase() + role.slice(1);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-grid min-h-screen bg-stone-50">
      <aside className="hidden max-h-screen overflow-y-auto border-r border-stone-200 bg-white p-5 lg:block">
        <div className="sticky top-0 z-10 bg-white pb-5">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-600 font-black text-white">
              SD
            </span>

            <div>
              <strong className="block text-stone-950">
                Smart Dabbawala
              </strong>
              <span className="text-xs font-bold text-orange-700">
                {label} Portal
              </span>
            </div>
          </div>
        </div>

        <nav className="grid gap-2 mt-6">
          {nav.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  isActive
                    ? "bg-orange-100 text-orange-800"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-950"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-8 flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold text-stone-500 transition hover:bg-red-50 hover:text-red-600"
        >
          <FiLogOut />
          Logout
        </button>
      </aside>

      <main className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="hidden items-center gap-3 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-500 sm:flex">
              <FiSearch />
              Search orders, meals, users, tickets
            </div>

            <div className="lg:hidden">
              <strong>{label} Portal</strong>
            </div>

            <div className="flex items-center gap-3">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white">
                <FiBell />
              </button>

              <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-950 font-bold text-white">
                <FiGrid />
              </span>
            </div>
          </div>
        </header>

        <div className="px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;