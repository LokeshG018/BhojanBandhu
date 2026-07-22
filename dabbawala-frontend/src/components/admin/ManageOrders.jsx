import { useMemo, useState } from "react";
import {
  FiShoppingBag,
  FiSearch,
  FiFilter,
  FiDownload,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiDollarSign,
  FiPlus,
} from "react-icons/fi";

const orders = [
  {
    id: "#ORD1001",
    customer: "Lokesh Gakhre",
    vendor: "Sharma Kitchen",
    meal: "Veg Thali",
    amount: "₹120",
    payment: "Paid",
    status: "Delivered",
    date: "12 Jul 2026",
  },
  {
    id: "#ORD1002",
    customer: "Rahul Sharma",
    vendor: "Annapurna Foods",
    meal: "Paneer Biryani",
    amount: "₹180",
    payment: "Pending",
    status: "Preparing",
    date: "12 Jul 2026",
  },
  {
    id: "#ORD1003",
    customer: "Priya Verma",
    vendor: "Home Kitchen",
    meal: "Chicken Curry",
    amount: "₹220",
    payment: "Paid",
    status: "Out for Delivery",
    date: "12 Jul 2026",
  },
  {
    id: "#ORD1004",
    customer: "Amit Patel",
    vendor: "Nagpur Tiffins",
    meal: "Poha Breakfast",
    amount: "₹70",
    payment: "Paid",
    status: "Cancelled",
    date: "11 Jul 2026",
  },
];

export default function ManageOrders() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.vendor.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ? true : order.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Manage Orders
          </h1>

          <p className="mt-2 text-stone-500">
            Monitor, track and manage every marketplace order.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">
            <FiDownload />
            Export
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">
            <FiPlus />
            Create Order
          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Orders"
          value="12,485"
          icon={<FiShoppingBag />}
          color="orange"
        />

        <StatCard
          title="Delivered"
          value="11,903"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="In Progress"
          value="248"
          icon={<FiTruck />}
          color="blue"
        />

        <StatCard
          title="Revenue"
          value="₹18.4L"
          icon={<FiDollarSign />}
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
              placeholder="Search orders..."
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
              <option>Preparing</option>
              <option>Out for Delivery</option>
              <option>Delivered</option>
              <option>Cancelled</option>
            </select>

          </div>

        </div>

      </div>

      {/* Orders Table */}

      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

              <th className="px-6 py-5">Order ID</th>

              <th>Customer</th>

              <th>Vendor</th>

              <th>Meal</th>

              <th>Amount</th>

              <th>Payment</th>

              <th>Status</th>

              <th>Date</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredOrders.map((order) => (

              <tr
                key={order.id}
                className="border-t border-stone-200 hover:bg-orange-50/40"
              >

                <td className="px-6 py-5 font-bold text-orange-700">
                  {order.id}
                </td>

                <td>{order.customer}</td>

                <td>{order.vendor}</td>

                <td>{order.meal}</td>

                <td>{order.amount}</td>

                <td></td>
                                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      order.payment === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.payment}
                  </span>
                </td>

                <td>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Preparing"
                        ? "bg-blue-100 text-blue-700"
                        : order.status === "Out for Delivery"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td>{order.date}</td>

                <td className="text-center">

                  <div className="flex items-center justify-center gap-2">

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-blue-100 hover:text-blue-700"
                      title="View Order"
                    >
                      <FiEye />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-orange-100 hover:text-orange-700"
                      title="Edit Order"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-red-100 hover:text-red-700"
                      title="Delete Order"
                    >
                      <FiTrash2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-stone-100"
                      title="More Options"
                    >
                      <FiMoreVertical />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {filteredOrders.length === 0 && (

              <tr>

                <td
                  colSpan={9}
                  className="py-20 text-center"
                >

                  <FiShoppingBag className="mx-auto mb-4 text-5xl text-stone-300" />

                  <h3 className="text-xl font-bold text-stone-700">
                    No Orders Found
                  </h3>

                  <p className="mt-2 text-stone-500">
                    No orders match the selected filters.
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
          <strong>{filteredOrders.length}</strong> of{" "}
          <strong>{orders.length}</strong> orders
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

        <FiClock />

        Updated just now

      </div>

    </div>

  );

}