import { useMemo, useState } from "react";
import {
  FiUsers,
  FiUserPlus,
  FiSearch,
  FiFilter,
  FiDownload,
  FiShield,
  FiUserCheck,
  FiUserX,
  FiActivity,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
} from "react-icons/fi";

const users = [
  {
    id: 1,
    name: "Lokesh Gakhre",
    email: "lokesh@gmail.com",
    role: "Admin",
    status: "Active",
    joined: "12 Jul 2026",
    lastLogin: "2 mins ago",
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "Customer",
    status: "Active",
    joined: "08 Jul 2026",
    lastLogin: "25 mins ago",
  },
  {
    id: 3,
    name: "Anita Verma",
    email: "anita@gmail.com",
    role: "Vendor",
    status: "Suspended",
    joined: "30 Jun 2026",
    lastLogin: "Yesterday",
  },
  {
    id: 4,
    name: "Amit Patel",
    email: "amit@gmail.com",
    role: "Customer",
    status: "Inactive",
    joined: "18 Jun 2026",
    lastLogin: "3 days ago",
  },
];

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        role === "All" ? true : user.role === role;

      return matchesSearch && matchesRole;
    });
  }, [search, role]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Manage Users
          </h1>

          <p className="mt-2 text-stone-500">
            Manage administrators, vendors and customers from one place.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">

            <FiDownload />

            Export

          </button>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">

            <FiUserPlus />

            Add User

          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Users"
          value="3,254"
          icon={<FiUsers />}
          color="orange"
        />

        <StatCard
          title="Active Users"
          value="2,982"
          icon={<FiUserCheck />}
          color="green"
        />

        <StatCard
          title="Suspended"
          value="82"
          icon={<FiUserX />}
          color="red"
        />

        <StatCard
          title="Administrators"
          value="14"
          icon={<FiShield />}
          color="blue"
        />

      </div>

      {/* Search */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full lg:max-w-md">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full rounded-xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex gap-3">

            <button className="flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 hover:border-orange-500">

              <FiFilter />

              Filters

            </button>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >
              <option>All</option>
              <option>Admin</option>
              <option>Vendor</option>
              <option>Customer</option>
            </select>

          </div>

        </div>

      </div>

      {/* Users Table */}

      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

              <th className="px-6 py-5">User</th>

              <th>Role</th>

              <th>Status</th>

              <th>Joined</th>

              <th>Last Login</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredUsers.map((user) => (

              <tr
                key={user.id}
                className="border-t border-stone-200 hover:bg-orange-50/40"
              >

                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">

                      {user.name.charAt(0)}

                    </div>

                    <div>

                      <p className="font-bold text-stone-900">
                        {user.name}
                      </p>

                      <p className="text-sm text-stone-500">
                        {user.email}
                      </p>

                    </div>

                  </div>

                </td>

                <td></td>
                                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      user.role === "Admin"
                        ? "bg-purple-100 text-purple-700"
                        : user.role === "Vendor"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : user.status === "Suspended"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                <td>{user.joined}</td>

                <td>{user.lastLogin}</td>

                <td className="text-center">

                  <div className="flex items-center justify-center gap-2">

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-blue-100 hover:text-blue-700"
                      title="View User"
                    >
                      <FiEye />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-orange-100 hover:text-orange-700"
                      title="Edit User"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-red-100 hover:text-red-700"
                      title="Delete User"
                    >
                      <FiTrash2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-stone-100"
                      title="More"
                    >
                      <FiMoreVertical />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {filteredUsers.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="py-20 text-center"
                >

                  <FiUsers className="mx-auto mb-4 text-5xl text-stone-300" />

                  <h3 className="text-xl font-bold text-stone-700">
                    No Users Found
                  </h3>

                  <p className="mt-2 text-stone-500">
                    Try changing the search or role filter.
                  </p>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
            {/* Pagination */}

      <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white px-6 py-5 shadow-sm md:flex-row md:items-center md:justify-between">

        <p className="text-sm text-stone-500">
          Showing{" "}
          <strong>{filteredUsers.length}</strong> of{" "}
          <strong>{users.length}</strong> users
        </p>

        <div className="flex items-center gap-2">

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            Previous
          </button>

          <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white">
            1
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            2
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            3
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            Next
          </button>

        </div>

      </div>

    </div>

  );
}

/* ---------- Statistics Card ---------- */

function StatCard({ title, value, icon, color }) {

  const colors = {
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    red: "bg-red-100 text-red-600",
  };

  return (

    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${colors[color]}`}
      >
        {icon}
      </div>

      <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-stone-500">
        {title}
      </h3>

      <p className="mt-2 text-4xl font-black text-stone-900">
        {value}
      </p>

      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-600">

        <FiActivity />

        Live Marketplace Data

      </div>

    </div>

  );

}