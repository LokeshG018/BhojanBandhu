import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiDollarSign,
  FiShoppingBag,
  FiUserCheck,
  FiUsers,
  FiXCircle,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { adminService } from "../../services/adminService";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pendingProviders, setPendingProviders] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const reloadAdminData = useCallback(async () => {
    const [statsRes, providersRes, ordersRes] = await Promise.all([
      adminService.dashboard(),
      adminService.getProviders({ status: "PENDING", size: 10 }),
      adminService.getOrders({ size: 5 }),
    ]);
    setStats(statsRes.data);
    setPendingProviders(providersRes.data?.content || []);
    setRecentOrders(ordersRes.data?.content || []);
  }, []);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [statsRes, providersRes, ordersRes] = await Promise.all([
          adminService.dashboard(),
          adminService.getProviders({ status: "PENDING", size: 10 }),
          adminService.getOrders({ size: 5 }),
        ]);
        if (!active) return;
        setStats(statsRes.data);
        setPendingProviders(providersRes.data?.content || []);
        setRecentOrders(ordersRes.data?.content || []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load admin dashboard");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const handleReview = async (providerId, approvalStatus) => {
    let rejectionReason;
    if (approvalStatus === "REJECTED") {
      rejectionReason = window.prompt("Enter rejection reason:");
      if (!rejectionReason || !rejectionReason.trim()) return;
    }
    try {
      await adminService.reviewProviderApproval(providerId, {
        approvalStatus,
        rejectionReason,
      });
      toast.success(`Kitchen ${approvalStatus.toLowerCase()}`);
      await reloadAdminData();
    } catch (err) {
      toast.error(err?.message || "Failed to review kitchen");
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  const cards = [
    {
      title: "Total Users",
      value: stats?.totalUsers ?? 0,
      sub: `${stats?.totalCustomers ?? 0} customers • ${stats?.totalVendors ?? 0} vendors`,
      Icon: FiUsers,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Approved Kitchens",
      value: stats?.approvedProviders ?? 0,
      sub: `${stats?.pendingProviders ?? 0} pending approval`,
      Icon: FiUserCheck,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders ?? 0,
      sub: `${stats?.todaysOrders ?? 0} scheduled today`,
      Icon: FiShoppingBag,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Platform Revenue",
      value: `₹${Number(stats?.totalRevenue ?? 0).toLocaleString()}`,
      sub: `${stats?.activeSubscriptions ?? 0} active subscriptions`,
      Icon: FiDollarSign,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  return (
    <main className="space-y-8">
      <section className="rounded-[2rem] bg-gradient-to-r from-orange-600 to-orange-500 p-8 text-white shadow-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-100">Administrator</p>
            <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Marketplace Dashboard</h1>
            <p className="mt-2 max-w-2xl text-orange-100">
              Monitor customers, approve kitchens, track orders, and manage subscriptions in real time.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-wider text-orange-100">Pending Approvals</p>
            <h2 className="mt-1 text-3xl font-extrabold">{stats?.pendingProviders ?? 0} Kitchens</h2>
          </div>
        </div>
      </section>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ title, value, sub, Icon, color }) => (
          <div key={title} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
            <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}>
              <Icon size={22} />
            </span>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-stone-500">{title}</p>
            <strong className="mt-1 block text-3xl font-extrabold text-stone-950">{value}</strong>
            <span className="mt-1 block text-xs font-semibold text-stone-400">{sub}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-stone-950">Pending Kitchen Approvals</h2>
            <Link to="/admin/vendors" className="text-xs font-bold text-orange-600 hover:underline">
              View all
            </Link>
          </div>

          {pendingProviders.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500">No pending kitchen approvals.</p>
          ) : (
            <div className="space-y-3">
              {pendingProviders.map((p) => (
                <div key={p.id} className="rounded-2xl border border-stone-200 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-bold text-stone-900">{p.kitchenName}</h3>
                    <p className="text-xs text-stone-500">{p.city} • {p.ownerName} • {p.contactPhone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReview(p.id, "APPROVED")}
                      className="inline-flex items-center gap-1 rounded-full bg-green-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-green-700"
                    >
                      <FiCheckCircle /> Approve
                    </button>
                    <button
                      onClick={() => handleReview(p.id, "REJECTED")}
                      className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-200"
                    >
                      <FiXCircle /> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold text-stone-950">Recent Platform Orders</h2>
            <Link to="/admin/orders" className="text-xs font-bold text-orange-600 hover:underline">
              View all
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="py-8 text-center text-sm text-stone-500">No orders placed yet.</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-stone-200 p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-extrabold text-orange-700">{o.orderNumber}</span>
                    <h3 className="font-bold text-stone-900">{o.mealName} × {o.quantity}</h3>
                    <p className="text-xs text-stone-500">{o.customerName} → {o.kitchenName}</p>
                  </div>
                  <div className="text-right">
                    <strong className="block text-stone-950">₹{o.totalAmount}</strong>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-bold text-stone-700">
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
