import { useMemo, useState } from "react";
import {
  FiFilter,
  FiMapPin,
  FiPhone,
  FiSearch,
  FiShoppingBag,
  FiStar,
  FiUsers,
} from "react-icons/fi";

const customers = [
  {
    id: "CUS-1001",
    name: "Lokesh Gakhre",
    phone: "+91 9876543210",
    location: "Nagpur",
    subscription: "Premium",
    orders: 142,
    rating: 4.9,
    status: "Active",
  },
  {
    id: "CUS-1002",
    name: "Rahul Sharma",
    phone: "+91 9988776655",
    location: "Pune",
    subscription: "Monthly",
    orders: 58,
    rating: 4.7,
    status: "Active",
  },
  {
    id: "CUS-1003",
    name: "Sneha Patil",
    phone: "+91 9123456780",
    location: "Mumbai",
    subscription: "None",
    orders: 11,
    rating: 4.4,
    status: "Inactive",
  },
  {
    id: "CUS-1004",
    name: "Amit Verma",
    phone: "+91 9090909090",
    location: "Nagpur",
    subscription: "Weekly",
    orders: 27,
    rating: 4.8,
    status: "Active",
  },
];

const filters = [
  "All",
  "Active",
  "Inactive",
];

export default function Customers() {

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const filteredCustomers =
    useMemo(() => {

      return customers.filter((customer) => {

        const searchMatch =
          customer.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          customer.id
            .toLowerCase()
            .includes(search.toLowerCase());

        const filterMatch =
          filter === "All"
            ? true
            : customer.status === filter;

        return searchMatch && filterMatch;

      });

    }, [search, filter]);

  return (

    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          Customers

        </h1>

        <p className="mt-2 text-stone-500">

          View and manage customers ordering
          meals from your kitchen.

        </p>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiUsers className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Total Customers

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {customers.length}

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiShoppingBag className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Total Orders

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {customers.reduce(
              (sum, c) => sum + c.orders,
              0
            )}

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiStar className="text-3xl text-yellow-500" />

          <p className="mt-4 text-sm text-stone-500">

            Average Rating

          </p>

          <h2 className="mt-2 text-3xl font-black">

            4.8

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <p className="text-sm text-stone-500">

            Active Customers

          </p>

          <h2 className="mt-3 text-3xl font-black text-orange-600">

            {
              customers.filter(
                c => c.status === "Active"
              ).length
            }

          </h2>

        </div>

      </div>

      {/* Search */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full lg:max-w-md">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <input
              type="text"
              placeholder="Search customer..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex flex-wrap gap-3">

            {filters.map(item => (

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

      </div>
            {/* Customers List */}

      <div className="grid gap-6">

        {filteredCustomers.map((customer) => (

          <article
            key={customer.id}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              {/* Left */}

              <div className="flex items-center gap-5">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-600 text-3xl font-bold text-white">

                  {customer.name.charAt(0)}

                </div>

                <div>

                  <div className="flex flex-wrap items-center gap-3">

                    <h2 className="text-2xl font-bold text-stone-900">

                      {customer.name}

                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        customer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {customer.status}
                    </span>

                  </div>

                  <p className="mt-2 text-sm text-stone-500">

                    Customer ID : {customer.id}

                  </p>

                  <div className="mt-4 flex flex-wrap gap-5">

                    <span className="flex items-center gap-2 text-stone-600">

                      <FiPhone />

                      {customer.phone}

                    </span>

                    <span className="flex items-center gap-2 text-stone-600">

                      <FiMapPin />

                      {customer.location}

                    </span>

                  </div>

                </div>

              </div>

              {/* Right */}

              <div className="grid gap-5 text-center md:grid-cols-3">

                <div>

                  <p className="text-sm text-stone-500">

                    Subscription

                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${
                      customer.subscription === "Premium"
                        ? "bg-purple-100 text-purple-700"
                        : customer.subscription === "Monthly"
                        ? "bg-blue-100 text-blue-700"
                        : customer.subscription === "Weekly"
                        ? "bg-green-100 text-green-700"
                        : "bg-stone-100 text-stone-700"
                    }`}
                  >

                    {customer.subscription}

                  </span>

                </div>

                <div>

                  <p className="text-sm text-stone-500">

                    Orders

                  </p>

                  <h3 className="mt-2 text-2xl font-black text-orange-600">

                    {customer.orders}

                  </h3>

                </div>

                <div>

                  <p className="text-sm text-stone-500">

                    Rating

                  </p>

                  <div className="mt-2 flex items-center justify-center gap-2">

                    <FiStar className="fill-yellow-400 text-yellow-400" />

                    <span className="text-xl font-bold">

                      {customer.rating}

                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* Action Buttons */}

            <div className="mt-8 flex flex-wrap gap-4 border-t border-stone-200 pt-6">

              <button className="rounded-2xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">

                View Profile

              </button>

              <button className="rounded-2xl border border-stone-300 px-5 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-600">

                Order History

              </button>

              <button className="rounded-2xl border border-stone-300 px-5 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-600">

                Message

              </button>

              <button className="rounded-2xl border border-green-300 bg-green-50 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-100">

                Call Customer

              </button>

            </div>

          </article>

        ))}

      </div>
            {/* Empty State */}

      {filteredCustomers.length === 0 && (

        <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-20 text-center">

          <FiUsers
            size={60}
            className="mx-auto text-stone-300"
          />

          <h2 className="mt-6 text-2xl font-bold text-stone-800">

            No Customers Found

          </h2>

          <p className="mt-3 text-stone-500">

            No customers matched your search or filter.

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

      {filteredCustomers.length > 0 && (

        <section className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-stone-500">

            Showing

            <span className="mx-1 font-bold text-stone-900">

              {filteredCustomers.length}

            </span>

            of

            <span className="mx-1 font-bold text-stone-900">

              {customers.length}

            </span>

            customers

          </p>

          <div className="flex items-center gap-2">

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold hover:border-orange-500 hover:text-orange-600">

              Previous

            </button>

            <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white">

              1

            </button>

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold hover:border-orange-500 hover:text-orange-600">

              2

            </button>

            <button className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold hover:border-orange-500 hover:text-orange-600">

              Next

            </button>

          </div>

        </section>

      )}

      {/* Customer Insights */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Customer Insights

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Most Active Customer

            </p>

            <h3 className="mt-2 text-xl font-black text-orange-700">

              Lokesh Gakhre

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              142 completed orders

            </p>

          </div>

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Highest Rated

            </p>

            <h3 className="mt-2 text-xl font-black text-green-700">

              ⭐ 4.9 / 5

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Excellent customer satisfaction

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Premium Subscribers

            </p>

            <h3 className="mt-2 text-xl font-black text-blue-700">

              {
                customers.filter(
                  c => c.subscription === "Premium"
                ).length
              }

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Customers on premium plans

            </p>

          </div>

        </div>

      </section>

      {/* Vendor Tips */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Grow Your Customer Base

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              Deliver meals on time, maintain high food quality,
              respond quickly to customer queries, and encourage
              satisfied customers to leave ratings and reviews.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            View Analytics

          </button>

        </div>

      </section>

    </div>

  );

}