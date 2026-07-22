import { Link, useNavigate } from "react-router-dom";
import {
  FiAlertTriangle,
  FiHome,
  FiRefreshCw,
  FiArrowLeft,
  FiMail,
} from "react-icons/fi";

const errorMessages = {
  401: {
    title: "Unauthorized",
    description:
      "You need to sign in before accessing this page.",
  },
  403: {
    title: "Access Denied",
    description:
      "You don't have permission to access this resource.",
  },
  404: {
    title: "Page Not Found",
    description:
      "The page you're looking for doesn't exist or has been moved.",
  },
  500: {
    title: "Internal Server Error",
    description:
      "Something went wrong on our server. Please try again later.",
  },
  503: {
    title: "Service Unavailable",
    description:
      "The service is temporarily unavailable due to maintenance.",
  },
};

export default function EnterpriseErrorPage({
  code = 500,
}) {
  const navigate = useNavigate();

  const current =
    errorMessages[code] || errorMessages[500];

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-stone-50 via-orange-50 to-white px-4">

      <div className="w-full max-w-2xl rounded-[32px] border border-stone-200 bg-white p-10 text-center shadow-xl">

        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-orange-100">

          <FiAlertTriangle
            size={46}
            className="text-orange-600"
          />

        </div>

        {/* Code */}

        <h1 className="mt-8 text-7xl font-black text-orange-600">

          {code}

        </h1>

        {/* Title */}

        <h2 className="mt-4 text-3xl font-bold text-stone-900">

          {current.title}

        </h2>

        {/* Description */}

        <p className="mx-auto mt-4 max-w-lg leading-7 text-stone-500">

          {current.description}

        </p>

        {/* Actions */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3 font-semibold transition hover:border-orange-500"
          >
            <FiArrowLeft />
            Go Back
          </button>

          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            <FiRefreshCw />
            Refresh
          </button>

        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl border border-stone-300 px-6 py-3 font-semibold transition hover:border-orange-500"
          >
            <FiHome />
            Home
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-2 rounded-xl border border-stone-300 px-6 py-3 font-semibold transition hover:border-orange-500"
          >
            <FiMail />
            Contact Support
          </Link>

        </div>

        {/* Footer */}

        <div className="mt-10 border-t border-stone-200 pt-6">

          <p className="text-sm text-stone-500">

            BhojanBandhu Marketplace • Enterprise Edition

          </p>

        </div>

      </div>

    </main>
  );
}