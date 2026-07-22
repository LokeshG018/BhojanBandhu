import { FiLoader } from "react-icons/fi";

const sizes = {
  sm: {
    spinner: "h-5 w-5",
    text: "text-sm",
  },
  md: {
    spinner: "h-8 w-8",
    text: "text-base",
  },
  lg: {
    spinner: "h-12 w-12",
    text: "text-lg",
  },
  xl: {
    spinner: "h-16 w-16",
    text: "text-xl",
  },
};

export default function Loader({
  size = "md",
  text = "Loading...",
  fullScreen = false,
  overlay = false,
  className = "",
}) {
  const current = sizes[size];

  const content = (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${className}`}
    >
      <FiLoader
        className={`animate-spin text-orange-600 ${current.spinner}`}
      />

      {text && (
        <p className={`font-medium text-stone-600 ${current.text}`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        {content}
      </div>
    );
  }

  if (overlay) {
    return (
      <div className="absolute inset-0 z-40 flex items-center justify-center rounded-3xl bg-white/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      {content}
    </div>
  );
}