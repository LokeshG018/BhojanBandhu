import { useMemo, useState } from "react";
import {
  FiUsers,
  FiUserPlus,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
  FiMail,
  FiPhone,
} from "react-icons/fi";

const customers = [
  {
    id: 1,
    name: "Lokesh Gakhre",
    email: "lokesh@gmail.com",
    phone: "+91 9876543210",
    city: "Nagpur",
    plan: "Premium",
    orders: 84,
    status: "Active",
    joined: "12 Jul 2026",
  },
  {
    id: 2,
    name: "Atharva Patil",
    email: "atharva@gmail.com",
    phone: "+91 9123456789",
    city: "Pune",
    plan: "Basic",
    orders: 31,
    status: "Active",
    joined: "01 Jul 2026",
  },
  {
    id: 3,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "+91 9988776655",
    city: "Mumbai",
    plan: "Standard",
    orders: 14,
    status: "Inactive",
    joined: "18 Jun 2026",
  },
  {
    id: 4,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "+91 9000011111",
    city: "Delhi",
    plan: "Premium",
    orders: 124,
    status: "Active",
    joined: "20 May 2026",
  },
];

export default function ManageCustomers() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ? true : customer.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter(
    (c) => c.status === "Active"
  ).length;
  const premiumCustomers = customers.filter(
    (c) => c.plan === "Premium"
  ).length;
  const inactiveCustomers = customers.filter(
    (c) => c.status === "Inactive"
  ).length;

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Manage Customers
          </h1>

          <p className="mt-2 text-stone-500">
            View, search, manage and monitor all registered customers.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">

            <FiDownload />

            Export

          </button>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">

            <FiUserPlus />

            Add Customer

          </button>

        </div>

      </div>

      {/* Stats */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Customers"
          value={totalCustomers}
          icon={<FiUsers />}
          color="orange"
        />

        <StatCard
          title="Active Customers"
          value={activeCustomers}
          icon={<FiUsers />}
          color="green"
        />

        <StatCard
          title="Premium Members"
          value={premiumCustomers}
          icon={<FiUsers />}
          color="blue"
        />

        <StatCard
          title="Inactive"
          value={inactiveCustomers}
          icon={<FiUsers />}
          color="red"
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
              placeholder="Search customer..."
              className="w-full rounded-xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex gap-3">

            <button className="flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 hover:border-orange-500">

              <FiFilter />

              Filters

            </button>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>

          </div>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

              <th className="px-6 py-5">Customer</th>

              <th>Email</th>

              <th>Phone</th>

              <th>City</th>

              <th>Plan</th>

              <th>Orders</th>

              <th>Status</th>

              <th>Joined</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredCustomers.map((customer) => (
              <tr
                key={customer.id}
                className="border-t border-stone-200 hover:bg-orange-50/40"
              >
                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">

                      {customer.name.charAt(0)}

                    </div>

                    <div>

                      <p className="font-bold text-stone-900">

                        {customer.name}

                      </p>

                      <p className="text-sm text-stone-500">
                        Customer ID #{customer.id}
                      </p>

                    </div>

                  </div>

                </td>

                <td>
                  <div className="flex items-center gap-2">
                    <FiMail className="text-stone-400" />
                    {customer.email}
                  </div>
                </td>

                <td>
                  <div className="flex items-center gap-2">
                    <FiPhone className="text-stone-400" />
                    {customer.phone}
                  </div>
                </td>

                <td>{customer.city}</td>

                <td>{customer.plan}</td>

                <td>{customer.orders}</td>

                <td>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      customer.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>

                <td>{customer.joined}</td>

                <td className="text-center"></td>
                                  <div className="flex items-center justify-center gap-2">

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-blue-100 hover:text-blue-700"
                      title="View Customer"
                    >
                      <FiEye />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-orange-100 hover:text-orange-700"
                      title="Edit Customer"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-red-100 hover:text-red-700"
                      title="Delete Customer"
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

            {filteredCustomers.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="py-20 text-center"
                >
                  <FiUsers className="mx-auto mb-4 text-5xl text-stone-300" />

                  <h3 className="text-xl font-bold text-stone-700">
                    No Customers Found
                  </h3>

                  <p className="mt-2 text-stone-500">
                    Try changing your search or filter.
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
          Showing <strong>{filteredCustomers.length}</strong> of{" "}
          <strong>{customers.length}</strong> customers
        </p>

        <div className="flex items-center gap-2">

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:border-orange-500">
            Previous
          </button>

          <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white">
            1
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:border-orange-500">
            2
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:border-orange-500">
            3
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:border-orange-500">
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
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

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

    </div>
  );
}