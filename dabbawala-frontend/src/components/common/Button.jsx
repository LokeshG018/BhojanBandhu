import { forwardRef } from "react";
import { FiLoader } from "react-icons/fi";

const variants = {
  primary:
    "bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-600/20",

  secondary:
    "bg-stone-900 hover:bg-stone-800 text-white",

  outline:
    "border border-stone-300 bg-white hover:border-orange-500 hover:text-orange-600 text-stone-700",

  ghost:
    "bg-transparent hover:bg-stone-100 text-stone-700",

  success:
    "bg-green-600 hover:bg-green-700 text-white",

  danger:
    "bg-red-600 hover:bg-red-700 text-white",
};

const sizes = {
  xs: "px-3 py-1.5 text-xs",

  sm: "px-4 py-2 text-sm",

  md: "px-5 py-3 text-sm",

  lg: "px-6 py-3.5 text-base",

  xl: "px-8 py-4 text-lg",
};

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = "",
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={`
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-xl
          font-semibold
          transition-all
          duration-200
          focus:outline-none
          focus:ring-4
          focus:ring-orange-200
          disabled:cursor-not-allowed
          disabled:opacity-60
          ${variants[variant]}
          ${sizes[size]}
          ${fullWidth ? "w-full" : ""}
          ${className}
        `}
        {...props}
      >
        {loading ? (
          <>
            <FiLoader className="animate-spin" />
            Loading...
          </>
        ) : (
          <>
            {leftIcon}

            <span>{children}</span>

            {rightIcon}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;