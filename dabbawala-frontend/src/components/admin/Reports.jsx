import { useState } from "react";
import {
  FiDownload,
  FiCalendar,
  FiTrendingUp,
  FiDollarSign,
  FiUsers,
  FiShoppingBag,
  FiFilter,
} from "react-icons/fi";

import RevenueChart from "../charts/RevenueChart";
import OrdersChart from "../charts/OrdersChart";
import CustomerChart from "../charts/CustomerChart";

export default function Reports() {

  const [range, setRange] = useState("This Month");

  return (

    <div className="space-y-8">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Reports & Analytics
          </h1>

          <p className="mt-2 text-stone-500 max-w-3xl">
            Monitor marketplace performance, customer growth, vendor activity,
            revenue trends and operational insights.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">

            <FiFilter />

            Filters

          </button>

          <div className="relative">

            <FiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="rounded-xl border border-stone-300 bg-white py-3 pl-11 pr-5 outline-none focus:border-orange-500"
            >

              <option>This Week</option>
              <option>This Month</option>
              <option>Last 3 Months</option>
              <option>This Year</option>

            </select>

          </div>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">

            <FiDownload />

            Export Report

          </button>

        </div>

      </div>

      {/* ================= KPI ================= */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Revenue"
          value="₹18.4 Lakh"
          change="+12.4%"
          icon={<FiDollarSign />}
          color="orange"
        />

        <StatCard
          title="Orders"
          value="12,485"
          change="+8.9%"
          icon={<FiShoppingBag />}
          color="green"
        />

        <StatCard
          title="Customers"
          value="3,248"
          change="+5.3%"
          icon={<FiUsers />}
          color="blue"
        />

        <StatCard
          title="Growth"
          value="24.8%"
          change="+3.2%"
          icon={<FiTrendingUp />}
          color="red"
        />

      </div>

      {/* ================= CHARTS ================= */}

      <div className="grid gap-6 xl:grid-cols-[2fr_1fr]">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-stone-900">
              Revenue Overview
            </h2>

            <p className="mt-2 text-stone-500">
              Monthly marketplace revenue across all vendors.
            </p>

          </div>

          <RevenueChart />

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="mb-6">

            <h2 className="text-2xl font-bold text-stone-900">
              Orders Distribution
            </h2>

            <p className="mt-2 text-stone-500">
              Completed, Pending & Cancelled Orders.
            </p>

          </div>

          <OrdersChart />

        </div>

      </div>

      {/* ================= CUSTOMER CHART ================= */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="mb-6">

          <h2 className="text-2xl font-bold text-stone-900">
            Customer Growth
          </h2>

          <p className="mt-2 text-stone-500">
            Customer registrations and active subscriptions.
          </p>

        </div>

        <CustomerChart />

      </div>
            {/* ================= Analytics Cards ================= */}

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h3 className="text-xl font-bold text-stone-900">
            Revenue Breakdown
          </h3>

          <div className="mt-6 space-y-5">

            <MetricRow
              title="Subscription Revenue"
              value="₹11.4 Lakh"
              percent={62}
              color="orange"
            />

            <MetricRow
              title="One-Time Orders"
              value="₹4.8 Lakh"
              percent={26}
              color="green"
            />

            <MetricRow
              title="Delivery Charges"
              value="₹1.4 Lakh"
              percent={8}
              color="blue"
            />

            <MetricRow
              title="Other Income"
              value="₹80K"
              percent={4}
              color="red"
            />

          </div>

        </div>

        {/* ---------------- Vendor Performance ---------------- */}

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h3 className="text-xl font-bold text-stone-900">

            Vendor Performance

          </h3>

          <div className="mt-6 space-y-5">

            <PerformanceCard
              title="Active Vendors"
              value="602"
              subtitle="Verified vendors serving customers"
            />

            <PerformanceCard
              title="Average Rating"
              value="4.8 ⭐"
              subtitle="Based on customer reviews"
            />

            <PerformanceCard
              title="Average Delivery"
              value="27 mins"
              subtitle="Across all cities"
            />

          </div>

        </div>

        {/* ---------------- Payment Summary ---------------- */}

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h3 className="text-xl font-bold text-stone-900">

            Payment Summary

          </h3>

          <div className="mt-6 space-y-5">

            <PaymentItem
              title="Successful"
              amount="₹17.9 Lakh"
              status="success"
            />

            <PaymentItem
              title="Pending"
              amount="₹42,000"
              status="pending"
            />

            <PaymentItem
              title="Refunded"
              amount="₹18,400"
              status="refund"
            />

          </div>

        </div>

      </div>

      {/* ================= Marketplace Insights ================= */}

      <div className="grid gap-6 xl:grid-cols-2">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h2 className="text-2xl font-bold text-stone-900">

            Meal Analytics

          </h2>

          <div className="mt-6 grid gap-4">

            <InsightCard
              title="Most Ordered Meal"
              value="Veg Thali"
            />

            <InsightCard
              title="Fastest Growing Category"
              value="Healthy Meals"
            />

            <InsightCard
              title="Average Meal Price"
              value="₹142"
            />

            <InsightCard
              title="Customer Satisfaction"
              value="96.8%"
            />

          </div>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h2 className="text-2xl font-bold text-stone-900">

            Delivery Insights

          </h2>

          <div className="mt-6 grid gap-4">

            <InsightCard
              title="Completed Deliveries"
              value="11,903"
            />

            <InsightCard
              title="Average Delivery Time"
              value="29 mins"
            />

            <InsightCard
              title="On-Time Deliveries"
              value="98.4%"
            />

            <InsightCard
              title="Cancelled Orders"
              value="182"
            />

          </div>

        </div>

      </div>
            {/* ================= Top Vendors & Popular Meals ================= */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* ---------------- Top Vendors ---------------- */}

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold text-stone-900">
                Top Performing Vendors
              </h2>

              <p className="mt-2 text-sm text-stone-500">
                Vendors generating the highest revenue.
              </p>

            </div>

          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200">

            <table className="w-full">

              <thead className="bg-stone-50">

                <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

                  <th className="px-5 py-4">Vendor</th>

                  <th>Orders</th>

                  <th>Revenue</th>

                  <th>Rating</th>

                </tr>

              </thead>

              <tbody>

                {[
                  ["Sharma Kitchen", "1,248", "₹3.4L", "4.9"],
                  ["Annapurna Foods", "1,052", "₹2.8L", "4.8"],
                  ["Nagpur Tiffins", "944", "₹2.3L", "4.7"],
                  ["Home Kitchen", "875", "₹2.1L", "4.8"],
                ].map((vendor) => (

                  <tr
                    key={vendor[0]}
                    className="border-t border-stone-200 hover:bg-orange-50"
                  >

                    <td className="px-5 py-4 font-semibold text-stone-800">
                      {vendor[0]}
                    </td>

                    <td>{vendor[1]}</td>

                    <td>{vendor[2]}</td>

                    <td className="font-semibold text-yellow-600">
                      ⭐ {vendor[3]}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* ---------------- Popular Meals ---------------- */}

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h2 className="text-2xl font-bold text-stone-900">

            Popular Meals

          </h2>

          <p className="mt-2 text-sm text-stone-500">
            Meals most frequently ordered this month.
          </p>

          <div className="mt-6 space-y-4">

            {[
              {
                meal: "Veg Thali",
                orders: "2,480 Orders",
                revenue: "₹2.9L",
              },
              {
                meal: "Paneer Biryani",
                orders: "2,022 Orders",
                revenue: "₹2.4L",
              },
              {
                meal: "Chicken Curry",
                orders: "1,644 Orders",
                revenue: "₹2.2L",
              },
              {
                meal: "Poha Breakfast",
                orders: "1,240 Orders",
                revenue: "₹84K",
              },
            ].map((meal) => (

              <div
                key={meal.meal}
                className="flex items-center justify-between rounded-2xl bg-stone-50 p-4"
              >

                <div>

                  <h3 className="font-bold text-stone-900">
                    {meal.meal}
                  </h3>

                  <p className="text-sm text-stone-500">
                    {meal.orders}
                  </p>

                </div>

                <span className="font-bold text-green-600">
                  {meal.revenue}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* ================= Recent Marketplace Activity ================= */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div>

          <h2 className="text-2xl font-bold text-stone-900">
            Recent Marketplace Activity
          </h2>

          <p className="mt-2 text-stone-500">
            Latest activities across the platform.
          </p>

        </div>

        <div className="mt-6 space-y-4">

          {[
            "125 new customers joined today.",
            "42 vendors completed KYC verification.",
            "₹1.8 Lakh revenue generated in the last 24 hours.",
            "18 new meals were added by vendors.",
            "98.4% deliveries completed successfully today.",
          ].map((activity) => (

            <div
              key={activity}
              className="flex items-center gap-4 rounded-2xl bg-stone-50 p-4"
            >

              <div className="h-3 w-3 rounded-full bg-green-500" />

              <p className="text-stone-700">
                {activity}
              </p>

            </div>

          ))}

        </div>

      </div>
          </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Stat Card                                  */
/* -------------------------------------------------------------------------- */

function StatCard({ title, value, change, icon, color }) {
  const colors = {
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${colors[color]}`}
      >
        {icon}
      </div>

      <h3 className="mt-5 text-sm font-semibold uppercase tracking-wide text-stone-500">
        {title}
      </h3>

      <p className="mt-2 text-4xl font-black text-stone-900">
        {value}
      </p>

      <p className="mt-3 font-semibold text-green-600">
        {change} from previous period
      </p>

    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Metric Row                                   */
/* -------------------------------------------------------------------------- */

function MetricRow({ title, value, percent, color }) {

  const colors = {
    orange: "bg-orange-500",
    green: "bg-green-500",
    blue: "bg-blue-500",
    red: "bg-red-500",
  };

  return (

    <div>

      <div className="mb-2 flex items-center justify-between">

        <span className="font-medium text-stone-700">
          {title}
        </span>

        <span className="font-bold text-stone-900">
          {value}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-stone-200">

        <div
          className={`h-full ${colors[color]}`}
          style={{ width: `${percent}%` }}
        />

      </div>

    </div>

  );

}

/* -------------------------------------------------------------------------- */
/*                             Performance Card                               */
/* -------------------------------------------------------------------------- */

function PerformanceCard({ title, value, subtitle }) {

  return (

    <div className="rounded-2xl border border-stone-200 p-5">

      <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
        {title}
      </h3>

      <p className="mt-3 text-3xl font-black text-stone-900">
        {value}
      </p>

      <p className="mt-2 text-sm text-stone-500">
        {subtitle}
      </p>

    </div>

  );

}

/* -------------------------------------------------------------------------- */
/*                              Payment Item                                  */
/* -------------------------------------------------------------------------- */

function PaymentItem({ title, amount, status }) {

  const styles = {
    success: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    refund: "bg-red-100 text-red-700",
  };

  return (

    <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-4">

      <div>

        <h4 className="font-bold text-stone-900">
          {title}
        </h4>

        <p className="mt-1 text-sm text-stone-500">
          Payment Status
        </p>

      </div>

      <div className="text-right">

        <p className="font-black text-stone-900">
          {amount}
        </p>

        <span
          className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-bold ${styles[status]}`}
        >
          {title}
        </span>

      </div>

    </div>

  );

}

/* -------------------------------------------------------------------------- */
/*                               Insight Card                                 */
/* -------------------------------------------------------------------------- */

function InsightCard({ title, value }) {

  return (

    <div className="rounded-2xl border border-stone-200 p-5 transition hover:border-orange-300 hover:shadow-md">

      <h4 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
        {title}
      </h4>

      <p className="mt-3 text-3xl font-black text-stone-900">
        {value}
      </p>

    </div>

  );

}