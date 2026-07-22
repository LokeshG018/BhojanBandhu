import {
  FiEye,
  FiTruck,
  FiCheckCircle,
  FiClock,
  FiXCircle,
} from "react-icons/fi";

const statusConfig = {
  Delivered: {
    color: "bg-green-100 text-green-700",
    icon: FiCheckCircle,
  },

  Pending: {
    color: "bg-yellow-100 text-yellow-700",
    icon: FiClock,
  },

  Preparing: {
    color: "bg-blue-100 text-blue-700",
    icon: FiTruck,
  },

  Cancelled: {
    color: "bg-red-100 text-red-700",
    icon: FiXCircle,
  },
};

export default function OrderTable({ orders = [] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

      {/* Header */}

      <div className="border-b border-stone-200 px-6 py-5">

        <h2 className="text-xl font-bold text-stone-900">
          Recent Orders
        </h2>

        <p className="mt-1 text-sm text-stone-500">
          Latest customer orders across the marketplace.
        </p>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-xs uppercase tracking-wider text-stone-500">

              <th className="px-6 py-4">Order ID</th>

              <th className="px-6 py-4">Customer</th>

              <th className="px-6 py-4">Meal</th>

              <th className="px-6 py-4">Amount</th>

              <th className="px-6 py-4">Status</th>

              <th className="px-6 py-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => {

              const current =
                statusConfig[order.status] ||
                statusConfig.Pending;

              const Icon = current.icon;

              return (

                <tr
                  key={order.id}
                  className="border-t border-stone-200 hover:bg-orange-50"
                >

                  <td className="px-6 py-4 font-semibold text-orange-600">
                    #{order.id}
                  </td>

                  <td className="px-6 py-4">
                    {order.customer}
                  </td>

                  <td className="px-6 py-4">
                    {order.meal}
                  </td>

                  <td className="px-6 py-4 font-semibold">
                    ₹{order.amount}
                  </td>

                  <td className="px-6 py-4">

                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${current.color}`}
                    >

                      <Icon size={14} />

                      {order.status}

                    </span>

                  </td>

                  <td className="px-6 py-4 text-center">

                    <button className="rounded-lg p-2 transition hover:bg-orange-100">

                      <FiEye />

                    </button>

                  </td>

                </tr>

              );

            })}

            {orders.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="py-14 text-center text-stone-500"
                >

                  No orders available.

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}