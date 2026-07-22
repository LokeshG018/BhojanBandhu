import CountUp from "react-countup";
import {
  FiUsers,
  FiShoppingBag,
  FiTruck,
  FiStar,
} from "react-icons/fi";

const statistics = [
  {
    icon: <FiUsers />,
    value: 10000,
    suffix: "+",
    title: "Happy Customers",
    description: "Customers enjoying fresh meals every day.",
  },
  {
    icon: <FiShoppingBag />,
    value: 250,
    suffix: "+",
    title: "Verified Vendors",
    description: "Trusted local tiffin providers across the city.",
  },
  {
    icon: <FiTruck />,
    value: 50000,
    suffix: "+",
    title: "Meals Delivered",
    description: "Fresh meals successfully delivered on time.",
  },
  {
    icon: <FiStar />,
    value: 4.9,
    decimals: 1,
    title: "Customer Rating",
    description: "Average rating from satisfied customers.",
  },
];

export default function Statistics() {
  return (
    <section className="bg-gradient-to-r from-orange-600 to-orange-700 py-24 text-white">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <h2 className="text-5xl font-black">

            Trusted By Thousands

          </h2>

          <p className="mt-6 text-lg leading-8 text-orange-100">

            Every day BhojanBandhu connects customers,
            vendors, and delivery partners through one
            unified marketplace.

          </p>

        </div>

        {/* Statistics */}

        <div className="mt-20 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {statistics.map((stat) => (

            <div
              key={stat.title}
              className="rounded-3xl bg-white/10 p-8 text-center backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:bg-white/15"
            >

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-4xl">

                {stat.icon}

              </div>

              <h3 className="mt-8 text-5xl font-black">

                <CountUp
                  end={stat.value}
                  duration={2.5}
                  decimals={stat.decimals || 0}
                />

                {stat.suffix}

              </h3>

              <h4 className="mt-4 text-xl font-bold">

                {stat.title}

              </h4>

              <p className="mt-4 leading-7 text-orange-100">

                {stat.description}

              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}