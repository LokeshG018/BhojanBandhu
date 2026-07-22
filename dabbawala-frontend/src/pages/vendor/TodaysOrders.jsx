import { useMemo, useState } from "react";
import {
  FiCheckCircle,
  FiClock,
  FiFilter,
  FiSearch,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

const orders = [
  {
    id: "ORD-2101",
    customer: "Lokesh Gakhre",
    meal: "Veg Deluxe Thali",
    quantity: 2,
    amount: 260,
    orderTime: "12:05 PM",
    deliveryTime: "12:45 PM",
    payment: "Paid",
    status: "Preparing",
  },
  {
    id: "ORD-2102",
    customer: "Rahul Sharma",
    meal: "Paneer Combo",
    quantity: 1,
    amount: 180,
    orderTime: "12:20 PM",
    deliveryTime: "01:00 PM",
    payment: "Paid",
    status: "Pending",
  },
  {
    id: "ORD-2103",
    customer: "Sneha Patil",
    meal: "Family Meal",
    quantity: 1,
    amount: 499,
    orderTime: "01:10 PM",
    deliveryTime: "02:00 PM",
    payment: "Pending",
    status: "Ready",
  },
  {
    id: "ORD-2104",
    customer: "Amit Verma",
    meal: "South Indian Combo",
    quantity: 3,
    amount: 540,
    orderTime: "11:40 AM",
    deliveryTime: "12:20 PM",
    payment: "Paid",
    status: "Delivered",
  },
];

const filters = [
  "All",
  "Pending",
  "Preparing",
  "Ready",
  "Delivered",
];

const badgeStyle = {
  Pending: "bg-yellow-100 text-yellow-700",
  Preparing: "bg-blue-100 text-blue-700",
  Ready: "bg-green-100 text-green-700",
  Delivered: "bg-orange-100 text-orange-700",
};

export default function TodaysOrders() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchMatch =
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.meal.toLowerCase().includes(search.toLowerCase());

      const filterMatch =
        filter === "All" ? true : order.status === filter;

      return searchMatch && filterMatch;
    });
  }, [search, filter]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          Today's Orders

        </h1>

        <p className="mt-2 text-stone-500">

          Manage today's incoming orders and update their
          preparation and delivery status.

        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiShoppingBag className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Total Orders

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {orders.length}

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiClock className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            Preparing

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              orders.filter(
                o => o.status === "Preparing"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCheckCircle className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Ready

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              orders.filter(
                o => o.status === "Ready"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiTruck className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Delivered

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              orders.filter(
                o => o.status === "Delivered"
              ).length
            }

          </h2>

        </div>

      </div>

      {/* Search & Filter */}

      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full lg:max-w-md">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <input
              type="text"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex flex-wrap gap-3">

            {filters.map((item) => (

              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2 font-semibold transition ${
                  filter === item
                    ? "bg-orange-600 text-white"
                    : "border border-stone-300 hover:border-orange-500"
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

      </section>
            {/* Today's Orders */}

      <div className="grid gap-6">

        {filteredOrders.map((order) => (

          <article
            key={order.id}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >

            <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">

              {/* Left Section */}

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-xl font-bold text-stone-900">

                    {order.id}

                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      badgeStyle[order.status]
                    }`}
                  >

                    {order.status}

                  </span>

                </div>

                <h3 className="mt-5 text-2xl font-bold text-orange-700">

                  {order.customer}

                </h3>

                <p className="mt-2 text-stone-600">

                  {order.meal}

                </p>

                <div className="mt-6 grid gap-5 md:grid-cols-2">

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Quantity

                    </p>

                    <p className="mt-1 font-semibold text-stone-800">

                      {order.quantity}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Amount

                    </p>

                    <p className="mt-1 text-xl font-bold text-green-700">

                      ₹{order.amount}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Order Time

                    </p>

                    <p className="mt-1 font-semibold text-stone-800">

                      {order.orderTime}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Delivery Time

                    </p>

                    <p className="mt-1 font-semibold text-stone-800">

                      {order.deliveryTime}

                    </p>

                  </div>

                </div>

              </div>

              {/* Right Section */}

              <div className="w-full xl:w-72">

                <div className="rounded-2xl bg-stone-50 p-5">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Payment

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

                  <div className="mt-5 flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Status

                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        badgeStyle[order.status]
                      }`}
                    >

                      {order.status}

                    </span>

                  </div>

                </div>

                {/* Actions */}

                <div className="mt-5 grid gap-3">

                  <button className="rounded-2xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">

                    View Details

                  </button>

                  <button className="rounded-2xl border border-blue-300 bg-blue-50 px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-100">

                    Accept Order

                  </button>

                  <button className="rounded-2xl border border-yellow-300 bg-yellow-50 px-5 py-3 font-semibold text-yellow-700 transition hover:bg-yellow-100">

                    Start Preparing

                  </button>

                  <button className="rounded-2xl border border-green-300 bg-green-50 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-100">

                    Mark Ready

                  </button>

                  <button className="rounded-2xl border border-orange-300 bg-orange-50 px-5 py-3 font-semibold text-orange-700 transition hover:bg-orange-100">

                    Dispatch Order

                  </button>

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>
            {/* Empty State */}

      {filteredOrders.length === 0 && (

        <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-20 text-center">

          <FiShoppingBag
            size={60}
            className="mx-auto text-stone-300"
          />

          <h2 className="mt-6 text-2xl font-bold text-stone-800">

            No Orders Found

          </h2>

          <p className="mt-3 text-stone-500">

            No orders match your current search or filter.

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

        <section className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-stone-500">

            Showing

            <span className="mx-1 font-bold text-stone-900">

              {filteredOrders.length}

            </span>

            of

            <span className="mx-1 font-bold text-stone-900">

              {orders.length}

            </span>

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

        </section>

      )}

      {/* Kitchen Performance */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Kitchen Performance

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Orders Completed

            </p>

            <h3 className="mt-2 text-3xl font-black text-green-700">

              24

            </h3>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Preparing

            </p>

            <h3 className="mt-2 text-3xl font-black text-blue-700">

              8

            </h3>

          </div>

          <div className="rounded-2xl bg-yellow-50 p-6">

            <p className="text-sm text-stone-500">

              Average Prep Time

            </p>

            <h3 className="mt-2 text-3xl font-black text-yellow-700">

              18 min

            </h3>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              On-Time Delivery

            </p>

            <h3 className="mt-2 text-3xl font-black text-orange-700">

              97%

            </h3>

          </div>

        </div>

      </section>

      {/* Daily Summary */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Today's Summary

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              You've received <strong>28 orders</strong> today with an estimated
              revenue of <strong>₹5,480</strong>. Most lunch orders have already
              been prepared, and delivery performance is currently above target.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            View Full Report

          </button>

        </div>

      </section>

      {/* Quick Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Quick Actions

            </h2>

            <p className="mt-2 text-stone-500">

              Access frequently used order management actions.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Print Kitchen Orders

            </button>

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Export Orders

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Refresh Orders

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}
