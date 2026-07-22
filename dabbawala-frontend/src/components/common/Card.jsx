import { forwardRef } from "react";

const variants = {
  default:
    "bg-white border border-stone-200 shadow-sm",

  elevated:
    "bg-white border border-stone-200 shadow-lg shadow-stone-900/5",

  outlined:
    "bg-white border-2 border-orange-200",

  filled:
    "bg-stone-50 border border-stone-100",

  success:
    "bg-green-50 border border-green-200",

  warning:
    "bg-yellow-50 border border-yellow-200",

  danger:
    "bg-red-50 border border-red-200",
};

const paddings = {
  none: "",

  sm: "p-4",

  md: "p-6",

  lg: "p-8",
};

const Card = forwardRef(
  (
    {
      children,
      title,
      subtitle,
      icon,
      action,
      footer,

      variant = "default",
      padding = "md",

      hover = false,
      clickable = false,

      className = "",

      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`
          rounded-3xl
          transition-all
          duration-200

          ${variants[variant]}
          ${paddings[padding]}

          ${
            hover
              ? "hover:-translate-y-1 hover:shadow-xl"
              : ""
          }

          ${
            clickable
              ? "cursor-pointer"
              : ""
          }

          ${className}
        `}
        {...props}
      >
        {(title || subtitle || icon || action) && (
          <div className="mb-6 flex items-start justify-between">

            <div className="flex gap-4">

              {icon && (

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-xl text-orange-600">

                  {icon}

                </div>

              )}

              <div>

                {title && (
                  <h3 className="text-xl font-bold text-stone-900">
                    {title}
                  </h3>
                )}

                {subtitle && (
                  <p className="mt-1 text-sm text-stone-500">
                    {subtitle}
                  </p>
                )}

              </div>

            </div>

            {action}

          </div>
        )}

        <div>{children}</div>

        {footer && (

          <div className="mt-6 border-t border-stone-200 pt-5">

            {footer}

          </div>

        )}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;