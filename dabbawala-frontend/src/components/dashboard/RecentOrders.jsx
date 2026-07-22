import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import OrderTable from "./OrderTable";

export default function RecentOrders({
  orders = [],
  title = "Recent Orders",
  subtitle = "Latest orders across the marketplace.",
  viewAllLink = "/admin/orders",
}) {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white shadow-sm">

      {/* Header */}

      <div className="flex flex-col gap-4 border-b border-stone-200 p-6 md:flex-row md:items-center md:justify-between">

        <div>

          <h2 className="text-2xl font-bold text-stone-900">
            {title}
          </h2>

          <p className="mt-1 text-sm text-stone-500">
            {subtitle}
          </p>

        </div>

        <Link
          to={viewAllLink}
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
        >
          View All

          <FiArrowRight />
        </Link>

      </div>

      {/* Table */}

      <OrderTable orders={orders} />

    </div>
  );
}