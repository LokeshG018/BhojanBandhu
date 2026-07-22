import { useMemo, useState } from "react";
import {
  FiCheckCircle,
  FiClock,
  FiFilter,
  FiMapPin,
  FiSearch,
  FiTruck,
  FiXCircle,
} from "react-icons/fi";

const deliveries = [
  {
    id: "DEL-1001",
    customer: "Lokesh Gakhre",
    orderId: "ORD-2101",
    partner: "Rahul Sharma",
    address: "IT Park, Nagpur",
    date: "20 Jul 2026",
    time: "12:35 PM",
    duration: "24 mins",
    earning: 120,
    rating: 5,
    status: "Delivered",
  },
  {
    id: "DEL-1002",
    customer: "Sneha Patil",
    orderId: "ORD-2102",
    partner: "Amit Kumar",
    address: "Civil Lines",
    date: "20 Jul 2026",
    time: "1:10 PM",
    duration: "38 mins",
    earning: 160,
    rating: 4,
    status: "Delayed",
  },
  {
    id: "DEL-1003",
    customer: "Rahul Sharma",
    orderId: "ORD-2103",
    partner: "Vikas Singh",
    address: "Dharampeth",
    date: "19 Jul 2026",
    time: "7:40 PM",
    duration: "--",
    earning: 0,
    rating: 0,
    status: "Cancelled",
  },
];

const filters = [
  "All",
  "Delivered",
  "Delayed",
  "Cancelled",
];

const badgeStyle = {
  Delivered: "bg-green-100 text-green-700",
  Delayed: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
};

export default function DeliveryHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredDeliveries = useMemo(() => {
    return deliveries.filter((delivery) => {
      const searchMatch =
        delivery.customer
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        delivery.orderId
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        delivery.id
          .toLowerCase()
          .includes(search.toLowerCase());

      const filterMatch =
        filter === "All"
          ? true
          : delivery.status === filter;

      return searchMatch && filterMatch;
    });
  }, [search, filter]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          Delivery History

        </h1>

        <p className="mt-2 text-stone-500">

          Review completed deliveries,
          monitor delivery performance and
          customer satisfaction.

        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCheckCircle className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Delivered

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              deliveries.filter(
                d => d.status === "Delivered"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiClock className="text-3xl text-yellow-600" />

          <p className="mt-4 text-sm text-stone-500">

            Delayed

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              deliveries.filter(
                d => d.status === "Delayed"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiXCircle className="text-3xl text-red-600" />

          <p className="mt-4 text-sm text-stone-500">

            Cancelled

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              deliveries.filter(
                d => d.status === "Cancelled"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiTruck className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            On-Time Rate

          </p>

          <h2 className="mt-2 text-3xl font-black text-orange-600">

            96%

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
              placeholder="Search deliveries..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex flex-wrap gap-3">

            {filters.map((item) => (

              <button
                key={item}
                onClick={() =>
                  setFilter(item)
                }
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
            {/* Delivery History */}

      <div className="grid gap-6">

        {filteredDeliveries.map((delivery) => (

          <article
            key={delivery.id}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

              {/* Left Section */}

              <div className="flex-1">

                <div className="flex flex-wrap items-center gap-3">

                  <h2 className="text-xl font-bold text-stone-900">

                    {delivery.orderId}

                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      badgeStyle[delivery.status]
                    }`}
                  >
                    {delivery.status}
                  </span>

                </div>

                <p className="mt-4 text-lg font-semibold text-orange-700">

                  {delivery.customer}

                </p>

                <p className="text-sm text-stone-500">

                  Delivery ID : {delivery.id}

                </p>

                <div className="mt-5 grid gap-4 md:grid-cols-2">

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Delivery Partner

                    </p>

                    <p className="mt-1 font-semibold text-stone-700">

                      {delivery.partner}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                      Delivery Time

                    </p>

                    <p className="mt-1 font-semibold text-stone-700">

                      {delivery.date} • {delivery.time}

                    </p>

                  </div>

                  <div className="md:col-span-2 flex items-start gap-3">

                    <FiMapPin className="mt-1 text-orange-600" />

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                        Delivery Address

                      </p>

                      <p className="font-semibold text-stone-700">

                        {delivery.address}

                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* Right Section */}

              <div className="w-full lg:w-72">

                <div className="rounded-2xl bg-stone-50 p-5">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Duration

                    </span>

                    <span className="font-bold text-stone-900">

                      {delivery.duration}

                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Earnings

                    </span>

                    <span className="font-bold text-green-600">

                      ₹{delivery.earning}

                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Rating

                    </span>

                    <span className="flex items-center gap-2 font-bold text-yellow-600">

                      ⭐ {delivery.rating || "--"}

                    </span>

                  </div>

                </div>

                {/* Actions */}

                <div className="mt-5 grid gap-3">

                  <button className="rounded-2xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">

                    View Details

                  </button>

                  <button className="rounded-2xl border border-stone-300 px-5 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-600">

                    Download Invoice

                  </button>

                  <button className="rounded-2xl border border-green-300 bg-green-50 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-100">

                    Contact Customer

                  </button>

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>      {/* Empty State */}

      {filteredDeliveries.length === 0 && (

        <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-20 text-center">

          <FiTruck
            size={60}
            className="mx-auto text-stone-300"
          />

          <h2 className="mt-6 text-2xl font-bold text-stone-800">

            No Deliveries Found

          </h2>

          <p className="mt-3 text-stone-500">

            No delivery records matched your current search or filter.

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

      {filteredDeliveries.length > 0 && (

        <section className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-stone-500">

            Showing

            <span className="mx-1 font-bold text-stone-900">

              {filteredDeliveries.length}

            </span>

            of

            <span className="mx-1 font-bold text-stone-900">

              {deliveries.length}

            </span>

            deliveries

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

      {/* Performance Overview */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Delivery Performance

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Average Delivery Time

            </p>

            <h3 className="mt-2 text-3xl font-black text-green-700">

              27 mins

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Faster than last week

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Customer Satisfaction

            </p>

            <h3 className="mt-2 text-3xl font-black text-blue-700">

              4.8 / 5

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Based on recent deliveries

            </p>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Delivery Success Rate

            </p>

            <h3 className="mt-2 text-3xl font-black text-orange-700">

              96%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Excellent operational performance

            </p>

          </div>

        </div>

      </section>

      {/* Delivery Insights */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Delivery Insights

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              Most deliveries are completed within 30 minutes.
              Continue maintaining food quality and delivery speed
              to improve customer satisfaction and retention.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            View Analytics

          </button>

        </div>

      </section>

      {/* Vendor Summary */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Delivery Summary

            </h2>

            <p className="mt-2 text-stone-500">

              Keep improving delivery efficiency to increase
              customer trust, ratings, and repeat subscriptions.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Export Report

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Download History

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}