import {
  FiBell,
  FiCheckCircle,
  FiAlertTriangle,
  FiInfo,
  FiClock,
} from "react-icons/fi";

const variants = {
  success: {
    icon: FiCheckCircle,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    badge: "bg-green-100 text-green-700",
  },

  warning: {
    icon: FiAlertTriangle,
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    badge: "bg-yellow-100 text-yellow-700",
  },

  info: {
    icon: FiInfo,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },

  default: {
    icon: FiBell,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },
};

export default function NotificationCard({
  title = "Notification",
  message = "",
  time = "Just now",
  type = "default",
  unread = false,
  action,
}) {
  const current = variants[type] || variants.default;
  const Icon = current.icon;

  return (
    <div
      className={`rounded-3xl border bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg ${
        unread
          ? "border-orange-300"
          : "border-stone-200"
      }`}
    >
      <div className="flex items-start gap-4">

        {/* Icon */}

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${current.iconBg}`}
        >
          <Icon
            className={current.iconColor}
            size={22}
          />
        </div>

        {/* Content */}

        <div className="flex-1">

          <div className="flex items-start justify-between">

            <div>

              <h3 className="font-bold text-stone-900">
                {title}
              </h3>

              <span
                className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${current.badge}`}
              >
                {type.toUpperCase()}
              </span>

            </div>

            {unread && (
              <span className="h-3 w-3 rounded-full bg-orange-500" />
            )}

          </div>

          <p className="mt-4 leading-7 text-stone-600">
            {message}
          </p>

          <div className="mt-5 flex items-center justify-between">

            <span className="flex items-center gap-2 text-sm text-stone-500">

              <FiClock />

              {time}

            </span>

            {action && action}

          </div>

        </div>

      </div>
    </div>
  );
}