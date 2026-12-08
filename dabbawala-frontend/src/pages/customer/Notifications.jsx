import { useEffect, useState } from "react";
import { FiBell, FiCheck } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { notificationService } from "../../services/notificationService";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await notificationService.getMyNotifications();
        if (!active) return;
        setNotifications(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load notifications");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch (err) {
      toast.error(err?.message || "Failed to update notification");
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Notifications</h1>
        <p className="mt-1 text-stone-500">Order and subscription updates from your kitchens.</p>
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiBell className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">You're all caught up!</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`rounded-2xl border p-4 flex items-start justify-between gap-4 ${
                n.isRead ? "border-stone-200 bg-white" : "border-orange-200 bg-orange-50/50"
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-stone-600">
                    {n.type}
                  </span>
                  <h3 className="font-bold text-stone-900">{n.title}</h3>
                </div>
                <p className="mt-1 text-sm text-stone-600">{n.message}</p>
              </div>
              {!n.isRead && (
                <button
                  onClick={() => handleMarkRead(n.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold text-white hover:bg-orange-700 shrink-0"
                >
                  <FiCheck /> Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
