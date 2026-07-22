import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiArrowRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const statusConfig = {
  ACTIVE: {
    color: "bg-green-100 text-green-700",
    icon: FiCheckCircle,
    label: "Active",
  },

  EXPIRING: {
    color: "bg-yellow-100 text-yellow-700",
    icon: FiClock,
    label: "Expiring Soon",
  },

  EXPIRED: {
    color: "bg-red-100 text-red-700",
    icon: FiClock,
    label: "Expired",
  },
};

export default function SubscriptionCard({
  plan = "Monthly Veg Plan",
  price = "₹2,499",
  startDate = "01 Jul 2026",
  endDate = "31 Jul 2026",
  remainingDays = 18,
  mealsRemaining = 22,
  status = "ACTIVE",
  renewLink = "/customer/subscription",
}) {
  const current = statusConfig[status] || statusConfig.ACTIVE;
  const Icon = current.icon;

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
            Subscription
          </p>

          <h2 className="mt-2 text-2xl font-black text-stone-900">
            {plan}
          </h2>

        </div>

        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${current.color}`}
        >
          <Icon size={15} />
          {current.label}
        </span>

      </div>

      {/* Price */}

      <div className="mt-8">

        <p className="text-sm text-stone-500">
          Monthly Price
        </p>

        <h1 className="mt-2 text-4xl font-black text-orange-600">
          {price}
        </h1>

      </div>

      {/* Details */}

      <div className="mt-8 space-y-4">

        <div className="flex items-center justify-between">

          <span className="flex items-center gap-2 text-stone-500">

            <FiCalendar />

            Start Date

          </span>

          <strong>{startDate}</strong>

        </div>

        <div className="flex items-center justify-between">

          <span className="flex items-center gap-2 text-stone-500">

            <FiCalendar />

            End Date

          </span>

          <strong>{endDate}</strong>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-stone-500">

            Remaining Days

          </span>

          <strong className="text-green-600">

            {remainingDays}

          </strong>

        </div>

        <div className="flex items-center justify-between">

          <span className="text-stone-500">

            Meals Remaining

          </span>

          <strong>

            {mealsRemaining}

          </strong>

        </div>

      </div>

      {/* Progress */}

      <div className="mt-8">

        <div className="mb-2 flex justify-between text-sm">

          <span className="text-stone-500">
            Subscription Progress
          </span>

          <span className="font-semibold">
            {remainingDays} Days Left
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-stone-200">

          <div
            className="h-full rounded-full bg-orange-600"
            style={{
              width: `${Math.min(
                (remainingDays / 30) * 100,
                100
              )}%`,
            }}
          />

        </div>

      </div>

      {/* Footer */}

      <div className="mt-8">

        <Link
          to={renewLink}
          className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700"
        >

          Manage Subscription

          <FiArrowRight />

        </Link>

      </div>

    </div>
  );
}