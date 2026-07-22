import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBarChart2,
  FiBell,
  FiCalendar,
  FiCreditCard,
  FiPackage,
  FiTruck,
} from "react-icons/fi";

const services = [
  {
    icon: FiCalendar,
    title: "Meal Subscriptions",
    text: "Flexible daily, weekly, and monthly meal plans with pause, resume, and customization options.",
  },
  {
    icon: FiPackage,
    title: "Meal Management",
    text: "Vendors can manage menus, pricing, meal availability, and customer preferences from one dashboard.",
  },
  {
    icon: FiTruck,
    title: "Delivery Tracking",
    text: "Track every order from kitchen preparation to doorstep delivery with real-time updates.",
  },
  {
    icon: FiCreditCard,
    title: "Secure Payments",
    text: "Support for UPI, Cards, Wallets, Subscription Billing, Vendor Payouts, and Digital Invoices.",
  },
  {
    icon: FiBell,
    title: "Smart Notifications",
    text: "Receive instant updates for orders, deliveries, subscriptions, and important announcements.",
  },
  {
    icon: FiBarChart2,
    title: "Business Analytics",
    text: "Powerful dashboards with sales, revenue, customer growth, and operational insights.",
  },
];

function Services() {
  return (
    <main className="bg-orange-50">

      {/* ================= HERO ================= */}

      <section className="bg-stone-950 text-white">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
            Our Services
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight">
            Everything Needed
            <br />
            To Run A Modern
            <br />
            Meal Marketplace
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            BhojanBandhu is much more than a food ordering platform.
            It provides subscription management, vendor operations,
            delivery tracking, secure payments, analytics,
            and customer engagement in one ecosystem.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/register"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Get Started
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              Contact Us
              <FiArrowRight />
            </Link>

          </div>

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">

          <h2 className="text-4xl font-extrabold text-stone-900">
            Platform Services
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-stone-600">
            Everything required for customers,
            vendors,
            delivery partners,
            and administrators.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="rounded-[2rem] bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100">

                  <Icon
                    size={30}
                    className="text-orange-600"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-stone-900">
                  {service.title}
                </h3>

                <p className="mt-5 leading-8 text-stone-600">
                  {service.text}
                </p>

              </div>

            );

          })}

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-4xl font-extrabold text-stone-900">
              How BhojanBandhu Works
            </h2>

            <p className="mt-5 text-lg text-stone-600">
              Getting delicious homemade meals is simple.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-4">

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-black text-white">
                1
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Register
              </h3>

              <p className="mt-4 text-stone-600">
                Create your customer or vendor account.
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-black text-white">
                2
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Choose Meals
              </h3>

              <p className="mt-4 text-stone-600">
                Browse verified vendors and subscribe.
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-black text-white">
                3
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Track Delivery
              </h3>

              <p className="mt-4 text-stone-600">
                Receive live updates until your meal arrives.
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-black text-white">
                4
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Enjoy Healthy Food
              </h3>

              <p className="mt-4 text-stone-600">
                Fresh homemade meals delivered every day.
              </p>

            </div>

          </div>

        </div>

      </section>
            {/* ================= ROLE BENEFITS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">

          <h2 className="text-4xl font-extrabold text-stone-900">
            Built For Everyone
          </h2>

          <p className="mt-5 text-lg text-stone-600">
            Every role gets a dedicated experience with powerful tools.
          </p>

        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">

          {/* Customer */}

          <div className="rounded-[2rem] bg-white p-8 shadow-lg">

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
              Customer
            </span>

            <h3 className="mt-6 text-3xl font-extrabold">
              Eat Better Every Day
            </h3>

            <ul className="mt-8 space-y-4 text-stone-600">

              <li>✔ Daily meal subscriptions</li>

              <li>✔ Pause or resume anytime</li>

              <li>✔ Live order tracking</li>

              <li>✔ Secure online payments</li>

              <li>✔ Favorite vendors</li>

              <li>✔ Order history</li>

            </ul>

          </div>

          {/* Vendor */}

          <div className="rounded-[2rem] bg-white p-8 shadow-lg">

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
              Vendor
            </span>

            <h3 className="mt-6 text-3xl font-extrabold">
              Grow Your Business
            </h3>

            <ul className="mt-8 space-y-4 text-stone-600">

              <li>✔ Menu management</li>

              <li>✔ Daily order dashboard</li>

              <li>✔ Inventory tracking</li>

              <li>✔ Customer insights</li>

              <li>✔ Earnings reports</li>

              <li>✔ Business analytics</li>

            </ul>

          </div>

          {/* Admin */}

          <div className="rounded-[2rem] bg-white p-8 shadow-lg">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              Administrator
            </span>

            <h3 className="mt-6 text-3xl font-extrabold">
              Manage The Marketplace
            </h3>

            <ul className="mt-8 space-y-4 text-stone-600">

              <li>✔ Vendor approvals</li>

              <li>✔ Customer management</li>

              <li>✔ Order monitoring</li>

              <li>✔ Revenue analytics</li>

              <li>✔ Reports & insights</li>

              <li>✔ Platform settings</li>

            </ul>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <h2 className="text-4xl font-extrabold">
              Why Choose BhojanBandhu?
            </h2>

            <p className="mt-5 text-lg text-stone-600">
              Designed to simplify food subscriptions while helping local
              vendors grow digitally.
            </p>

          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <h3 className="text-4xl font-black text-orange-600">
                500+
              </h3>

              <p className="mt-3 font-semibold">
                Verified Vendors
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <h3 className="text-4xl font-black text-orange-600">
                10K+
              </h3>

              <p className="mt-3 font-semibold">
                Happy Customers
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <h3 className="text-4xl font-black text-orange-600">
                50K+
              </h3>

              <p className="mt-3 font-semibold">
                Meals Delivered
              </p>

            </div>

            <div className="rounded-3xl bg-orange-50 p-8 text-center">

              <h3 className="text-4xl font-black text-orange-600">
                4.9★
              </h3>

              <p className="mt-3 font-semibold">
                Customer Rating
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="bg-stone-950 py-24 text-white">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-5xl font-extrabold">
            Ready To Experience
            <br />
            Better Homemade Meals?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Join thousands of customers and vendors who trust
            BhojanBandhu for healthy meals, reliable subscriptions,
            and a seamless digital experience.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <Link
              to="/register"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Get Started
            </Link>

            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              Contact Sales
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Services;