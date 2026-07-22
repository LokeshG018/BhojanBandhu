import {
  FiTrendingUp,
  FiTrendingDown,
} from "react-icons/fi";

export default function SummaryCard({
  title = "Summary",
  value = "0",
  subtitle = "",
  icon,
  trend = 0,
  trendLabel = "vs last month",
  color = "orange",
}) {

  const positive = trend >= 0;

  const colors = {
    orange: {
      bg: "bg-orange-100",
      text: "text-orange-600",
    },

    blue: {
      bg: "bg-blue-100",
      text: "text-blue-600",
    },

    green: {
      bg: "bg-green-100",
      text: "text-green-600",
    },

    red: {
      bg: "bg-red-100",
      text: "text-red-600",
    },

    purple: {
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
  };

  const current = colors[color] || colors.orange;

  return (

    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">

            {title}

          </p>

          <h2 className="mt-3 text-4xl font-black text-stone-900">

            {value}

          </h2>

        </div>

        {icon && (

          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${current.bg} ${current.text}`}
          >

            {icon}

          </div>

        )}

      </div>

      {/* Subtitle */}

      {subtitle && (

        <p className="mt-5 text-sm text-stone-500">

          {subtitle}

        </p>

      )}

      {/* Footer */}

      <div className="mt-6 flex items-center justify-between">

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
          {trend}%

        </div>

        <span className="text-sm text-stone-500">

          {trendLabel}

        </span>

      </div>

    </div>

  );

}