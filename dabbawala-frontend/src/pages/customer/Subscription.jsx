import {
  FiCalendar,
  FiClock,
  FiCreditCard,
  FiPackage,
  FiRefreshCw,
  FiStar,
} from "react-icons/fi";

export default function Subscription() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          My Subscription

        </h1>

        <p className="mt-2 text-stone-500">

          Manage your meal plans, billing, renewals and
          delivery schedule from one place.

        </p>

      </div>

      {/* Current Plan */}

      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 to-orange-500 p-8 text-white shadow-xl">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold">

              Active Subscription

            </span>

            <h2 className="mt-5 text-4xl font-black">

              Premium Monthly Plan

            </h2>

            <p className="mt-3 max-w-xl text-orange-100">

              Enjoy freshly prepared homemade meals every day
              with flexible delivery timings and premium customer support.

            </p>

          </div>

          <div className="text-right">

            <p className="text-orange-100">

              Monthly Price

            </p>

            <h2 className="text-5xl font-black">

              ₹799

            </h2>

            <p className="mt-2 text-orange-100">

              Auto Renew Enabled

            </p>

          </div>

        </div>

      </section>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiPackage className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            Plan

          </p>

          <h2 className="mt-2 text-xl font-black">

            Premium

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCreditCard className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Status

          </p>

          <h2 className="mt-2 text-xl font-black text-green-600">

            Active

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCalendar className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            Next Renewal

          </p>

          <h2 className="mt-2 text-xl font-black">

            15 Aug 2026

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiClock className="text-3xl text-purple-600" />

          <p className="mt-4 text-sm text-stone-500">

            Meals Remaining

          </p>

          <h2 className="mt-2 text-3xl font-black">

            18

          </h2>

        </div>

      </div>

      {/* Subscription Summary */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center gap-3">

          <FiStar className="text-2xl text-orange-600" />

          <h2 className="text-2xl font-bold">

            Subscription Summary

          </h2>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div>

            <p className="text-sm text-stone-500">

              Plan Type

            </p>

            <h3 className="mt-2 font-bold">

              Monthly Premium

            </h3>

          </div>

          <div>

            <p className="text-sm text-stone-500">

              Meal Type

            </p>

            <h3 className="mt-2 font-bold">

              Veg Lunch

            </h3>

          </div>

          <div>

            <p className="text-sm text-stone-500">

              Delivery Time

            </p>

            <h3 className="mt-2 font-bold">

              12:30 PM

            </h3>

          </div>

          <div>

            <p className="text-sm text-stone-500">

              Auto Renewal

            </p>

            <h3 className="mt-2 font-bold text-green-600">

              Enabled

            </h3>

          </div>

        </div>

      </section>      {/* Weekly Meal Schedule */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Weekly Meal Schedule

        </h2>

        <p className="mt-2 text-stone-500">

          Your planned meals for the upcoming week.

        </p>

        <div className="mt-8 overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>

              <tr className="border-b border-stone-200 text-left">

                <th className="pb-4">Day</th>
                <th className="pb-4">Meal</th>
                <th className="pb-4">Time</th>
                <th className="pb-4">Vendor</th>

              </tr>

            </thead>

            <tbody>

              {[
                ["Monday", "Veg Deluxe Thali", "12:30 PM", "Annapurna Kitchen"],
                ["Tuesday", "Paneer Combo", "12:30 PM", "Healthy Meals"],
                ["Wednesday", "South Indian Meal", "12:30 PM", "Home Kitchen"],
                ["Thursday", "Jain Thali", "12:30 PM", "Fresh Tiffins"],
                ["Friday", "Punjabi Lunch", "12:30 PM", "Annapurna Kitchen"],
                ["Saturday", "Special Combo", "12:30 PM", "Healthy Meals"],
                ["Sunday", "Family Meal", "1:00 PM", "Home Kitchen"],
              ].map((item) => (

                <tr
                  key={item[0]}
                  className="border-b border-stone-100"
                >

                  <td className="py-4 font-semibold">
                    {item[0]}
                  </td>

                  <td className="py-4">
                    {item[1]}
                  </td>

                  <td className="py-4">
                    {item[2]}
                  </td>

                  <td className="py-4">
                    {item[3]}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* Subscription Benefits */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Plan Benefits

        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl bg-orange-50 p-6">

            <h3 className="font-bold text-orange-700">

              Daily Fresh Meals

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Freshly prepared meals delivered every day.

            </p>

          </div>

          <div className="rounded-2xl bg-green-50 p-6">

            <h3 className="font-bold text-green-700">

              Free Delivery

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Unlimited free deliveries throughout your plan.

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <h3 className="font-bold text-blue-700">

              Flexible Pause

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Pause deliveries whenever you travel.

            </p>

          </div>

          <div className="rounded-2xl bg-purple-50 p-6">

            <h3 className="font-bold text-purple-700">

              Priority Support

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Dedicated customer support with faster response.

            </p>

          </div>

        </div>

      </section>

      {/* Billing History */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Billing History

        </h2>

        <div className="mt-8 space-y-4">

          {[
            {
              date: "15 Jul 2026",
              amount: "₹799",
              status: "Paid",
            },
            {
              date: "15 Jun 2026",
              amount: "₹799",
              status: "Paid",
            },
            {
              date: "15 May 2026",
              amount: "₹799",
              status: "Paid",
            },
          ].map((bill) => (

            <div
              key={bill.date}
              className="flex flex-col gap-4 rounded-2xl border border-stone-200 p-5 md:flex-row md:items-center md:justify-between"
            >

              <div>

                <h3 className="font-bold">

                  Monthly Subscription

                </h3>

                <p className="text-sm text-stone-500">

                  {bill.date}

                </p>

              </div>

              <div className="flex items-center gap-6">

                <span className="font-bold text-orange-700">

                  {bill.amount}

                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">

                  {bill.status}

                </span>

              </div>

            </div>

          ))}

        </div>

      </section>
            {/* Subscription Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">
          Subscription Actions
        </h2>

        <p className="mt-2 text-stone-500">
          Manage your subscription anytime. Changes will be reflected from your
          next billing cycle unless mentioned otherwise.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <button className="rounded-2xl border border-yellow-300 bg-yellow-50 p-6 text-left transition hover:bg-yellow-100">

            <h3 className="text-lg font-bold text-yellow-700">
              Pause Plan
            </h3>

            <p className="mt-2 text-sm text-stone-600">
              Temporarily stop meal deliveries while you're away.
            </p>

          </button>

          <button className="rounded-2xl border border-green-300 bg-green-50 p-6 text-left transition hover:bg-green-100">

            <h3 className="text-lg font-bold text-green-700">
              Resume Plan
            </h3>

            <p className="mt-2 text-sm text-stone-600">
              Continue your subscription with one click.
            </p>

          </button>

          <button className="rounded-2xl border border-blue-300 bg-blue-50 p-6 text-left transition hover:bg-blue-100">

            <h3 className="text-lg font-bold text-blue-700">
              Upgrade Plan
            </h3>

            <p className="mt-2 text-sm text-stone-600">
              Unlock premium meals and exclusive member benefits.
            </p>

          </button>

          <button className="rounded-2xl border border-red-300 bg-red-50 p-6 text-left transition hover:bg-red-100">

            <h3 className="text-lg font-bold text-red-700">
              Cancel Plan
            </h3>

            <p className="mt-2 text-sm text-stone-600">
              Cancel your subscription at the end of the billing cycle.
            </p>

          </button>

        </div>

      </section>

      {/* Renewal Information */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Renewal Information

            </h2>

            <p className="mt-2 text-stone-500">

              Your subscription will automatically renew on
              <span className="font-semibold text-stone-800">
                {" "}15 August 2026
              </span>.
              You can disable auto-renew anytime before the renewal date.

            </p>

          </div>

          <button className="rounded-2xl border border-orange-300 px-6 py-3 font-semibold text-orange-700 transition hover:bg-orange-50">

            Disable Auto Renew

          </button>

        </div>

      </section>

      {/* Support */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Need Help?

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              Need assistance with your subscription, billing,
              meal preferences, or renewal? Our support team is
              available to help you.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-orange-300 bg-white px-6 py-3 font-semibold text-orange-700 transition hover:bg-orange-100">

              Contact Support

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Raise a Ticket

            </button>

          </div>

        </div>

      </section>

      {/* Footer Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Save Subscription Settings

            </h2>

            <p className="mt-2 text-stone-500">

              Save your meal schedule, delivery preferences,
              and subscription settings.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Reset

            </button>

            <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              <FiRefreshCw />

              Save Changes

            </button>

          </div>

        </div>

      </section>

    </div>
  );
}