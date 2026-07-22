import {
  FiShield,
  FiClock,
  FiTruck,
  FiAward,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";

import Button from "../common/Button";

const reasons = [
  {
    icon: <FiShield />,
    title: "Verified Vendors",
    description:
      "Every tiffin provider is verified before joining the marketplace, ensuring quality and reliability.",
  },
  {
    icon: <FiClock />,
    title: "Always On Time",
    description:
      "Track deliveries in real time and receive fresh meals without unnecessary delays.",
  },
  {
    icon: <FiTruck />,
    title: "Smart Delivery",
    description:
      "Optimized delivery routes help ensure your meals arrive hot and fresh.",
  },
  {
    icon: <FiAward />,
    title: "Quality Assurance",
    description:
      "Meals are prepared following hygiene standards and customer feedback is continuously monitored.",
  },
];

const highlights = [
  "Multiple verified tiffin providers",
  "Flexible daily, weekly & monthly plans",
  "Secure online payments",
  "Real-time order tracking",
  "Vendor performance monitoring",
  "Dedicated customer support",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-stone-50 py-24">
      <div className="mx-auto max-w-7xl px-4">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
              Why Choose BhojanBandhu
            </span>

            <h2 className="mt-6 text-5xl font-black text-stone-900">

              More Than Just
              <span className="block text-orange-600">
                A Tiffin Service
              </span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-stone-600">

              BhojanBandhu is an enterprise marketplace that
              connects customers, vendors, and administrators
              through one powerful digital platform.

            </p>

            <div className="mt-10 grid gap-4">

              {highlights.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-4"
                >

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">

                    <FiCheckCircle className="text-green-600" />

                  </div>

                  <span className="font-medium text-stone-700">

                    {item}

                  </span>

                </div>

              ))}

            </div>

            <div className="mt-12">

              <Button
                size="lg"
              >
                Join BhojanBandhu
              </Button>

            </div>

          </div>

          {/* Right */}

          <div className="grid gap-6 sm:grid-cols-2">

            {reasons.map((reason) => (

              <div
                key={reason.title}
                className="rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-orange-600">

                  {reason.icon}

                </div>

                <h3 className="mt-6 text-2xl font-bold text-stone-900">

                  {reason.title}

                </h3>

                <p className="mt-4 leading-7 text-stone-600">

                  {reason.description}

                </p>

              </div>

            ))}

            {/* Highlight Card */}

            <div className="rounded-3xl bg-orange-600 p-8 text-white shadow-lg sm:col-span-2">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl">

                  <FiUsers />

                </div>

                <div>

                  <h3 className="text-3xl font-black">

                    Join Thousands

                  </h3>

                  <p className="mt-2 text-orange-100">

                    Become part of a growing community of customers,
                    vendors, and delivery partners across India.

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}