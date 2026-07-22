import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiHome,
  FiSearch,
  FiShoppingBag,
} from "react-icons/fi";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-100 px-6 py-16">
      <div className="w-full max-w-3xl rounded-[2rem] bg-white p-10 text-center shadow-2xl">

        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-orange-100">
          <span className="text-6xl font-black text-orange-600">
            404
          </span>
        </div>

        <h1 className="mt-8 text-4xl font-extrabold text-stone-900">
          Oops! Page Not Found
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-600">
          The page you're looking for doesn't exist, has been moved,
          or the link is incorrect.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">

          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-4 font-bold text-white transition hover:bg-orange-700"
          >
            <FiHome />
            Back to Home
          </Link>

          <Link
            to="/services"
            className="flex items-center justify-center gap-2 rounded-full border border-orange-600 px-6 py-4 font-bold text-orange-700 transition hover:bg-orange-50"
          >
            <FiShoppingBag />
            Explore Services
          </Link>

        </div>

        <div className="mt-12 border-t border-stone-200 pt-8">

          <h2 className="text-xl font-bold text-stone-900">
            You may be looking for
          </h2>

          <div className="mt-6 flex flex-wrap justify-center gap-3">

            <Link
              to="/about"
              className="rounded-full bg-stone-100 px-5 py-3 text-sm font-semibold hover:bg-orange-100"
            >
              About Us
            </Link>

            <Link
              to="/pricing"
              className="rounded-full bg-stone-100 px-5 py-3 text-sm font-semibold hover:bg-orange-100"
            >
              Pricing
            </Link>

            <Link
              to="/faq"
              className="rounded-full bg-stone-100 px-5 py-3 text-sm font-semibold hover:bg-orange-100"
            >
              FAQ
            </Link>

            <Link
              to="/contact"
              className="rounded-full bg-stone-100 px-5 py-3 text-sm font-semibold hover:bg-orange-100"
            >
              Contact
            </Link>

          </div>

        </div>

        <div className="mt-12">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-700 hover:underline"
          >
            <FiArrowLeft />
            Return to Homepage
          </Link>

        </div>

      </div>
    </main>
  );
}

export default NotFound;