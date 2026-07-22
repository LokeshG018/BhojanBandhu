import {
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiClock,
  FiHeart,
  FiMapPin,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const stats = [
  {
    number: "10K+",
    title: "Happy Customers",
    description: "Families enjoying healthy homemade meals every day.",
  },
  {
    number: "500+",
    title: "Verified Vendors",
    description: "Trusted home chefs and dabbawalas across the city.",
  },
  {
    number: "50K+",
    title: "Orders Delivered",
    description: "Fresh meals delivered safely and on time.",
  },
  {
    number: "99%",
    title: "Customer Satisfaction",
    description: "Built on trust, quality, and consistency.",
  },
];

const values = [
  {
    icon: FiHeart,
    title: "Homemade Quality",
    description:
      "Every meal is prepared with care by verified home kitchens and trusted vendors.",
  },
  {
    icon: FiShield,
    title: "Food Safety",
    description:
      "Strict hygiene standards, vendor verification, and secure payment systems.",
  },
  {
    icon: FiClock,
    title: "On-Time Delivery",
    description:
      "Reliable delivery partners ensure meals reach customers fresh and on schedule.",
  },
  {
    icon: FiUsers,
    title: "Community Driven",
    description:
      "Supporting local home chefs while providing healthy food to customers.",
  },
];

function About() {
  return (
    <main className="bg-orange-50">

      {/* HERO */}

      <section className="bg-stone-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">

          <div>
            <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
              About BhojanBandhu
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight">
              Bringing Homemade Food
              <span className="block text-orange-500">
                Closer to Everyone.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-stone-300">
              BhojanBandhu is an enterprise food marketplace connecting
              customers with trusted local home chefs, tiffin providers, and
              professional dabbawalas through one intelligent digital platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/register"
                className="rounded-full bg-orange-600 px-7 py-3 font-bold text-white transition hover:bg-orange-700"
              >
                Get Started
              </Link>

              <Link
                to="/services"
                className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 font-bold transition hover:border-orange-500 hover:text-orange-400"
              >
                Explore Services
                <FiArrowRight />
              </Link>

            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1200"
              alt="Homemade Indian Food"
              className="rounded-[2rem] shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* STORY */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
            alt="Kitchen"
            className="rounded-[2rem]"
          />

          <div>

            <span className="text-sm font-bold uppercase tracking-wider text-orange-600">
              Our Story
            </span>

            <h2 className="mt-4 text-4xl font-extrabold text-stone-900">
              Built for Healthy Food.
              <br />
              Built for Local Communities.
            </h2>

            <p className="mt-6 leading-8 text-stone-600">
              Millions of people struggle to find fresh, affordable, and
              trustworthy homemade food every day. At the same time,
              thousands of talented home chefs and local tiffin providers
              lack a digital platform to grow their businesses.
            </p>

            <p className="mt-6 leading-8 text-stone-600">
              BhojanBandhu bridges this gap by creating an intelligent
              marketplace where customers can discover quality meals,
              vendors can manage their businesses digitally,
              and administrators ensure transparency,
              safety, and reliability across the platform.
            </p>

          </div>

        </div>

      </section>

      {/* MISSION & VISION */}

      <section className="bg-white py-20">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">

          <div className="rounded-3xl border border-stone-200 bg-orange-50 p-8">

            <FiAward
              size={42}
              className="text-orange-600"
            />

            <h3 className="mt-6 text-3xl font-bold">
              Our Mission
            </h3>

            <p className="mt-4 leading-8 text-stone-600">
              To empower local food entrepreneurs while delivering
              healthy, affordable, and homemade meals through
              technology-driven logistics and smart digital experiences.
            </p>

          </div>

          <div className="rounded-3xl border border-stone-200 bg-stone-50 p-8">

            <FiMapPin
              size={42}
              className="text-orange-600"
            />

            <h3 className="mt-6 text-3xl font-bold">
              Our Vision
            </h3>

            <p className="mt-4 leading-8 text-stone-600">
              To become India's most trusted homemade food marketplace,
              enabling every household to access nutritious meals while
              supporting thousands of local food businesses.
            </p>

          </div>

        </div>

      </section>

      {/* STATISTICS */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">

          <h2 className="text-4xl font-extrabold">
            Platform in Numbers
          </h2>

          <p className="mt-4 text-lg text-stone-600">
            Growing every day with customers, vendors, and successful deliveries.
          </p>

        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => (

            <div
              key={item.title}
              className="rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm"
            >

              <h3 className="text-5xl font-black text-orange-600">
                {item.number}
              </h3>

              <p className="mt-4 text-xl font-bold">
                {item.title}
              </p>

              <p className="mt-3 text-sm leading-7 text-stone-600">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </section>
            {/* CORE VALUES */}

      <section className="bg-stone-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
              Our Values
            </span>

            <h2 className="mt-6 text-4xl font-extrabold">
              What Drives BhojanBandhu
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-stone-300">
              Every feature we build is guided by these principles.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl bg-white/5 p-8 backdrop-blur transition hover:bg-white/10"
                >
                  <Icon
                    size={38}
                    className="text-orange-500"
                  />

                  <h3 className="mt-6 text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-stone-300">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <span className="font-bold uppercase tracking-wider text-orange-600">
              Why Choose BhojanBandhu
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-stone-900">
              More Than Just Food Delivery
            </h2>

          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {[
              "Verified Home Chefs & Vendors",
              "Healthy Homemade Meals",
              "Affordable Daily Subscription Plans",
              "Secure Digital Payments",
              "Real-Time Order Tracking",
              "Dedicated Customer Support",
            ].map((feature) => (

              <div
                key={feature}
                className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-stone-50 p-6"
              >
                <FiCheckCircle
                  size={26}
                  className="mt-1 text-green-600"
                />

                <div>

                  <h3 className="font-bold text-stone-900">
                    {feature}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Designed to provide a reliable, transparent and
                    customer-focused experience every single day.
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="bg-orange-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-4xl font-extrabold">
              How BhojanBandhu Works
            </h2>

            <p className="mt-4 text-lg text-stone-600">
              Simple, reliable and built around your daily routine.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">

            {[
              "Register",
              "Browse Meals",
              "Place Order",
              "Enjoy Fresh Food",
            ].map((step, index) => (

              <div
                key={step}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-black text-white">
                  {index + 1}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {step}
                </h3>

                <p className="mt-3 text-sm leading-6 text-stone-600">
                  Experience a seamless journey from registration
                  to healthy homemade meals delivered on time.
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="bg-stone-950 py-24 text-center text-white">

        <div className="mx-auto max-w-4xl px-6">

          <h2 className="text-5xl font-extrabold">
            Ready to Join BhojanBandhu?
          </h2>

          <p className="mt-6 text-lg leading-8 text-stone-300">
            Whether you're looking for nutritious homemade meals
            or planning to grow your food business,
            BhojanBandhu is built for you.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              to="/register"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold transition hover:bg-orange-700"
            >
              Create Account
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              Contact Us
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;