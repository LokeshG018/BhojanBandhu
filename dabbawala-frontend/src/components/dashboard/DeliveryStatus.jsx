import {
  FiPackage,
  FiClock,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";

const statusConfig = {
  PENDING: {
    label: "Pending",
    icon: FiClock,
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },

  PREPARING: {
    label: "Preparing",
    icon: FiPackage,
    color: "bg-blue-100 text-blue-700 border-blue-200",
  },

  OUT_FOR_DELIVERY: {
    label: "Out For Delivery",
    icon: FiTruck,
    color: "bg-orange-100 text-orange-700 border-orange-200",
  },

  DELIVERED: {
    label: "Delivered",
    icon: FiCheckCircle,
    color: "bg-green-100 text-green-700 border-green-200",
  },

  CANCELLED: {
    label: "Cancelled",
    icon: FiXCircle,
    color: "bg-red-100 text-red-700 border-red-200",
  },
};

export default function DeliveryStatus({
  status = "PENDING",
  showIcon = true,
  size = "md",
}) {
  const config = statusConfig[status] || statusConfig.PENDING;

  const Icon = config.icon;

  const sizes = {
    sm: "px-2 py-1 text-xs",

    md: "px-3 py-1.5 text-sm",

    lg: "px-4 py-2 text-base",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        font-semibold
        ${config.color}
        ${sizes[size]}
      `}
    >
      {showIcon && <Icon size={16} />}

      {config.label}
    </span>
  );
}