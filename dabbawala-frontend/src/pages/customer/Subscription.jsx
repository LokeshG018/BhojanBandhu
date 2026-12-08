import { useContext, useEffect, useState } from "react";
import { FiCalendar, FiPauseCircle, FiPlayCircle, FiXCircle } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { AuthContext } from "../../context/contexts";
import { customerService } from "../../services/customerService";

const STATUS_STYLE = {
  ACTIVE: "bg-green-100 text-green-700",
  PAUSED: "bg-amber-100 text-amber-700",
  CANCELLED: "bg-red-100 text-red-700",
  COMPLETED: "bg-blue-100 text-blue-700",
  EXPIRED: "bg-stone-100 text-stone-600",
};

export default function Subscription() {
  const { user } = useContext(AuthContext);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pauseTarget, setPauseTarget] = useState(null);
  const [pauseDate, setPauseDate] = useState(new Date().toISOString().split("T")[0]);
  const [mealSession, setMealSession] = useState("BOTH");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const reloadSubscriptions = async () => {
    if (!user?.id) return;
    const res = await customerService.getCustomerSubscriptions(user.id);
    setSubscriptions(Array.isArray(res.data) ? res.data : []);
  };

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        const res = await customerService.getCustomerSubscriptions(user.id);
        if (!active) return;
        setSubscriptions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (active) toast.error(err?.message || "Failed to load subscriptions");
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user]);

  const openPauseModal = (sub) => {
    setPauseTarget(sub);
    setPauseDate(new Date().toISOString().split("T")[0]);
    setMealSession(sub.mealType || "BOTH");
    setReason("");
  };

  const handlePause = async (e) => {
    e.preventDefault();
    if (!pauseTarget) return;
    try {
      setSubmitting(true);
      await customerService.pauseSubscription(pauseTarget.id, {
        pauseDate,
        mealSession,
        reason: reason.trim() || undefined,
      });
      toast.success("Subscription paused successfully");
      setPauseTarget(null);
      await reloadSubscriptions();
    } catch (err) {
      toast.error(err?.message || "Could not pause subscription");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResume = async (id) => {
    try {
      await customerService.resumeSubscription(id);
      toast.success("Subscription resumed");
      await reloadSubscriptions();
    } catch (err) {
      toast.error(err?.message || "Could not resume subscription");
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this subscription? This action cannot be undone.")) return;
    try {
      await customerService.cancelSubscription(id);
      toast.success("Subscription cancelled");
      await reloadSubscriptions();
    } catch (err) {
      toast.error(err?.message || "Could not cancel subscription");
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
        <h1 className="text-3xl font-extrabold text-stone-900">My Subscriptions</h1>
        <p className="mt-1 text-stone-500">
          Manage your active tiffin plans, pause lunch or dinner before cutoff, and view history.
        </p>
      </div>

      {subscriptions.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <FiCalendar className="mx-auto text-4xl text-stone-300" />
          <p className="mt-3 font-bold text-stone-700">No subscriptions yet</p>
          <p className="mt-1 text-sm text-stone-500">
            Explore kitchens from your dashboard to subscribe to a daily or monthly meal plan.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {subscriptions.map((sub) => (
            <div key={sub.id} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-0.5 text-xs font-bold ${STATUS_STYLE[sub.status] || "bg-stone-100"}`}>
                      {sub.status}
                    </span>
                    <span className="rounded-full bg-orange-50 px-3 py-0.5 text-xs font-bold text-orange-700">
                      {sub.mealType}
                    </span>
                  </div>
                  <h2 className="mt-2 text-xl font-extrabold text-stone-950">{sub.planName}</h2>
                  <p className="text-sm font-semibold text-stone-500">
                    {sub.kitchenName} • {sub.startDate} to {sub.endDate}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <strong className="text-2xl font-extrabold text-stone-950">₹{sub.planPrice}</strong>
                  <p className="text-xs font-bold text-stone-500">
                    {sub.remainingMealDays} of {sub.totalMealDays} meal days left • {sub.pausedDays} paused
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-stone-100">
                {sub.status === "ACTIVE" && (
                  <button
                    onClick={() => openPauseModal(sub)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-2 text-xs font-bold text-amber-800 hover:bg-amber-200"
                  >
                    <FiPauseCircle /> Pause Plan
                  </button>
                )}
                {sub.status === "PAUSED" && (
                  <button
                    onClick={() => handleResume(sub.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-800 hover:bg-green-200"
                  >
                    <FiPlayCircle /> Resume Plan
                  </button>
                )}
                {(sub.status === "ACTIVE" || sub.status === "PAUSED") && (
                  <button
                    onClick={() => handleCancel(sub.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                  >
                    <FiXCircle /> Cancel Subscription
                  </button>
                )}
              </div>

              {sub.pauses?.length > 0 && (
                <div className="rounded-2xl bg-stone-50 p-4 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">Pause History</p>
                  {sub.pauses.map((p) => (
                    <div key={p.id} className="flex flex-wrap justify-between text-xs text-stone-700">
                      <span>
                        <strong>{p.mealSession}</strong> from {p.pauseDate}
                        {p.resumeDate ? ` to ${p.resumeDate}` : " (currently paused)"}
                      </span>
                      {p.reason && <span className="text-stone-500">{p.reason}</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {pauseTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl relative">
            <button
              onClick={() => setPauseTarget(null)}
              className="absolute top-4 right-4 font-bold text-stone-400 hover:text-stone-600"
            >
              ✕
            </button>
            <h3 className="text-xl font-extrabold text-stone-950">Pause Subscription</h3>
            <p className="mt-1 text-xs text-stone-500">
              Same-day pauses must be submitted before the kitchen's lunch/dinner cutoff time (IST).
            </p>

            <form onSubmit={handlePause} className="mt-5 space-y-4">
              <label className="grid gap-1.5 text-sm font-bold text-stone-700">
                Pause Date
                <input
                  type="date"
                  value={pauseDate}
                  min={new Date().toISOString().split("T")[0]}
                  max={pauseTarget.endDate}
                  onChange={(e) => setPauseDate(e.target.value)}
                  className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                  required
                />
              </label>

              <label className="grid gap-1.5 text-sm font-bold text-stone-700">
                Meal Session
                <select
                  value={mealSession}
                  onChange={(e) => setMealSession(e.target.value)}
                  className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                >
                  {pauseTarget.mealType === "BOTH" ? (
                    <>
                      <option value="BOTH">Both Lunch & Dinner</option>
                      <option value="LUNCH">Lunch Only</option>
                      <option value="DINNER">Dinner Only</option>
                    </>
                  ) : (
                    <option value={pauseTarget.mealType}>{pauseTarget.mealType}</option>
                  )}
                </select>
              </label>

              <label className="grid gap-1.5 text-sm font-bold text-stone-700">
                Reason (optional)
                <input
                  type="text"
                  placeholder="e.g., Travelling out of town"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-orange-600 py-3 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
              >
                {submitting ? "Pausing..." : "Confirm Pause"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
