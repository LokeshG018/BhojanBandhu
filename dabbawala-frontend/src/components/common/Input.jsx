import { forwardRef } from "react";

const variants = {
  default:
    "border-stone-300 focus:border-orange-500 focus:ring-orange-100",

  success:
    "border-green-400 focus:border-green-500 focus:ring-green-100",

  error:
    "border-red-400 focus:border-red-500 focus:ring-red-100",
};

const sizes = {
  sm: "px-3 py-2 text-sm",

  md: "px-4 py-3",

  lg: "px-5 py-4 text-lg",
};

const Input = forwardRef(
  (
    {
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,

      variant = "default",
      size = "md",

      fullWidth = true,

      className = "",

      ...props
    },
    ref
  ) => {
    const currentVariant = error ? "error" : variant;

    return (
      <div className={fullWidth ? "w-full" : ""}>
        {label && (
          <label className="mb-2 block text-sm font-semibold text-stone-700">
            {label}
          </label>
        )}

        <div
          className={`
            flex
            items-center
            rounded-xl
            border
            bg-white
            transition
            focus-within:ring-4
            ${variants[currentVariant]}
          `}
        >
          {leftIcon && (
            <span className="pl-4 text-stone-400">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            className={`
              flex-1
              bg-transparent
              outline-none
              ${sizes[size]}
              ${leftIcon ? "pl-3" : ""}
              ${rightIcon ? "pr-3" : ""}
              ${className}
            `}
            {...props}
          />

          {rightIcon && (
            <span className="pr-4 text-stone-400">
              {rightIcon}
            </span>
          )}
        </div>

        {error ? (
          <p className="mt-2 text-sm font-medium text-red-600">
            {error}
          </p>
        ) : (
          helperText && (
            <p className="mt-2 text-sm text-stone-500">
              {helperText}
            </p>
          )
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;