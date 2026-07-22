import { useMemo, useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiEye,
  FiFilter,
  FiMapPin,
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

const orders = [
  {
    id: "ORD-1048",
    vendor: "Annapurna Kitchen",
    meal: "Balanced Veg Thali",
    date: "18 July 2026",
    time: "12:30 PM",
    amount: 129,
    payment: "Paid",
    status: "Delivered",
    address: "IT Park, Nagpur",
  },
  {
    id: "ORD-1049",
    vendor: "Healthy Meals",
    meal: "Protein Lunch",
    date: "19 July 2026",
    time: "1:00 PM",
    amount: 189,
    payment: "Paid",
    status: "Out for Delivery",
    address: "Civil Lines",
  },
  {
    id: "ORD-1050",
    vendor: "Home Kitchen",
    meal: "Family Dinner",
    date: "20 July 2026",
    time: "7:30 PM",
    amount: 399,
    payment: "Pending",
    status: "Preparing",
    address: "Dharampeth",
  },
  {
    id: "ORD-1051",
    vendor: "Fresh Tiffins",
    meal: "Jain Meal",
    date: "21 July 2026",
    time: "12:15 PM",
    amount: 149,
    payment: "Paid",
    status: "Cancelled",
    address: "Sitabuldi",
  },
];

const filters = [
  "All",
  "Delivered",
  "Out for Delivery",
  "Preparing",
  "Cancelled",
];

const badgeStyles = {
  Delivered:
    "bg-green-100 text-green-700",

  "Out for Delivery":
    "bg-blue-100 text-blue-700",

  Preparing:
    "bg-yellow-100 text-yellow-700",

  Cancelled:
    "bg-red-100 text-red-700",
};

export default function Orders() {
  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.id
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        order.vendor
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        order.meal
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All"
          ? true
          : order.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [search, filter]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-2">

        <h1 className="text-3xl font-extrabold text-stone-900">

          My Orders

        </h1>

        <p className="text-stone-500">

          View your order history, payment details,
          delivery status and invoices.

        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiShoppingBag className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Total Orders

          </p>

          <h2 className="text-3xl font-black">

            {orders.length}

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiTruck className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            Active

          </p>

          <h2 className="text-3xl font-black">

            {
              orders.filter(
                (o) =>
                  o.status ===
                    "Preparing" ||
                  o.status ===
                    "Out for Delivery"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiPackage className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Delivered

          </p>

          <h2 className="text-3xl font-black">

            {
              orders.filter(
                (o) =>
                  o.status ===
                  "Delivered"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h2 className="text-3xl font-black text-orange-600">

            ₹
            {orders.reduce(
              (sum, item) =>
                sum + item.amount,
              0
            )}

          </h2>

          <p className="mt-4 text-sm text-stone-500">

            Total Spent

          </p>

        </div>

      </div>
            {/* Search & Filters */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* Search */}

          <div className="relative w-full lg:max-w-md">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <input
              type="text"
              placeholder="Search by Order ID, Vendor or Meal..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none transition focus:border-orange-500"
            />

          </div>

          {/* Filters */}

          <div className="flex flex-wrap gap-3">

            {filters.map((item) => (

              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  filter === item
                    ? "bg-orange-600 text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-orange-400 hover:text-orange-600"
                }`}
              >
                <span className="flex items-center gap-2">

                  <FiFilter size={15} />

                  {item}

                </span>

              </button>

            ))}

          </div>

        </div>

      </div>

      {/* Orders */}

      <div className="space-y-6">

        {filteredOrders.map((order) => (

          <article
            key={order.id}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

              {/* Left */}

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-xl font-bold text-stone-900">

                    {order.id}

                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      badgeStyles[order.status]
                    }`}
                  >
                    {order.status}
                  </span>

                </div>

                <p className="mt-4 text-lg font-semibold text-orange-700">

                  {order.meal}

                </p>

                <p className="mt-1 text-stone-600">

                  Vendor : {order.vendor}

                </p>

                <div className="mt-5 grid gap-3 md:grid-cols-2">

                  <div className="flex items-center gap-3 text-stone-600">

                    <FiCalendar />

                    {order.date}

                  </div>

                  <div className="flex items-center gap-3 text-stone-600">

                    <FiClock />

                    {order.time}

                  </div>

                  <div className="flex items-center gap-3 text-stone-600">

                    <FiMapPin />

                    {order.address}

                  </div>

                  <div className="flex items-center gap-3">

                    <span className="font-semibold text-stone-700">

                      Payment :

                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        order.payment === "Paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.payment}
                    </span>

                  </div>

                </div>

              </div>

              {/* Right */}

              <div className="flex flex-col items-start gap-4 lg:items-end">

                <h2 className="text-3xl font-black text-orange-600">

                  ₹{order.amount}

                </h2>

                <div className="flex flex-wrap gap-3">

                  <button className="flex items-center gap-2 rounded-2xl border border-stone-300 px-5 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-600">

                    <FiEye />

                    View Details

                  </button>

                  {(order.status === "Preparing" ||
                    order.status === "Out for Delivery") && (

                    <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">

                      <FiTruck />

                      Track Order

                    </button>

                  )}

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>
            {/* Empty State */}

      {filteredOrders.length === 0 && (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-16 text-center">

          <FiShoppingBag
            size={60}
            className="mx-auto text-stone-300"
          />

          <h2 className="mt-6 text-2xl font-bold text-stone-800">
            No Orders Found
          </h2>

          <p className="mt-3 text-stone-500">
            We couldn't find any orders matching your
            search or selected filter.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
            className="mt-6 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            Clear Filters
          </button>

        </div>
      )}

      {/* Pagination */}

      {filteredOrders.length > 0 && (
        <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-stone-500">
            Showing{" "}
            <span className="font-semibold text-stone-800">
              {filteredOrders.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-stone-800">
              {orders.length}
            </span>{" "}
            orders
          </p>

          <div className="flex items-center gap-2">

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-orange-500 hover:text-orange-600">
              Previous
            </button>

            <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white">
              1
            </button>

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-orange-500 hover:text-orange-600">
              2
            </button>

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-orange-500 hover:text-orange-600">
              Next
            </button>

          </div>

        </div>
      )}

      {/* Support */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-6">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">
              Need Help With Your Order?
            </h2>

            <p className="mt-2 max-w-2xl leading-7 text-stone-600">
              If your order is delayed, cancelled, or you have
              any payment issues, our support team is available
              to assist you.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button className="rounded-2xl border border-orange-300 bg-white px-6 py-3 font-semibold text-orange-700 transition hover:bg-orange-100">
              Contact Support
            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">
              Report an Issue
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}