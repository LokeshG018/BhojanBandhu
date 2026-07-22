import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function SearchBar({
  value = "",
  onChange,
  placeholder = "Search...",
  onSearch,
  className = "",
  disabled = false,
}) {
  const [focused, setFocused] = useState(false);

  const handleChange = (e) => {
    onChange?.(e.target.value);
  };

  const clearSearch = () => {
    onChange?.("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch?.(value);
    }
  };

  return (
    <div
      className={`
        flex
        items-center
        gap-3
        rounded-2xl
        border
        bg-white
        px-4
        py-3
        transition-all
        duration-200
        ${
          focused
            ? "border-orange-500 ring-4 ring-orange-100"
            : "border-stone-300"
        }
        ${className}
      `}
    >
      {/* Search Icon */}

      <FiSearch
        className="text-stone-400"
        size={20}
      />

      {/* Input */}

      <input
        type="text"
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 bg-transparent outline-none placeholder:text-stone-400"
      />

      {/* Clear */}

      {value && !disabled && (
        <button
          onClick={clearSearch}
          className="rounded-full p-1 transition hover:bg-stone-100"
          title="Clear Search"
        >
          <FiX
            size={18}
            className="text-stone-500"
          />
        </button>
      )}
    </div>
  );
}