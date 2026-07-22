import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiClock,
  FiDatabase,
  FiLayers,
  FiSettings,
} from "react-icons/fi";

function PortalPlaceholder({
  title = "Coming Soon",
  eyebrow = "Enterprise Workspace",
  description = "This module is currently under development and will be available soon.",
}) {
  const features = [
    "Role-based dashboard",
    "Spring Boot API integration",
    "Real-time data updates",
    "Advanced analytics",
    "Responsive enterprise UI",
    "Secure authentication",
  ];

  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-stone-50 px-6 py-12">
      <div className="w-full max-w-5xl rounded-[2rem] border border-stone-200 bg-white p-10 shadow-xl">

        <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
          {eyebrow}
        </span>

        <h1 className="mt-6 text-5xl font-extrabold text-stone-900">
          {title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">
          {description}
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl border border-stone-200 p-6">
            <FiDatabase
              size={38}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              API Ready
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Designed for seamless Spring Boot REST API integration.
            </p>
          </div>

          <div className="rounded-3xl border border-stone-200 p-6">
            <FiLayers
              size={38}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Enterprise UI
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Consistent layouts, reusable components,
              and scalable architecture.
            </p>
          </div>

          <div className="rounded-3xl border border-stone-200 p-6">
            <FiSettings
              size={38}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Production Ready
            </h3>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Authentication, role permissions,
              validation and business logic.
            </p>
          </div>

        </div>

        <div className="mt-12 rounded-3xl bg-orange-50 p-8">

          <div className="flex items-center gap-3">

            <FiClock
              className="text-orange-600"
              size={28}
            />

            <h2 className="text-2xl font-bold">
              Planned Features
            </h2>

          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-xl bg-white px-5 py-4 shadow-sm"
              >
                {feature}
              </div>
            ))}

          </div>

        </div>

        <div className="mt-12 flex flex-wrap gap-4">

          <Link
            to="/"
            className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
          >
            Back to Home
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-orange-600 px-8 py-4 font-bold text-orange-700 transition hover:bg-orange-50"
          >
            Contact Support
            <FiArrowRight />
          </Link>

        </div>

      </div>
    </main>
  );
}

export default PortalPlaceholder;
