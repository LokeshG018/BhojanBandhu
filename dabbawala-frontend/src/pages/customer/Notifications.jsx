import {
  FiBell,
  FiCheckCircle,
  FiClock,
  FiCreditCard,
  FiGift,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";

const notifications = [
  {
    id: 1,
    title: "Order Delivered",
    message: "Your Veg Deluxe Thali has been delivered successfully.",
    time: "10 mins ago",
    type: "order",
    read: false,
  },
  {
    id: 2,
    title: "Meal is on the Way",
    message: "Your order is out for delivery and will arrive in 15 minutes.",
    time: "30 mins ago",
    type: "delivery",
    read: false,
  },
  {
    id: 3,
    title: "Payment Successful",
    message: "₹799 has been debited for your monthly subscription.",
    time: "Today, 9:15 AM",
    type: "payment",
    read: true,
  },
  {
    id: 4,
    title: "Special Offer",
    message: "Get 20% OFF on your next family meal plan this weekend.",
    time: "Yesterday",
    type: "offer",
    read: true,
  },
  {
    id: 5,
    title: "Subscription Renewed",
    message: "Your Lunch Subscription has been renewed successfully.",
    time: "2 days ago",
    type: "subscription",
    read: true,
  },
];

function getIcon(type) {
  switch (type) {
    case "order":
      return <FiShoppingBag className="text-orange-600" size={22} />;
    case "delivery":
      return <FiTruck className="text-blue-600" size={22} />;
    case "payment":
      return <FiCreditCard className="text-green-600" size={22} />;
    case "offer":
      return <FiGift className="text-pink-600" size={22} />;
    case "subscription":
      return <FiCheckCircle className="text-purple-600" size={22} />;
    default:
      return <FiBell className="text-orange-600" size={22} />;
  }
}

export default function Notifications() {
  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <div className="space-y-8">
      {/* Header */}

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-stone-900">
            Notifications
          </h1>

          <p className="mt-2 text-stone-500">
            Stay updated with your orders, subscriptions,
            payments, offers, and delivery status.
          </p>
        </div>

        <button className="rounded-2xl bg-orange-600 px-5 py-3 font-bold text-white transition hover:bg-orange-700">
          Mark All as Read
        </button>
      </div>

      {/* Summary Cards */}

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-stone-500">
            Total Notifications
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-stone-900">
            {notifications.length}
          </h2>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-stone-500">
            Unread
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-orange-600">
            {unreadCount}
          </h2>
        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-medium text-stone-500">
            Last Updated
          </p>

          <div className="mt-2 flex items-center gap-2">
            <FiClock className="text-orange-600" />

            <span className="font-semibold text-stone-700">
              Just Now
            </span>
          </div>
        </div>
      </div>

      {/* Notification List */}

      <div className="rounded-3xl border border-stone-200 bg-white shadow-sm">
        <div className="border-b border-stone-200 p-6">
          <h2 className="text-xl font-bold text-stone-900">
            Recent Notifications
          </h2>
        </div>

        <div className="divide-y divide-stone-200">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`flex gap-4 p-6 transition hover:bg-stone-50 ${
                !item.read ? "bg-orange-50/50" : ""
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100">
                {getIcon(item.type)}
              </div>

              <div className="flex-1">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="font-bold text-stone-900">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-stone-600">
                      {item.message}
                    </p>
                  </div>

                  {!item.read && (
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                      New
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm text-stone-500">
                  {item.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Information */}

      <div className="rounded-3xl border border-orange-200 bg-orange-50 p-6">
        <div className="flex items-start gap-4">
          <FiBell className="mt-1 text-2xl text-orange-600" />

          <div>
            <h3 className="font-bold text-stone-900">
              Notification Preferences
            </h3>

            <p className="mt-2 leading-7 text-stone-600">
              You can customize order updates, promotional
              offers, payment alerts, and subscription
              reminders from your account settings.
            </p>

            <button className="mt-5 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700">
              Manage Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}