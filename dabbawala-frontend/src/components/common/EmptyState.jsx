import { FiInbox } from "react-icons/fi";
import Button from "./Button";

export default function EmptyState({
  icon,
  title = "Nothing Here Yet",
  description = "There is currently no data available.",
  actionLabel,
  onAction,
  className = "",
}) {
  const Icon = icon || FiInbox;

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-stone-50 px-8 py-16 text-center ${className}`}
    >
      {/* Icon */}

      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 text-orange-600">

        <Icon size={42} />

      </div>

      {/* Title */}

      <h2 className="mt-8 text-2xl font-bold text-stone-900">
        {title}
      </h2>

      {/* Description */}

      <p className="mt-3 max-w-md leading-7 text-stone-500">
        {description}
      </p>

      {/* Action */}

      {actionLabel && (
        <div className="mt-8">

          <Button onClick={onAction}>
            {actionLabel}
          </Button>

        </div>
      )}
    </div>
  );
}