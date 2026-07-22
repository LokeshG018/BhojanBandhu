import { useMemo, useState } from "react";
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiDownload,
  FiCoffee,
  FiGrid,
  FiDollarSign,
  FiCheckCircle,
  FiImage,
} from "react-icons/fi";

const meals = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300",
    name: "Veg Thali",
    category: "Lunch",
    vendor: "Sharma Kitchen",
    type: "Veg",
    price: "₹120",
    status: "Available",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300",
    name: "Paneer Biryani",
    category: "Dinner",
    vendor: "Annapurna Foods",
    type: "Veg",
    price: "₹180",
    status: "Available",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1604908176997-431d5e7f4b16?w=300",
    name: "Chicken Curry",
    category: "Dinner",
    vendor: "Home Kitchen",
    type: "Non-Veg",
    price: "₹220",
    status: "Unavailable",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300",
    name: "Poha Breakfast",
    category: "Breakfast",
    vendor: "Nagpur Tiffins",
    type: "Veg",
    price: "₹70",
    status: "Available",
  },
];

export default function ManageMeals() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredMeals = useMemo(() => {
    return meals.filter((meal) => {
      const matchesSearch =
        meal.name.toLowerCase().includes(search.toLowerCase()) ||
        meal.vendor.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ? true : meal.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Manage Meals
          </h1>

          <p className="mt-2 text-stone-500">
            Create, update and manage all meals available in the marketplace.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">
            <FiDownload />
            Export
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">
            <FiPlus />
            Add Meal
          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Meals"
          value="245"
          icon={<FiCoffee />}
          color="orange"
        />

        <StatCard
          title="Available"
          value="219"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="Categories"
          value="18"
          icon={<FiGrid />}
          color="blue"
        />

        <StatCard
          title="Average Price"
          value="₹145"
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
              placeholder="Search meals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex gap-3">

            <button className="flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 hover:border-orange-500">
              <FiFilter />
              Filters
            </button>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >
              <option>All</option>
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
            </select>

          </div>

        </div>

      </div>

      {/* Meals Table */}

      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

              <th className="px-6 py-5">Meal</th>

              <th>Category</th>

              <th>Vendor</th>

              <th>Type</th>

              <th>Price</th>

              <th>Status</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredMeals.map((meal) => (

              <tr
                key={meal.id}
                className="border-t border-stone-200 hover:bg-orange-50/40"
              >

                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <img
                      src={meal.image}
                      alt={meal.name}
                      className="h-14 w-14 rounded-xl object-cover"
                    />

                    <div>

                      <p className="font-bold text-stone-900">
                        {meal.name}
                      </p>

                      <p className="text-sm text-stone-500">
                        Meal ID #{meal.id}
                      </p>

                    </div>

                  </div>

                </td>

                <td>{meal.category}</td>

                <td>{meal.vendor}</td>

                <td>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      meal.type === "Veg"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {meal.type}
                  </span>
                </td>

                <td>{meal.price}</td>

                <td>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      meal.status === "Available"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {meal.status}
                  </span>
                </td>

                <td className="text-center"></td>
                                  <div className="flex items-center justify-center gap-2">

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-blue-100 hover:text-blue-700"
                      title="View Meal"
                    >
                      <FiImage />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-orange-100 hover:text-orange-700"
                      title="Edit Meal"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-red-100 hover:text-red-700"
                      title="Delete Meal"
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

            {filteredMeals.length === 0 && (

              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >

                  <FiCoffee className="mx-auto mb-4 text-5xl text-stone-300" />

                  <h3 className="text-xl font-bold text-stone-700">
                    No Meals Found
                  </h3>

                  <p className="mt-2 text-stone-500">
                    Try changing your search or category filter.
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
          <strong>{filteredMeals.length}</strong> of{" "}
          <strong>{meals.length}</strong> meals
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