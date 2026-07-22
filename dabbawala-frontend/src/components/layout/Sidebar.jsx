import { useContext } from "react";
import { NavLink } from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiTruck,
  FiBox,
  FiBarChart2,
  FiSettings,
  FiUser,
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { AuthContext } from "../../context/AuthContext";

const adminMenu = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: FiHome,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: FiUsers,
  },
  {
    name: "Customers",
    path: "/admin/customers",
    icon: FiUser,
  },
  {
    name: "Vendors",
    path: "/admin/vendors",
    icon: FiTruck,
  },
  {
    name: "Meals",
    path: "/admin/meals",
    icon: FiBox,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Reports",
    path: "/admin/reports",
    icon: FiBarChart2,
  },
  {
    name: "Settings",
    path: "/admin/settings",
    icon: FiSettings,
  },
];

const vendorMenu = [
  {
    name: "Dashboard",
    path: "/vendor/dashboard",
    icon: FiHome,
  },
  {
    name: "Orders",
    path: "/vendor/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Meals",
    path: "/vendor/meals",
    icon: FiBox,
  },
  {
    name: "Customers",
    path: "/vendor/customers",
    icon: FiUsers,
  },
  {
    name: "Reports",
    path: "/vendor/reports",
    icon: FiBarChart2,
  },
  {
    name: "Settings",
    path: "/vendor/settings",
    icon: FiSettings,
  },
];

const customerMenu = [
  {
    name: "Dashboard",
    path: "/customer/dashboard",
    icon: FiHome,
  },
  {
    name: "Orders",
    path: "/customer/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Subscription",
    path: "/customer/subscription",
    icon: FiBox,
  },
  {
    name: "Tracking",
    path: "/customer/tracking",
    icon: FiTruck,
  },
  {
    name: "Profile",
    path: "/customer/profile",
    icon: FiUser,
  },
  {
    name: "Settings",
    path: "/customer/settings",
    icon: FiSettings,
  },
];

export default function Sidebar({
  collapsed,
  setCollapsed,
}) {
  const { user, logout } = useContext(AuthContext);

  let menu = customerMenu;

  if (user?.role === "ADMIN") {
    menu = adminMenu;
  }

  if (user?.role === "PROVIDER") {
    menu = vendorMenu;
  }

  return (
    <aside
      className={`hidden lg:flex flex-col border-r border-stone-200 bg-white transition-all duration-300 ${
        collapsed ? "w-24" : "w-72"
      }`}
    >
      {/* Logo */}

      <div className="flex h-20 items-center justify-between border-b border-stone-200 px-6">

        {!collapsed && (
          <div>

            <h1 className="text-2xl font-black text-orange-600">

              BhojanBandhu

            </h1>

            <p className="text-xs text-stone-500">

              Enterprise Portal

            </p>

          </div>
        )}

        <button
          onClick={() =>
            setCollapsed(!collapsed)
          }
          className="rounded-xl border border-stone-300 p-2 hover:border-orange-400"
        >
          {collapsed ? (
            <FiChevronRight />
          ) : (
            <FiChevronLeft />
          )}
        </button>
      </div>

      {/* Menu */}

      <nav className="flex-1 space-y-2 p-4"></nav>
             {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-2xl px-4 py-3 font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20"
                    : "text-stone-600 hover:bg-orange-50 hover:text-orange-600"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Icon */}

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "bg-white/20"
                        : "bg-stone-100 group-hover:bg-orange-100"
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  {/* Label */}

                  {!collapsed && (
                    <span className="flex-1">
                      {item.name}
                    </span>
                  )}

                  {/* Active Dot */}

                  {!collapsed && isActive && (
                    <div className="h-2 w-2 rounded-full bg-white" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Information */}

      <div className="border-t border-stone-200 p-4">

        <div
          className={`flex items-center gap-3 rounded-2xl bg-stone-50 p-3 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

            {user?.firstName
              ? user.firstName.charAt(0).toUpperCase()
              : "U"}

          </div>

          {!collapsed && (
            <div className="min-w-0">

              <h4 className="truncate font-bold text-stone-900">

                {user?.firstName || "User"}{" "}
                {user?.lastName || ""}

              </h4>

              <p className="truncate text-sm capitalize text-stone-500">

                {user?.role?.toLowerCase() || "Customer"}

              </p>

            </div>
          )}
        </div> 
                {/* Logout */}

        <button
          onClick={logout}
          className={`mt-4 flex w-full items-center gap-4 rounded-2xl px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100">
            <FiLogOut size={20} />
          </div>

          {!collapsed && (
            <span>Logout</span>
          )}
        </button>

      </div>

    </aside>

  );
}