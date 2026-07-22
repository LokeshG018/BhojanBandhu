import {
  FiShoppingBag,
  FiClock,
  FiMapPin,
  FiShield,
  FiSmartphone,
  FiUsers,
} from "react-icons/fi";

import Card from "../common/Card";

const features = [
  {
    icon: <FiShoppingBag />,
    title: "Multiple Tiffin Providers",
    description:
      "Compare meals, pricing, ratings, and menus from verified local tiffin providers.",
  },
  {
    icon: <FiClock />,
    title: "Daily Fresh Meals",
    description:
      "Enjoy hygienic, freshly prepared meals delivered on time every day.",
  },
  {
    icon: <FiMapPin />,
    title: "Live Delivery Tracking",
    description:
      "Track every delivery in real time from preparation to your doorstep.",
  },
  {
    icon: <FiShield />,
    title: "Secure Payments",
    description:
      "Pay confidently with secure online payment gateways and subscription billing.",
  },
  {
    icon: <FiUsers />,
    title: "Vendor Dashboard",
    description:
      "Vendors can manage menus, orders, earnings, customers, and subscriptions from one dashboard.",
  },
  {
    icon: <FiSmartphone />,
    title: "Modern Experience",
    description:
      "Responsive, fast, and easy-to-use platform built for customers, vendors, and administrators.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-stone-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            Platform Features
          </span>

          <h2 className="mt-6 text-5xl font-black text-stone-900">
            Everything You Need For
            <span className="block text-orange-600">
              Smart Meal Delivery
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-stone-600">
            BhojanBandhu connects customers with trusted local tiffin
            providers through a modern marketplace designed for convenience,
            transparency, and reliability.
          </p>

        </div>

        {/* Feature Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => (

            <Card
              key={feature.title}
              hover
              className="h-full"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-orange-600">

                {feature.icon}

              </div>

              <h3 className="mt-8 text-2xl font-bold text-stone-900">

                {feature.title}

              </h3>

              <p className="mt-4 leading-7 text-stone-600">

                {feature.description}

              </p>

            </Card>

          ))}

        </div>

      </div>
    </section>
  );
}