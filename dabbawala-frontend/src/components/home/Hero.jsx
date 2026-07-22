import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiPlayCircle,
  FiUsers,
  FiShoppingBag,
  FiTruck,
  FiStar,
} from "react-icons/fi";

import Button from "../common/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-stone-100">

      {/* Background */}

      <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl"></div>

      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 lg:py-32">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <div>

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">

              🍱 India's Smart Tiffin Marketplace

            </span>

            <h1 className="mt-8 text-5xl font-black leading-tight text-stone-900 lg:text-6xl">

              Fresh Home-Cooked Meals
              <span className="block text-orange-600">

                Delivered Every Day

              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-stone-600">

              Discover trusted local tiffin providers, compare meal plans,
              subscribe online, and track deliveries—all from one
              enterprise-grade platform.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link to="/register">

                <Button
                  size="lg"
                  rightIcon={<FiArrowRight />}
                >
                  Get Started
                </Button>

              </Link>

              <Link to="/about">

                <Button
                  variant="outline"
                  size="lg"
                  leftIcon={<FiPlayCircle />}
                >
                  Learn More
                </Button>

              </Link>

            </div>

            {/* Stats */}

            <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">

              <Stat
                icon={<FiUsers />}
                number="10K+"
                label="Customers"
              />

              <Stat
                icon={<FiShoppingBag />}
                number="150+"
                label="Vendors"
              />

              <Stat
                icon={<FiTruck />}
                number="50K+"
                label="Deliveries"
              />

              <Stat
                icon={<FiStar />}
                number="4.9"
                label="Rating"
              />

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            <div className="overflow-hidden rounded-[36px] border border-stone-200 bg-white shadow-2xl">

              <img
                src="/hero-food.jpg"
                alt="Healthy Indian Meal"
                className="h-[550px] w-full object-cover"
              />

            </div>

            {/* Floating Card */}

            <div className="absolute -left-8 top-10 rounded-3xl bg-white p-5 shadow-xl">

              <p className="text-sm text-stone-500">

                Today's Orders

              </p>

              <h3 className="mt-2 text-3xl font-black text-orange-600">

                1,248

              </h3>

            </div>

            <div className="absolute -right-6 bottom-10 rounded-3xl bg-white p-5 shadow-xl">

              <p className="text-sm text-stone-500">

                Active Subscriptions

              </p>

              <h3 className="mt-2 text-3xl font-black text-green-600">

                5,624

              </h3>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

function Stat({
  icon,
  number,
  label,
}) {
  return (
    <div>

      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-xl text-orange-600">

        {icon}

      </div>

      <h3 className="text-2xl font-black text-stone-900">

        {number}

      </h3>

      <p className="mt-1 text-sm text-stone-500">

        {label}

      </p>

    </div>
  );
}