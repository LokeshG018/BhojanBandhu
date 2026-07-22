import { useContext } from "react";
import { NavLink } from "react-router-dom";

import {
  FiX,
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiTruck,
  FiBox,
  FiBarChart2,
  FiSettings,
  FiUser,
  FiLogOut,
} from "react-icons/fi";

import { AuthContext } from "../../context/AuthContext";

const adminMenu = [
  { name: "Dashboard", path: "/admin/dashboard", icon: FiHome },
  { name: "Users", path: "/admin/users", icon: FiUsers },
  { name: "Customers", path: "/admin/customers", icon: FiUser },
  { name: "Vendors", path: "/admin/vendors", icon: FiTruck },
  { name: "Meals", path: "/admin/meals", icon: FiBox },
  { name: "Orders", path: "/admin/orders", icon: FiShoppingBag },
  { name: "Reports", path: "/admin/reports", icon: FiBarChart2 },
  { name: "Settings", path: "/admin/settings", icon: FiSettings },
];

const vendorMenu = [
  { name: "Dashboard", path: "/vendor/dashboard", icon: FiHome },
  { name: "Orders", path: "/vendor/orders", icon: FiShoppingBag },
  { name: "Meals", path: "/vendor/meals", icon: FiBox },
  { name: "Customers", path: "/vendor/customers", icon: FiUsers },
  { name: "Reports", path: "/vendor/reports", icon: FiBarChart2 },
  { name: "Settings", path: "/vendor/settings", icon: FiSettings },
];

const customerMenu = [
  { name: "Dashboard", path: "/customer/dashboard", icon: FiHome },
  { name: "Orders", path: "/customer/orders", icon: FiShoppingBag },
  { name: "Subscription", path: "/customer/subscription", icon: FiBox },
  { name: "Tracking", path: "/customer/tracking", icon: FiTruck },
  { name: "Profile", path: "/customer/profile", icon: FiUser },
  { name: "Settings", path: "/customer/settings", icon: FiSettings },
];

export default function MobileMenu({
  open,
  onClose,
}) {
  const { user, logout } = useContext(AuthContext);

  let menu = customerMenu;

  if (user?.role === "ADMIN") {
    menu = adminMenu;
  }

  if (user?.role === "PROVIDER") {
    menu = vendorMenu;
  }

  if (!open) return null;

  return (
    <>

      {/* Overlay */}

      <div
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
      />

      {/* Drawer */}

      <aside className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-white shadow-2xl lg:hidden">

        {/* Header */}

        <div className="flex h-20 items-center justify-between border-b border-stone-200 px-6">

          <div>

            <h2 className="text-2xl font-black text-orange-600">
              BhojanBandhu
            </h2>

            <p className="text-xs text-stone-500">
              Enterprise Portal
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-stone-300 p-2"
          >
            <FiX size={20} />
          </button>

        </div>

        {/* Navigation */}

        <nav className="flex-1 space-y-2 p-4"></nav>
                  {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-2xl px-4 py-3 font-semibold transition ${
                    isActive
                      ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20"
                      : "text-stone-600 hover:bg-orange-50 hover:text-orange-600"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-white/20"
                          : "bg-stone-100"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User Section */}

        <div className="border-t border-stone-200 p-5">

          <div className="flex items-center gap-3 rounded-2xl bg-stone-50 p-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

              {user?.firstName
                ? user.firstName.charAt(0).toUpperCase()
                : "U"}

            </div>

            <div className="min-w-0">

              <h3 className="truncate font-bold text-stone-900">

                {user?.firstName || "User"}{" "}
                {user?.lastName || ""}

              </h3>

              <p className="truncate text-sm capitalize text-stone-500">

                {user?.role?.toLowerCase() || "Customer"}

              </p>

            </div>

          </div>

          {/* Logout */}

          <button
            onClick={() => {
              logout();
              onClose();
            }}
            className="mt-4 flex w-full items-center gap-4 rounded-2xl px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100">

              <FiLogOut size={20} />

            </div>

            <span>Logout</span>

          </button>

        </div>

      </aside>

    </>
  );
}
