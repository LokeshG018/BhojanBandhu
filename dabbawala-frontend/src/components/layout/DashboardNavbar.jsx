import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  FiBell,
  FiChevronDown,
  FiMenu,
  FiSettings,
  FiUser,
  FiLogOut,
} from "react-icons/fi";

import SearchBar from "../common/SearchBar";
import { AuthContext } from "../../context/AuthContext";

export default function DashboardNavbar({
  title,
  onMenuClick,
}) {
  const { user, logout } = useContext(AuthContext);

  const location = useLocation();

  const [search, setSearch] = useState("");

  const [showDropdown, setShowDropdown] =
    useState(false);

  const dropdownRef = useRef(null);

  /* -------------------------------- */

  const pageTitle =
    title ||
    location.pathname
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace("-", " ")
      ?.replace(/\b\w/g, (c) => c.toUpperCase()) ||
    "Dashboard";

  /* -------------------------------- */

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  /* -------------------------------- */

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white">

      <div className="flex h-20 items-center justify-between px-6">

        {/* LEFT */}

        <div className="flex items-center gap-4">

          {/* Mobile Sidebar Button */}

          <button
            onClick={onMenuClick}
            className="rounded-xl border border-stone-300 p-2 lg:hidden"
          >
            <FiMenu size={22} />
          </button>

          <div>

            <p className="text-sm text-stone-500">
              Welcome Back 👋
            </p>

            <h1 className="text-2xl font-black text-stone-900">
              {pageTitle}
            </h1>

          </div>

        </div>

        {/* CENTER */}

        <div className="hidden w-full max-w-md px-10 lg:block">

          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search users, meals, vendors..."
          />

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-5">

          {/* Notification */}

          <button className="relative rounded-xl border border-stone-300 p-3 transition hover:border-orange-400 hover:bg-orange-50">

            <FiBell size={20} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">

              3

            </span>

          </button>
                    {/* User Profile */}

          <div
            className="relative"
            ref={dropdownRef}
          >
            <button
              onClick={() =>
                setShowDropdown(!showDropdown)
              }
              className="flex items-center gap-3 rounded-2xl border border-stone-300 bg-white px-3 py-2 transition hover:border-orange-400 hover:bg-orange-50"
            >
              {/* Avatar */}

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600 font-bold text-white">

                {user?.firstName
                  ? user.firstName.charAt(0).toUpperCase()
                  : "U"}

              </div>

              {/* User Info */}

              <div className="hidden text-left lg:block">

                <h4 className="font-semibold text-stone-900">

                  {user?.firstName || "User"}{" "}
                  {user?.lastName || ""}

                </h4>

                <p className="text-sm capitalize text-stone-500">

                  {user?.role?.toLowerCase() || "Customer"}

                </p>

              </div>

              <FiChevronDown
                className={`transition duration-200 ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}

            {showDropdown && (

              <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl">

                {/* User Header */}

                <div className="border-b border-stone-200 bg-orange-50 p-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-xl font-bold text-white">

                      {user?.firstName
                        ? user.firstName
                            .charAt(0)
                            .toUpperCase()
                        : "U"}

                    </div>

                    <div>

                      <h3 className="font-bold text-stone-900">

                        {user?.firstName || "User"}{" "}
                        {user?.lastName || ""}

                      </h3>

                      <p className="text-sm text-stone-600">

                        {user?.email ||
                          "user@example.com"}

                      </p>

                    </div>

                  </div>

                </div>

                {/* Menu */}

                <div className="py-2">

                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-5 py-3 transition hover:bg-orange-50"
                  >
                    <FiUser />

                    My Profile

                  </Link>

                  <Link
                    to="/settings"
                    className="flex items-center gap-3 px-5 py-3 transition hover:bg-orange-50"
                  >
                    <FiSettings />

                    Settings

                  </Link>

                  <hr className="my-2" />

                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 px-5 py-3 text-left text-red-600 transition hover:bg-red-50"
                  >
                    <FiLogOut />

                    Logout

                  </button>

                </div>

              </div>

            )}

          </div>

        </div>

      </div>
            {/* Mobile Search */}

      <div className="border-t border-stone-200 p-4 lg:hidden">

        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search..."
        />

      </div>

    </header>

  );
}