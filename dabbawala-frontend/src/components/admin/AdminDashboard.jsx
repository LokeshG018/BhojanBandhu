import {
  FiUsers,
  FiShoppingBag,
  FiDollarSign,
  FiClock,
  FiTrendingUp,
  FiUserCheck,
  FiAlertCircle,
  FiArrowRight,
} from "react-icons/fi";

const stats = [
  {
    title: "Total Customers",
    value: "12,548",
    growth: "+12%",
    icon: FiUsers,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Active Vendors",
    value: "524",
    growth: "+8%",
    icon: FiUserCheck,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Orders Today",
    value: "1,248",
    growth: "+18%",
    icon: FiShoppingBag,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "Revenue",
    value: "₹2.84L",
    growth: "+21%",
    icon: FiDollarSign,
    color: "bg-purple-100 text-purple-700",
  },
];

const quickActions = [
  "Approve Vendors",
  "Manage Customers",
  "View Orders",
  "Manage Coupons",
  "Payment Reports",
  "System Settings",
];

function AdminDashboard() {
  return (
    <main>

      {/* ================= HEADER ================= */}

      <section className="rounded-[2rem] bg-gradient-to-r from-orange-600 to-orange-500 p-10 text-white shadow-xl">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="font-bold uppercase tracking-wider">
              Administrator
            </p>

            <h1 className="mt-4 text-4xl font-extrabold">
              Marketplace Dashboard
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-orange-100">
              Monitor customers, vendors, orders, payments,
              subscriptions and platform performance from one place.
            </p>

          </div>

          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

            <p className="text-sm">
              Today's Summary
            </p>

            <h2 className="mt-2 text-3xl font-extrabold">
              1,248 Orders
            </h2>

            <p className="mt-2 text-orange-100">
              324 currently being delivered
            </p>

          </div>

        </div>

      </section>

      {/* ================= KPI CARDS ================= */}

      <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.title}
              className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm"
            >

              <div className="flex items-center justify-between">

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon size={28} />
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                  {item.growth}
                </span>

              </div>

              <p className="mt-6 text-sm font-semibold text-stone-500">
                {item.title}
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-stone-900">
                {item.value}
              </h2>

            </div>

          );

        })}

      </section>

      {/* ================= QUICK ACTIONS ================= */}

      <section className="mt-10 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-extrabold">
              Quick Actions
            </h2>

            <p className="mt-2 text-stone-600">
              Frequently used administration tasks.
            </p>

          </div>

        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {quickActions.map((action) => (

            <button
              key={action}
              className="flex items-center justify-between rounded-2xl bg-stone-50 px-6 py-5 font-semibold transition hover:bg-orange-50 hover:text-orange-700"
            >

              {action}

              <FiArrowRight />

            </button>

          ))}

        </div>

      </section>

      {/* ================= PLATFORM STATUS ================= */}

      <section className="mt-10 grid gap-6 lg:grid-cols-3">

        <div className="rounded-[2rem] bg-white p-8 shadow-sm">

          <div className="flex items-center gap-3">

            <FiTrendingUp
              className="text-green-600"
              size={28}
            />

            <h3 className="text-xl font-bold">
              Revenue Growth
            </h3>

          </div>

          <h2 className="mt-8 text-5xl font-extrabold text-green-600">
            +21%
          </h2>

          <p className="mt-4 text-stone-600">
            Compared to last month.
          </p>

        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-sm">

          <div className="flex items-center gap-3">

            <FiClock
              className="text-orange-600"
              size={28}
            />

            <h3 className="text-xl font-bold">
              Pending Orders
            </h3>

          </div>

          <h2 className="mt-8 text-5xl font-extrabold text-orange-600">
            84
          </h2>

          <p className="mt-4 text-stone-600">
            Require immediate attention.
          </p>

        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-sm">

          <div className="flex items-center gap-3">

            <FiAlertCircle
              className="text-red-600"
              size={28}
            />

            <h3 className="text-xl font-bold">
              Platform Alerts
            </h3>

          </div>

          <h2 className="mt-8 text-5xl font-extrabold text-red-600">
            7
          </h2>

          <p className="mt-4 text-stone-600">
            Reports waiting for review.
          </p>

        </div>

      </section>
            {/* ================= VENDOR APPROVALS ================= */}

      <section className="mt-10 grid gap-8 xl:grid-cols-[1.3fr_0.7fr]">

        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-extrabold">
                Vendor Approval Queue
              </h2>

              <p className="mt-2 text-stone-600">
                Newly registered vendors awaiting verification.
              </p>

            </div>

            <button className="rounded-full bg-orange-600 px-5 py-2 font-semibold text-white hover:bg-orange-700">
              View All
            </button>

          </div>

          <div className="mt-8 overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-stone-200 text-left">

                  <th className="pb-4">Vendor</th>
                  <th className="pb-4">City</th>
                  <th className="pb-4">Category</th>
                  <th className="pb-4">Status</th>

                </tr>

              </thead>

              <tbody>

                {[
                  ["Sharma Kitchen","Nagpur","Veg Meals"],
                  ["Home Delight","Pune","North Indian"],
                  ["Healthy Bowl","Mumbai","Diet Meals"],
                  ["Annapurna Foods","Nashik","South Indian"],
                ].map((vendor,index)=>(

                  <tr
                    key={index}
                    className="border-b border-stone-100"
                  >

                    <td className="py-5 font-semibold">
                      {vendor[0]}
                    </td>

                    <td>{vendor[1]}</td>

                    <td>{vendor[2]}</td>

                    <td>

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-bold text-yellow-700">
                        Pending
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* ================= ALERTS ================= */}

        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-extrabold">
            Platform Alerts
          </h2>

          <div className="mt-8 space-y-5">

            <div className="rounded-2xl bg-red-50 p-5">

              <p className="font-bold text-red-700">
                High Complaint Rate
              </p>

              <p className="mt-2 text-sm text-stone-600">
                Vendor "ABC Kitchen" has received multiple complaints today.
              </p>

            </div>

            <div className="rounded-2xl bg-yellow-50 p-5">

              <p className="font-bold text-yellow-700">
                Pending Approvals
              </p>

              <p className="mt-2 text-sm text-stone-600">
                18 vendors are waiting for verification.
              </p>

            </div>

            <div className="rounded-2xl bg-blue-50 p-5">

              <p className="font-bold text-blue-700">
                Server Status
              </p>

              <p className="mt-2 text-sm text-stone-600">
                All services are running normally.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= RECENT ORDERS ================= */}

      <section className="mt-10 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-extrabold">
              Recent Orders
            </h2>

            <p className="mt-2 text-stone-600">
              Latest marketplace activity.
            </p>

          </div>

        </div>

        <div className="mt-8 overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-stone-200 text-left">

                <th className="pb-4">Order ID</th>
                <th className="pb-4">Customer</th>
                <th className="pb-4">Vendor</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Status</th>

              </tr>

            </thead>

            <tbody>

              {[
                ["#1001","Rahul","Healthy Bowl","₹180","Delivered"],
                ["#1002","Priya","Sharma Kitchen","₹240","Preparing"],
                ["#1003","Amit","Annapurna Foods","₹320","Out for Delivery"],
                ["#1004","Sneha","Home Delight","₹150","Pending"],
                ["#1005","Rohit","Healthy Bowl","₹260","Delivered"],
              ].map((order,index)=>(

                <tr
                  key={index}
                  className="border-b border-stone-100"
                >

                  <td className="py-5 font-semibold">
                    {order[0]}
                  </td>

                  <td>{order[1]}</td>

                  <td>{order[2]}</td>

                  <td>{order[3]}</td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-bold ${
                        order[4]==="Delivered"
                          ? "bg-green-100 text-green-700"
                          : order[4]==="Preparing"
                          ? "bg-yellow-100 text-yellow-700"
                          : order[4]==="Pending"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {order[4]}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>
            {/* ================= ANALYTICS ================= */}

      <section className="mt-10 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">

        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-extrabold">
            Revenue Analytics
          </h2>

          <p className="mt-2 text-stone-600">
            Monthly platform performance.
          </p>

          <div className="mt-10 flex h-72 items-end gap-4">

            {[42,58,65,48,72,85,63,78,92,68,88,95].map((value,index)=>(
              <div
                key={index}
                className="flex flex-1 items-end rounded-full bg-stone-100"
              >
                <div
                  className="w-full rounded-full bg-orange-600"
                  style={{height:`${value}%`}}
                />
              </div>
            ))}

          </div>

        </div>

        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

          <h2 className="text-2xl font-extrabold">
            Customer Growth
          </h2>

          <div className="mt-8 space-y-8">

            <div>

              <div className="flex justify-between">

                <span>New Customers</span>

                <strong>+845</strong>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[82%] rounded-full bg-green-600"></div>

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Subscriptions</span>

                <strong>76%</strong>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[76%] rounded-full bg-orange-600"></div>

              </div>

            </div>

            <div>

              <div className="flex justify-between">

                <span>Customer Satisfaction</span>

                <strong>94%</strong>

              </div>

              <div className="mt-2 h-3 rounded-full bg-stone-200">

                <div className="h-3 w-[94%] rounded-full bg-blue-600"></div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= TOP VENDORS ================= */}

      <section className="mt-10 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-extrabold">
          Top Performing Vendors
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {[
            {
              name:"Healthy Bowl",
              orders:1254,
              rating:"4.9",
            },
            {
              name:"Sharma Kitchen",
              orders:1098,
              rating:"4.8",
            },
            {
              name:"Home Delight",
              orders:982,
              rating:"4.8",
            },
            {
              name:"Annapurna Foods",
              orders:905,
              rating:"4.7",
            },
          ].map((vendor)=>(
            <div
              key={vendor.name}
              className="rounded-3xl bg-stone-50 p-6"
            >

              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-xl font-black text-white">
                {vendor.name.charAt(0)}
              </div>

              <h3 className="mt-5 text-xl font-bold">
                {vendor.name}
              </h3>

              <p className="mt-2 text-stone-600">
                Orders : {vendor.orders}
              </p>

              <p className="mt-2 font-semibold text-orange-600">
                ⭐ {vendor.rating}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* ================= RECENT ACTIVITY ================= */}

      <section className="mt-10 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-extrabold">
          Recent Activity
        </h2>

        <div className="mt-8 space-y-5">

          {[
            "Vendor 'Healthy Bowl' added a new meal.",
            "Customer Rahul subscribed to Monthly Plan.",
            "Payment of ₹2,450 processed successfully.",
            "New vendor registration received.",
            "Admin approved 4 vendors.",
            "Today's revenue crossed ₹2.8 Lakhs.",
          ].map((activity,index)=>(

            <div
              key={index}
              className="rounded-2xl bg-stone-50 p-5"
            >

              {activity}

            </div>

          ))}

        </div>

      </section>

      {/* ================= SYSTEM STATUS ================= */}

      <section className="mt-10 grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl bg-green-50 p-6 text-center">

          <h3 className="text-3xl font-black text-green-600">
            99.98%
          </h3>

          <p className="mt-2">
            Server Uptime
          </p>

        </div>

        <div className="rounded-3xl bg-blue-50 p-6 text-center">

          <h3 className="text-3xl font-black text-blue-600">
            18ms
          </h3>

          <p className="mt-2">
            API Response
          </p>

        </div>

        <div className="rounded-3xl bg-orange-50 p-6 text-center">

          <h3 className="text-3xl font-black text-orange-600">
            0
          </h3>

          <p className="mt-2">
            Critical Errors
          </p>

        </div>

        <div className="rounded-3xl bg-purple-50 p-6 text-center">

          <h3 className="text-3xl font-black text-purple-600">
            100%
          </h3>

          <p className="mt-2">
            Database Health
          </p>

        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;