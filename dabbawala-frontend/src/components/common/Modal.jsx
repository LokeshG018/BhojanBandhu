import { useEffect } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  size = "md",
  closeOnOverlay = true,
}) {
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleEscape);

    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "auto";
    };
  }, [open, onClose]);

  if (!open) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-2xl",
    lg: "max-w-4xl",
    xl: "max-w-6xl",
    full: "max-w-7xl",
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={() => closeOnOverlay && onClose?.()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${sizes[size]} rounded-3xl bg-white shadow-2xl animate-[fadeIn_.2s_ease]`}
      >
        {/* Header */}

        <div className="flex items-start justify-between border-b border-stone-200 p-6">

          <div>

            {title && (
              <h2 className="text-2xl font-bold text-stone-900">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-2 text-stone-500">
                {subtitle}
              </p>
            )}

          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-stone-100"
          >
            <FiX size={22} />
          </button>

        </div>

        {/* Body */}

        <div className="max-h-[70vh] overflow-y-auto p-6">
          {children}
        </div>

        {/* Footer */}

        {footer && (
          <div className="flex justify-end gap-3 border-t border-stone-200 p-6">
            {footer}
          </div>
        )}

      </div>
    </div>,
    document.body
  );
}