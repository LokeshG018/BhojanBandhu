import {
  FiCreditCard,
  FiDollarSign,
  FiDownload,
  FiTrendingUp,
  FiWallet,
} from "react-icons/fi";

export default function Earnings() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          Earnings

        </h1>

        <p className="mt-2 text-stone-500">

          Monitor your revenue, payouts, transactions,
          and business performance.

        </p>

      </div>

      {/* Earnings Overview */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiDollarSign className="text-3xl text-green-600" />

          <p className="mt-4 text-sm text-stone-500">

            Today's Earnings

          </p>

          <h2 className="mt-2 text-3xl font-black">

            ₹4,860

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiTrendingUp className="text-3xl text-orange-600" />

          <p className="mt-4 text-sm text-stone-500">

            This Week

          </p>

          <h2 className="mt-2 text-3xl font-black">

            ₹31,540

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiWallet className="text-3xl text-blue-600" />

          <p className="mt-4 text-sm text-stone-500">

            This Month

          </p>

          <h2 className="mt-2 text-3xl font-black">

            ₹1,24,800

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiCreditCard className="text-3xl text-purple-600" />

          <p className="mt-4 text-sm text-stone-500">

            Pending Payout

          </p>

          <h2 className="mt-2 text-3xl font-black text-purple-700">

            ₹18,250

          </h2>

        </div>

      </div>

      {/* Revenue Summary */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold">

              Revenue Summary

            </h2>

            <p className="mt-2 text-stone-500">

              Financial overview of your business.

            </p>

          </div>

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-600">

            <FiDownload />

            Download Report

          </button>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Gross Revenue

            </p>

            <h3 className="mt-2 text-3xl font-black text-green-700">

              ₹4,86,240

            </h3>

          </div>

          <div className="rounded-2xl bg-red-50 p-6">

            <p className="text-sm text-stone-500">

              Platform Commission

            </p>

            <h3 className="mt-2 text-3xl font-black text-red-600">

              ₹38,900

            </h3>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Net Earnings

            </p>

            <h3 className="mt-2 text-3xl font-black text-blue-700">

              ₹4,47,340

            </h3>

          </div>

        </div>

      </section>
            {/* Payout History */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Recent Payouts

            </h2>

            <p className="mt-2 text-stone-500">

              Your latest settlements transferred to your bank account.

            </p>

          </div>

        </div>

        <div className="mt-8 space-y-4">

          {[
            {
              date: "18 Jul 2026",
              amount: "₹18,250",
              status: "Completed",
              reference: "PAY-98234",
            },
            {
              date: "11 Jul 2026",
              amount: "₹17,980",
              status: "Completed",
              reference: "PAY-98205",
            },
            {
              date: "04 Jul 2026",
              amount: "₹19,140",
              status: "Completed",
              reference: "PAY-98171",
            },
          ].map((payout) => (

            <div
              key={payout.reference}
              className="flex flex-col gap-4 rounded-2xl border border-stone-200 p-5 md:flex-row md:items-center md:justify-between"
            >

              <div>

                <h3 className="font-bold">

                  {payout.reference}

                </h3>

                <p className="text-sm text-stone-500">

                  {payout.date}

                </p>

              </div>

              <div className="flex items-center gap-6">

                <span className="text-xl font-bold text-green-700">

                  {payout.amount}

                </span>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">

                  {payout.status}

                </span>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Bank Account */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Bank Account

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              Account Holder

            </label>

            <input
              value="Annapurna Kitchen"
              readOnly
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Bank Name

            </label>

            <input
              value="State Bank of India"
              readOnly
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Account Number

            </label>

            <input
              value="XXXX XXXX 4567"
              readOnly
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              IFSC Code

            </label>

            <input
              value="SBIN0001234"
              readOnly
              className="w-full rounded-2xl border border-stone-300 bg-stone-50 p-3"
            />

          </div>

        </div>

      </section>

      {/* Monthly Revenue */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Monthly Revenue

        </h2>

        <div className="mt-8 overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-stone-200 text-left">

                <th className="pb-4">Month</th>
                <th className="pb-4">Orders</th>
                <th className="pb-4">Revenue</th>
                <th className="pb-4">Net Earnings</th>

              </tr>

            </thead>

            <tbody>

              {[
                ["July", 892, "₹4,86,240", "₹4,47,340"],
                ["June", 846, "₹4,42,150", "₹4,08,980"],
                ["May", 802, "₹4,12,300", "₹3,81,720"],
              ].map((month) => (

                <tr
                  key={month[0]}
                  className="border-b border-stone-100"
                >

                  <td className="py-4 font-semibold">

                    {month[0]}

                  </td>

                  <td className="py-4">

                    {month[1]}

                  </td>

                  <td className="py-4 font-semibold">

                    {month[2]}

                  </td>

                  <td className="py-4 font-bold text-green-700">

                    {month[3]}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>
            {/* Business Performance */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Business Performance

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Profit Margin

            </p>

            <h3 className="mt-2 text-3xl font-black text-green-700">

              92%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Excellent operational efficiency.

            </p>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Average Order Value

            </p>

            <h3 className="mt-2 text-3xl font-black text-orange-700">

              ₹545

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Average customer spend per order.

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Revenue Growth

            </p>

            <h3 className="mt-2 text-3xl font-black text-blue-700">

              +18%

            </h3>

            <p className="mt-2 text-sm text-stone-600">

              Compared with last month.

            </p>

          </div>

        </div>

      </section>

      {/* Financial Insights */}

      <section className="rounded-3xl border border-orange-200 bg-orange-50 p-8">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Financial Insights

            </h2>

            <p className="mt-2 max-w-2xl text-stone-600">

              Your earnings have increased by 18% this month.
              Lunch orders continue to generate the highest revenue.
              Maintaining delivery performance and customer ratings
              will further improve repeat orders.

            </p>

          </div>

          <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

            View Analytics

          </button>

        </div>

      </section>

      {/* Export Statements */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold">

              Statements

            </h2>

            <p className="mt-2 text-stone-500">

              Download payout reports, GST invoices,
              transaction history and monthly statements.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              GST Report

            </button>

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Transactions

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Download Statement

            </button>

          </div>

        </div>

      </section>

      {/* Payout Settings */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Payout Settings

        </h2>

        <div className="mt-8 space-y-5">

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">

                Weekly Payout

              </h3>

              <p className="text-sm text-stone-500">

                Receive payouts every week.

              </p>

            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">

                Email Statements

              </h3>

              <p className="text-sm text-stone-500">

                Receive monthly financial statements via email.

              </p>

            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

        </div>

      </section>

      {/* Footer Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Earnings Dashboard

            </h2>

            <p className="mt-2 text-stone-500">

              Keep your payout information up to date and
              monitor business growth from one dashboard.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Reset

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Save Settings

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}