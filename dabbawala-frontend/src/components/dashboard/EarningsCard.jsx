import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
} from "react-icons/fi";

export default function EarningsCard({
  title = "Total Earnings",
  amount = "₹0",
  growth = 0,
  period = "This Month",
  icon = <FiDollarSign />,
}) {
  const positive = growth >= 0;

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-black text-stone-900">
            {amount}
          </h2>

        </div>

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl text-orange-600">

          {icon}

        </div>

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <div
          className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
            positive
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {positive ? (
            <FiTrendingUp />
          ) : (
            <FiTrendingDown />
          )}

          {positive ? "+" : ""}
          {growth}%

        </div>

        <span className="text-sm text-stone-500">
          {period}
        </span>

      </div>

    </div>
  );
}