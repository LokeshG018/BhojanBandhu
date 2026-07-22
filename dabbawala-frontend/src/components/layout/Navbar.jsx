// import { useState } from "react";
// import { Link, NavLink } from "react-router-dom";
// import { FiMenu, FiX } from "react-icons/fi";

// const menu = [
//   { name: "Home", path: "/" },
//   { name: "About", path: "/about" },
//   { name: "Services", path: "/services" },
//   { name: "Pricing", path: "/pricing" },
//   { name: "FAQ", path: "/faq" },
//   { name: "Contact", path: "/contact" },
// ];

// function Navbar() {
//   const [open, setOpen] = useState(false);

//   const linkClass = ({ isActive }) =>
//     `rounded-full px-4 py-2 text-sm font-semibold transition ${
//       isActive ? "bg-orange-100 text-orange-700" : "text-stone-700 hover:bg-stone-100 hover:text-orange-700"
//     }`;

//   return (
//     <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-xl">
//       <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         <Link to="/" className="flex items-center gap-3" aria-label="Smart Dabbawala home">
//           <span className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-600 text-lg font-black text-white shadow-sm">SD</span>
//           <span>
//             <span className="block text-lg font-extrabold tracking-tight text-stone-950">Smart Dabbawala</span>
//             <span className="hidden text-xs font-medium text-stone-500 sm:block">Homemade meals, delivered daily</span>
//           </span>
//         </Link>

//         <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
//           {menu.map((item) => (
//             <NavLink key={item.path} to={item.path} className={linkClass}>
//               {item.name}
//             </NavLink>
//           ))}
//         </nav>

//         <div className="hidden items-center gap-3 md:flex">
//           <Link to="/login" className="focus-ring rounded-full px-5 py-2.5 text-sm font-bold text-stone-700 transition hover:bg-stone-100">
//             Login
//           </Link>
//           <Link to="/register" className="focus-ring rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-orange-700">
//             Get started
//           </Link>
//         </div>

//         <button
//           type="button"
//           className="focus-ring grid h-11 w-11 place-items-center rounded-full border border-stone-200 bg-white text-stone-800 lg:hidden"
//           onClick={() => setOpen((value) => !value)}
//           aria-label="Toggle navigation menu"
//         >
//           {open ? <FiX size={22} /> : <FiMenu size={22} />}
//         </button>
//       </div>

//       {open && (
//         <div className="border-t border-stone-200 bg-white px-4 py-4 shadow-lg lg:hidden">
//           <nav className="grid gap-2" aria-label="Mobile navigation">
//             {menu.map((item) => (
//               <NavLink key={item.path} to={item.path} className={linkClass} onClick={() => setOpen(false)}>
//                 {item.name}
//               </NavLink>
//             ))}
//           </nav>
//           <div className="mt-4 grid gap-3 sm:grid-cols-2">
//             <Link to="/login" onClick={() => setOpen(false)} className="rounded-full border border-orange-200 px-5 py-3 text-center font-bold text-orange-700">
//               Login
//             </Link>
//             <Link to="/register" onClick={() => setOpen(false)} className="rounded-full bg-orange-600 px-5 py-3 text-center font-bold text-white">
//               Get started
//             </Link>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }

// export default Navbar;

import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiBell,
  FiUser,
  FiChevronDown,
} from "react-icons/fi";

import { AuthContext } from "../../context/AuthContext";

const menu = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "FAQ",
    path: "/faq",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const [profileOpen, setProfileOpen] =
    useState(false);

  const { user, logout } =
    useContext(AuthContext);

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-orange-100 text-orange-700 shadow-sm"
        : "text-stone-700 hover:bg-stone-100 hover:text-orange-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur-xl shadow-sm">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3"
        >

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-600 text-xl text-white shadow-sm">

            🍱

          </div>

          <div>

            <h2 className="text-xl font-black tracking-tight text-stone-900">

              BhojanBandhu

            </h2>

            <p className="hidden text-xs text-stone-500 sm:block">

              Fresh Meals • Trusted Vendors

            </p>

          </div>

        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-2 lg:flex">

          {menu.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              className={linkClass}
            >

              {item.name}

            </NavLink>

          ))}

        </nav>
        {/* Right Section */}

        <div className="hidden items-center gap-3 lg:flex">

          {user ? (
            <>
              {/* Notification */}

              <button className="relative rounded-full border border-stone-200 bg-white p-3 transition hover:border-orange-300 hover:bg-orange-50">

                <FiBell
                  size={18}
                  className="text-stone-700"
                />

                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">

                  3

                </span>

              </button>

              {/* Dashboard */}

              <Link
                to={
                  user.role === "ADMIN"
                    ? "/admin/dashboard"
                    : user.role === "PROVIDER"
                    ? "/vendor/dashboard"
                    : "/customer/dashboard"
                }
                className="rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700"
              >
                Dashboard
              </Link>

              {/* Profile */}

              <div className="relative">

                <button
                  onClick={() =>
                    setProfileOpen(!profileOpen)
                  }
                  className="flex items-center gap-3 rounded-full border border-stone-200 bg-white px-3 py-2 transition hover:border-orange-300 hover:bg-orange-50"
                >

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

                    {user.firstName
                      ? user.firstName
                          .charAt(0)
                          .toUpperCase()
                      : <FiUser />}

                  </div>

                  <div className="text-left">

                    <p className="text-sm font-bold text-stone-900">

                      {user.firstName}

                    </p>

                    <p className="text-xs text-stone-500 capitalize">

                      {user.role.toLowerCase()}

                    </p>

                  </div>

                  <FiChevronDown />

                </button>
                                {/* Profile Dropdown */}

                {profileOpen && (

                  <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl">

                    {/* Header */}

                    <div className="border-b border-stone-200 bg-orange-50 p-5">

                      <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-lg font-bold text-white">

                          {user.firstName
                            ? user.firstName.charAt(0).toUpperCase()
                            : "U"}

                        </div>

                        <div>

                          <h3 className="font-bold text-stone-900">

                            {user.firstName} {user.lastName}

                          </h3>

                          <p className="text-sm text-stone-500">

                            {user.email}

                          </p>

                        </div>

                      </div>

                    </div>

                    {/* Menu */}

                    <div className="py-2">

                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-5 py-3 transition hover:bg-orange-50"
                      >

                        <FiUser />

                        My Profile

                      </Link>

                      <Link
                        to="/settings"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-5 py-3 transition hover:bg-orange-50"
                      >

                        ⚙️

                        Settings

                      </Link>

                      <hr className="my-2" />

                      <button
                        onClick={() => {
                          logout();
                          setProfileOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-5 py-3 text-left font-semibold text-red-600 transition hover:bg-red-50"
                      >

                        🚪

                        Logout

                      </button>

                    </div>

                  </div>

                )}

              </div>

            </>
          ) : (

            <>
              <Link
                to="/login"
                className="rounded-full px-5 py-2.5 font-bold text-stone-700 transition hover:bg-stone-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-full bg-orange-600 px-5 py-2.5 font-bold text-white transition hover:bg-orange-700"
              >
                Get Started
              </Link>
            </>

          )}

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-full border border-stone-200 bg-white lg:hidden"
        >

          {open ? (
            <FiX size={22} />
          ) : (
            <FiMenu size={22} />
          )}

        </button>

      </div>
            {/* Mobile Navigation */}

      {open && (
        <div className="border-t border-stone-200 bg-white shadow-lg lg:hidden">

          <nav className="grid gap-2 p-4">

            {menu.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

          <div className="border-t border-stone-200 p-4">

            {user ? (
              <>
                {/* User */}

                <div className="mb-4 flex items-center gap-3 rounded-2xl bg-stone-50 p-3">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

                    {user.firstName
                      ? user.firstName.charAt(0).toUpperCase()
                      : "U"}

                  </div>

                  <div>

                    <h3 className="font-bold text-stone-900">
                      {user.firstName} {user.lastName}
                    </h3>

                    <p className="text-sm capitalize text-stone-500">
                      {user.role.toLowerCase()}
                    </p>

                  </div>

                </div>

                {/* Dashboard */}

                <Link
                  to={
                    user.role === "ADMIN"
                      ? "/admin/dashboard"
                      : user.role === "PROVIDER"
                      ? "/vendor/dashboard"
                      : "/customer/dashboard"
                  }
                  onClick={() => setOpen(false)}
                  className="mb-3 block rounded-full bg-orange-600 py-3 text-center font-bold text-white transition hover:bg-orange-700"
                >
                  Dashboard
                </Link>

                {/* Profile */}

                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="mb-3 block rounded-full border border-stone-200 py-3 text-center font-semibold text-stone-700 transition hover:bg-stone-100"
                >
                  My Profile
                </Link>

                {/* Logout */}

                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="w-full rounded-full border border-red-200 py-3 font-bold text-red-600 transition hover:bg-red-50"
                >
                  Logout
                </button>

              </>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">

                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-orange-200 py-3 text-center font-bold text-orange-700 transition hover:bg-orange-50"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-orange-600 py-3 text-center font-bold text-white transition hover:bg-orange-700"
                >
                  Get Started
                </Link>

              </div>
            )}

          </div>

        </div>
      )}

    </header>
  );
}

