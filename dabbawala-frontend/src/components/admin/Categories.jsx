import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCoffee,
  FiHeart,
  FiHome,
  FiPieChart,
  FiStar,
} from "react-icons/fi";

const categories = [
  {
    title: "North Indian",
    meals: "120+ Meals",
    icon: FiHome,
    color: "bg-orange-100 text-orange-700",
    description:
      "Paneer, Dal, Roti, Sabzi and authentic North Indian home-style meals.",
  },
  {
    title: "South Indian",
    meals: "85+ Meals",
    icon: FiCoffee,
    color: "bg-green-100 text-green-700",
    description:
      "Idli, Dosa, Uttapam, Sambar, Rasam and healthy breakfast options.",
  },
  {
    title: "Healthy Meals",
    meals: "60+ Meals",
    icon: FiHeart,
    color: "bg-red-100 text-red-700",
    description:
      "High protein, low calorie and balanced nutrition meal plans.",
  },
  {
    title: "Diet Plans",
    meals: "45+ Meals",
    icon: FiPieChart,
    color: "bg-blue-100 text-blue-700",
    description:
      "Weight loss, diabetic friendly and customized diet subscriptions.",
  },
];

function Categories() {
  return (
    <main className="bg-orange-50">

      {/* ================= HERO ================= */}

      <section className="bg-stone-950 text-white">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
            Meal Categories
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight">
            Explore Homemade
            <br />
            Meals For Every Taste
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Browse hundreds of delicious homemade meals prepared by
            verified local kitchens. Find healthy, traditional,
            regional, and customized meal plans that fit your lifestyle.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/register"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Start Ordering
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              View Services
              <FiArrowRight />
            </Link>

          </div>

        </div>

      </section>

      {/* ================= SEARCH ================= */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="rounded-[2rem] bg-white p-8 shadow-sm">

          <h2 className="text-3xl font-extrabold">
            Find Your Favorite Meals
          </h2>

          <p className="mt-3 text-stone-600">
            Search categories, cuisines, or meal plans.
          </p>

          <input
            type="text"
            placeholder="Search categories..."
            className="mt-6 w-full rounded-2xl border border-stone-300 px-5 py-4 outline-none focus:border-orange-500"
          />

        </div>

      </section>

      {/* ================= CATEGORY GRID ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {categories.map((category) => {

            const Icon = category.icon;

            return (

              <div
                key={category.title}
                className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${category.color}`}
                >

                  <Icon size={30} />

                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  {category.title}
                </h3>

                <p className="mt-2 font-semibold text-orange-600">
                  {category.meals}
                </p>

                <p className="mt-5 leading-7 text-stone-600">
                  {category.description}
                </p>

                <button className="mt-8 inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-700">

                  Explore

                  <FiArrowRight />

                </button>

              </div>

            );

          })}

        </div>

      </section>
            {/* ================= POPULAR DISHES ================= */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-4xl font-extrabold">
              Popular Meals
            </h2>

            <p className="mt-5 text-lg text-stone-600">
              Most loved homemade meals by our customers.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {[
              {
                name: "Paneer Thali",
                price: "₹180",
                rating: "4.9",
              },
              {
                name: "Veg Biryani",
                price: "₹150",
                rating: "4.8",
              },
              {
                name: "Masala Dosa",
                price: "₹120",
                rating: "4.9",
              },
              {
                name: "Healthy Bowl",
                price: "₹220",
                rating: "5.0",
              },
            ].map((meal) => (

              <div
                key={meal.name}
                className="overflow-hidden rounded-[2rem] bg-stone-50 shadow-sm transition hover:shadow-xl"
              >

                <div className="flex h-48 items-center justify-center bg-orange-100">

                  <span className="text-lg font-bold text-orange-700">
                    Meal Image
                  </span>

                </div>

                <div className="p-6">

                  <h3 className="text-2xl font-bold">
                    {meal.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between">

                    <span className="text-xl font-extrabold text-orange-600">
                      {meal.price}
                    </span>

                    <span className="flex items-center gap-1 font-semibold">

                      <FiStar className="fill-orange-500 text-orange-500" />

                      {meal.rating}

                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">

          <h2 className="text-4xl font-extrabold">
            Why Choose Our Categories?
          </h2>

          <p className="mt-5 text-lg text-stone-600">
            Carefully curated meals from verified local kitchens.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h3 className="text-xl font-bold">
              Fresh Ingredients
            </h3>

            <p className="mt-4 text-stone-600">
              Prepared daily using fresh and locally sourced ingredients.
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h3 className="text-xl font-bold">
              Verified Kitchens
            </h3>

            <p className="mt-4 text-stone-600">
              Every vendor is verified before serving customers.
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h3 className="text-xl font-bold">
              Affordable Pricing
            </h3>

            <p className="mt-4 text-stone-600">
              Quality homemade meals at budget-friendly prices.
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h3 className="text-xl font-bold">
              Flexible Plans
            </h3>

            <p className="mt-4 text-stone-600">
              Subscribe, pause, resume, or cancel anytime.
            </p>

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="bg-white py-20">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-4">

          <div className="rounded-3xl bg-orange-50 p-8 text-center">

            <h3 className="text-5xl font-black text-orange-600">
              500+
            </h3>

            <p className="mt-3 font-semibold">
              Vendors
            </p>

          </div>

          <div className="rounded-3xl bg-orange-50 p-8 text-center">

            <h3 className="text-5xl font-black text-orange-600">
              250+
            </h3>

            <p className="mt-3 font-semibold">
              Meal Categories
            </p>

          </div>

          <div className="rounded-3xl bg-orange-50 p-8 text-center">

            <h3 className="text-5xl font-black text-orange-600">
              10K+
            </h3>

            <p className="mt-3 font-semibold">
              Customers
            </p>

          </div>

          <div className="rounded-3xl bg-orange-50 p-8 text-center">

            <h3 className="text-5xl font-black text-orange-600">
              4.9★
            </h3>

            <p className="mt-3 font-semibold">
              Average Rating
            </p>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="bg-stone-950 py-24 text-white">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-5xl font-extrabold">
            Ready To Discover
            <br />
            Homemade Goodness?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Browse hundreds of homemade meals,
            subscribe to your favorite vendors,
            and enjoy fresh food delivered every day.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <Link
              to="/register"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Start Ordering
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              Become a Vendor
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Categories;