import { useMemo, useState } from "react";
import {
  FiCoffee,
  FiDollarSign,
  FiFilter,
  FiPackage,
  FiPlus,
  FiSearch,
  FiShoppingBag,
} from "react-icons/fi";

const meals = [
  {
    id: "ML-101",
    name: "Veg Deluxe Thali",
    category: "Lunch",
    type: "Veg",
    price: 180,
    prepTime: "20 mins",
    stock: 45,
    orders: 156,
    rating: 4.8,
    status: "Available",
  },
  {
    id: "ML-102",
    name: "Paneer Special",
    category: "Dinner",
    type: "Veg",
    price: 220,
    prepTime: "25 mins",
    stock: 12,
    orders: 104,
    rating: 4.7,
    status: "Available",
  },
  {
    id: "ML-103",
    name: "Jain Thali",
    category: "Lunch",
    type: "Jain",
    price: 170,
    prepTime: "18 mins",
    stock: 0,
    orders: 64,
    rating: 4.6,
    status: "Out of Stock",
  },
  {
    id: "ML-104",
    name: "South Indian Combo",
    category: "Breakfast",
    type: "Veg",
    price: 150,
    prepTime: "15 mins",
    stock: 25,
    orders: 98,
    rating: 4.9,
    status: "Available",
  },
];

const filters = [
  "All",
  "Available",
  "Out of Stock",
];

export default function MealManagement() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredMeals = useMemo(() => {

    return meals.filter((meal) => {

      const matchesSearch =
        meal.name.toLowerCase().includes(search.toLowerCase()) ||
        meal.category.toLowerCase().includes(search.toLowerCase()) ||
        meal.id.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All"
          ? true
          : meal.status === filter;

      return matchesSearch && matchesFilter;

    });

  }, [search, filter]);

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-3xl font-extrabold text-stone-900">

            Meal Management

          </h1>

          <p className="mt-2 text-stone-500">

            Manage your meals, pricing,
            availability and inventory.

          </p>

        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

          <FiPlus />

          Add New Meal

        </button>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCoffee className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Total Meals

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {meals.length}

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiPackage className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Available

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              meals.filter(
                meal => meal.status === "Available"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiShoppingBag className="text-3xl text-red-600" />

          <p className="mt-4 text-sm text-stone-500">

            Out of Stock

          </p>

          <h2 className="mt-2 text-3xl font-black">

            {
              meals.filter(
                meal => meal.status === "Out of Stock"
              ).length
            }

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiDollarSign className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            Today's Sales

          </p>

          <h2 className="mt-2 text-3xl font-black">

            ₹12,480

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
              placeholder="Search meals..."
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
            {/* Meal Cards */}

      <div className="grid gap-6">

        {filteredMeals.map((meal) => (

          <article
            key={meal.id}
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
          >

            <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">

              {/* Left Section */}

              <div className="flex flex-1 gap-5">

                {/* Meal Image */}

                <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-orange-100 text-5xl">

                  🍱

                </div>

                <div className="flex-1">

                  <div className="flex flex-wrap items-center gap-3">

                    <h2 className="text-2xl font-bold text-stone-900">

                      {meal.name}

                    </h2>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        meal.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >

                      {meal.status}

                    </span>

                  </div>

                  <p className="mt-2 text-stone-500">

                    Meal ID : {meal.id}

                  </p>

                  <div className="mt-5 grid gap-5 md:grid-cols-2">

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                        Category

                      </p>

                      <p className="mt-1 font-semibold">

                        {meal.category}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                        Meal Type

                      </p>

                      <p className="mt-1 font-semibold">

                        {meal.type}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                        Preparation Time

                      </p>

                      <p className="mt-1 font-semibold">

                        {meal.prepTime}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">

                        Available Stock

                      </p>

                      <p className="mt-1 font-semibold">

                        {meal.stock}

                      </p>

                    </div>

                  </div>

                </div>

              </div>

              {/* Right Section */}

              <div className="w-full xl:w-72">

                <div className="rounded-2xl bg-stone-50 p-5">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Price

                    </span>

                    <span className="text-2xl font-black text-green-700">

                      ₹{meal.price}

                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Orders

                    </span>

                    <span className="font-bold">

                      {meal.orders}

                    </span>

                  </div>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-sm text-stone-500">

                      Rating

                    </span>

                    <span className="font-bold text-yellow-600">

                      ⭐ {meal.rating}

                    </span>

                  </div>

                </div>

                {/* Actions */}

                <div className="mt-5 grid gap-3">

                  <button className="rounded-2xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">

                    View Details

                  </button>

                  <button className="rounded-2xl border border-blue-300 bg-blue-50 px-5 py-3 font-semibold text-blue-700 transition hover:bg-blue-100">

                    Edit Meal

                  </button>

                  <button className="rounded-2xl border border-green-300 bg-green-50 px-5 py-3 font-semibold text-green-700 transition hover:bg-green-100">

                    Duplicate

                  </button>

                  <button className="rounded-2xl border border-yellow-300 bg-yellow-50 px-5 py-3 font-semibold text-yellow-700 transition hover:bg-yellow-100">

                    Toggle Availability

                  </button>

                  <button className="rounded-2xl border border-red-300 bg-red-50 px-5 py-3 font-semibold text-red-700 transition hover:bg-red-100">

                    Delete Meal

                  </button>

                </div>

              </div>

            </div>

          </article>

        ))}

      </div>      {/* Empty State */}

      {filteredMeals.length === 0 && (

        <div className="rounded-3xl border border-dashed border-stone-300 bg-white py-20 text-center">

          <FiCoffee
            size={60}
            className="mx-auto text-stone-300"
          />

          <h2 className="mt-6 text-2xl font-bold text-stone-800">

            No Meals Found

          </h2>

          <p className="mt-3 text-stone-500">

            No meals matched your current search or filters.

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

      {filteredMeals.length > 0 && (

        <section className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">

          <p className="text-sm text-stone-500">

            Showing

            <span className="mx-1 font-bold text-stone-900">

              {filteredMeals.length}

            </span>

            of

            <span className="mx-1 font-bold text-stone-900">

              {meals.length}

            </span>

            meals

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

      {/* Meal Insights */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Meal Performance Insights

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Best Selling Meal

            </p>

            <h3 className="mt-2 text-xl font-black text-green-700">

              Veg Deluxe Thali

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              156 total orders this month.

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Highest Rated

            </p>

            <h3 className="mt-2 text-xl font-black text-blue-700">

              South Indian Combo

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              ⭐ 4.9 average customer rating.

            </p>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Lowest Stock

            </p>

            <h3 className="mt-2 text-xl font-black text-orange-700">

              Paneer Special

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Only 12 meals remaining.

            </p>

          </div>

        </div>

      </section>

      {/* Inventory Summary */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Inventory Summary

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              Keep track of meal availability and stock levels.
              Update inventory regularly to avoid order cancellations
              and improve customer satisfaction.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            Update Inventory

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

              Quickly manage your menu and inventory.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Export Menu

            </button>

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Download Report

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Add New Meal

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}