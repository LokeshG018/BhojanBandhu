import {
  FiSearch,
  FiShoppingCart,
  FiCreditCard,
  FiTruck,
} from "react-icons/fi";

const steps = [
  {
    id: "01",
    icon: <FiSearch />,
    title: "Discover Providers",
    description:
      "Browse verified local tiffin providers, compare menus, prices, ratings, and meal plans.",
  },
  {
    id: "02",
    icon: <FiShoppingCart />,
    title: "Choose Your Plan",
    description:
      "Select daily, weekly, or monthly meal subscriptions that fit your lifestyle and budget.",
  },
  {
    id: "03",
    icon: <FiCreditCard />,
    title: "Secure Payment",
    description:
      "Complete your order using our secure payment gateway and instantly confirm your subscription.",
  },
  {
    id: "04",
    icon: <FiTruck />,
    title: "Enjoy Fresh Delivery",
    description:
      "Track your order in real time and receive fresh, home-cooked meals at your doorstep.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl font-black text-stone-900">
            Order Fresh Meals
            <span className="block text-orange-600">
              In Four Simple Steps
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-stone-600">
            BhojanBandhu makes finding, subscribing to,
            and receiving delicious home-cooked meals
            simple and hassle-free.
          </p>

        </div>

        {/* Steps */}

        <div className="relative mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step, index) => (

            <div
              key={step.id}
              className="relative"
            >

              {/* Connecting Line */}

              {index !== steps.length - 1 && (
                <div className="absolute left-[70%] top-12 hidden h-1 w-[60%] bg-orange-200 xl:block"></div>
              )}

              <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                {/* Step Number */}

                <span className="inline-flex rounded-full bg-orange-600 px-4 py-2 text-sm font-bold text-white">

                  {step.id}

                </span>

                {/* Icon */}

                <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-100 text-4xl text-orange-600">

                  {step.icon}

                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-stone-900">

                  {step.title}

                </h3>

                {/* Description */}

                <p className="mt-4 leading-7 text-stone-600">

                  {step.description}

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}