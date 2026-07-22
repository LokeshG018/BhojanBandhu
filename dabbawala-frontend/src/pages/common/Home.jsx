import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle, FiClock, FiMapPin, FiShield, FiStar, FiTruck } from "react-icons/fi";
import { mealPlans, stats, testimonials, vendors } from "../../data/mockData";

const steps = [
  { title: "Pick your plan", text: "Choose daily lunch, dinner, family meals, or fitness-focused tiffins." },
  { title: "Set preferences", text: "Select veg, Jain, spice level, delivery slot, and pause dates." },
  { title: "Track every meal", text: "Get live status from kitchen acceptance to doorstep delivery." },
];

function Home() {
  return (
    <div className="overflow-hidden">
      <section className="food-card-gradient">
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-700 shadow-sm">
              <FiShield /> Verified home kitchens and dabbawalas
            </span>
            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Homemade meal subscriptions for busy Indian lives.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              Smart Dabbawala connects customers with trusted local kitchens for daily tiffins, flexible subscriptions, and transparent delivery tracking.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-4 font-bold text-white shadow-lg shadow-orange-600/20 transition hover:bg-orange-700">
                Start your meal plan <FiArrowRight />
              </Link>
              <Link to="/services" className="focus-ring inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-7 py-4 font-bold text-stone-800 transition hover:border-orange-300 hover:text-orange-700">
                Explore services
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white bg-white/80 p-4 shadow-sm backdrop-blur">
                  <strong className="block text-2xl font-extrabold text-stone-950">{item.value}</strong>
                  <span className="text-sm font-medium text-stone-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-8 hidden rounded-3xl bg-green-600 p-5 text-white shadow-xl lg:block">
              <FiTruck size={24} />
              <p className="mt-2 text-sm font-bold">96% on-time</p>
            </div>
            <div className="rounded-[2rem] border border-orange-100 bg-white p-5 shadow-2xl shadow-orange-950/10">
              <div className="rounded-[1.5rem] bg-stone-950 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-bold">Today&apos;s lunch</span>
                  <span className="flex items-center gap-1 text-sm text-yellow-300"><FiStar /> 4.8</span>
                </div>
                <h2 className="mt-8 text-3xl font-extrabold">Balanced Maharashtrian Thali</h2>
                <p className="mt-3 text-stone-300">2 rotis, dal tadka, seasonal sabzi, jeera rice, salad, pickle.</p>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {vendors.slice(0, 2).map((vendor) => (
                  <div key={vendor.name} className="rounded-2xl border border-stone-200 p-4">
                    <div className="h-28 rounded-2xl bg-gradient-to-br from-orange-100 via-yellow-50 to-green-100" />
                    <h3 className="mt-4 font-extrabold text-stone-950">{vendor.name}</h3>
                    <p className="mt-1 text-sm text-stone-500">{vendor.speciality}</p>
                    <div className="mt-3 flex items-center justify-between text-sm font-bold">
                      <span className="flex items-center gap-1 text-yellow-600"><FiStar /> {vendor.rating}</span>
                      <span className="flex items-center gap-1 text-stone-500"><FiMapPin /> {vendor.area}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-bold text-orange-700">How it works</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl">Subscription meals without daily decision fatigue.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-stone-200 bg-stone-50 p-6">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-600 font-extrabold text-white">{index + 1}</span>
                <h3 className="mt-6 text-xl font-extrabold text-stone-950">{step.title}</h3>
                <p className="mt-3 leading-7 text-stone-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-bold text-green-700">Meal plans</p>
              <h2 className="mt-3 text-3xl font-extrabold text-stone-950 sm:text-4xl">Built for students, offices, families, and fitness goals.</h2>
            </div>
            <Link to="/pricing" className="font-bold text-orange-700 hover:text-orange-800">View pricing →</Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {mealPlans.map((plan) => (
              <article key={plan.name} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-950/10">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-700">{plan.tag}</span>
                <h3 className="mt-5 text-2xl font-extrabold text-stone-950">{plan.name}</h3>
                <p className="mt-3 min-h-14 text-stone-600">{plan.description}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-stone-950">{plan.price}</span>
                  <span className="pb-1 font-medium text-stone-500">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-green-700">{plan.meals}</p>
                <div className="mt-6 grid gap-3">
                  {plan.features.map((feature) => (
                    <span key={feature} className="flex items-center gap-2 text-sm font-semibold text-stone-700"><FiCheckCircle className="text-green-600" /> {feature}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="font-bold text-orange-300">For vendors</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Run your tiffin business from one clean dashboard.</h2>
              <p className="mt-5 leading-8 text-stone-300">Accept orders, manage menus, view subscribers, track delivery history, and understand earnings without spreadsheet chaos.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {["Today&apos;s prep list", "Subscriber preferences", "Payout insights"].map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <FiClock className="text-orange-300" size={26} />
                  <h3 className="mt-5 text-lg font-extrabold" dangerouslySetInnerHTML={{ __html: item }} />
                  <p className="mt-3 text-sm leading-6 text-stone-400">Operational clarity designed for real kitchen workflows.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-stone-950 sm:text-4xl">Loved by customers and local kitchens.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="rounded-3xl border border-stone-200 p-6">
                <blockquote className="leading-7 text-stone-700">“{item.quote}”</blockquote>
                <figcaption className="mt-6">
                  <strong className="block text-stone-950">{item.name}</strong>
                  <span className="text-sm text-stone-500">{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
