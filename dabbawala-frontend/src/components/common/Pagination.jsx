import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  showInfo = true,
  totalItems = 0,
  pageSize = 10,
}) {
  if (totalPages <= 1) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  const createPages = () => {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
      pages.push("...");
    }

    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white px-6 py-5 shadow-sm md:flex-row md:items-center md:justify-between">

      {showInfo && (
        <p className="text-sm text-stone-500">
          Showing{" "}
          <span className="font-semibold text-stone-900">
            {start}-{end}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-stone-900">
            {totalItems}
          </span>{" "}
          results
        </p>
      )}

      <div className="flex items-center gap-2">

        {/* Previous */}

        <button
          onClick={() =>
            currentPage > 1 &&
            onPageChange?.(currentPage - 1)
          }
          disabled={currentPage === 1}
          className="flex items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium transition hover:border-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiChevronLeft />
          Previous
        </button>

        {/* Page Numbers */}

        {createPages().map((page, index) =>
          page === "..." ? (
            <span
              key={index}
              className="px-2 text-stone-500"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange?.(page)}
              className={`h-10 w-10 rounded-xl font-semibold transition ${
                currentPage === page
                  ? "bg-orange-600 text-white"
                  : "border border-stone-300 hover:border-orange-500 hover:text-orange-600"
              }`}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}

        <button
          onClick={() =>
            currentPage < totalPages &&
            onPageChange?.(currentPage + 1)
          }
          disabled={currentPage === totalPages}
          className="flex items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium transition hover:border-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
          <FiChevronRight />
        </button>

      </div>

    </div>
  );
}