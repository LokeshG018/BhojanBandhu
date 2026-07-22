import { Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { mealPlans } from "../../data/mockData";

function Pricing() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-bold text-orange-700">Pricing</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-stone-950 sm:text-5xl">Meal plans that stay affordable and flexible.</h1>
        <p className="mt-6 text-lg leading-8 text-stone-600">Use this pricing UI with mock data now. Later, plan prices can come directly from your Spring Boot backend.</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {mealPlans.map((plan, index) => (
          <article key={plan.name} className={`rounded-3xl border p-6 shadow-sm ${index === 0 ? "border-orange-300 bg-orange-50" : "border-stone-200 bg-white"}`}>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-orange-700">{plan.tag}</span>
            <h2 className="mt-5 text-2xl font-extrabold text-stone-950">{plan.name}</h2>
            <p className="mt-3 text-stone-600">{plan.description}</p>
            <div className="mt-6"><span className="text-4xl font-extrabold">{plan.price}</span><span className="font-medium text-stone-500">{plan.period}</span></div>
            <div className="mt-6 grid gap-3">
              {plan.features.map((feature) => <span key={feature} className="flex items-center gap-2 text-sm font-semibold"><FiCheckCircle className="text-green-600" /> {feature}</span>)}
            </div>
            <Link to="/register" className="mt-8 inline-flex w-full justify-center rounded-full bg-orange-600 px-5 py-3 font-bold text-white hover:bg-orange-700">Choose plan</Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
