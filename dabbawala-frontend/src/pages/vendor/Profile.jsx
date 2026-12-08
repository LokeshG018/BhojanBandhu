import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { vendorService } from "../../services/vendorService";

export default function Profile() {
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [kitchenName, setKitchenName] = useState("");
  const [description, setDescription] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [serviceAreas, setServiceAreas] = useState("");
  const [lunchCutoffTime, setLunchCutoffTime] = useState("10:30");
  const [dinnerCutoffTime, setDinnerCutoffTime] = useState("16:00");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const res = await vendorService.getMyProvider();
        if (!active) return;
        const p = res.data;
        setProvider(p);
        setKitchenName(p.kitchenName || "");
        setDescription(p.description || "");
        setContactPhone(p.contactPhone || "");
        setContactEmail(p.contactEmail || "");
        setAddress(p.address || "");
        setCity(p.city || "");
        setPincode(p.pincode || "");
        setServiceAreas(p.serviceAreas || "");
        setLunchCutoffTime((p.lunchCutoffTime || "10:30").slice(0, 5));
        setDinnerCutoffTime((p.dinnerCutoffTime || "16:00").slice(0, 5));
      } catch (err) {
        if (active && err?.status !== 404) {
          toast.error(err?.message || "Failed to load kitchen profile");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!provider?.id) return;
    try {
      setSaving(true);
      await vendorService.updateProvider(provider.id, {
        kitchenName,
        description,
        contactPhone,
        contactEmail: contactEmail || undefined,
        address,
        city,
        pincode,
        serviceAreas,
        lunchCutoffTime,
        dinnerCutoffTime,
      });
      toast.success("Kitchen profile updated");
    } catch (err) {
      toast.error(err?.message || "Failed to update kitchen profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="rounded-3xl border border-stone-200 bg-white p-8 text-center text-stone-600">
        Please register your kitchen from the Vendor Dashboard first.
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">Kitchen Profile & Cutoff Settings</h1>
        <p className="mt-1 text-stone-500">Update your kitchen information and meal pause cutoff times (IST).</p>
      </div>

      <form onSubmit={handleSave} className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-xs font-bold text-stone-600 sm:col-span-2">
          Kitchen Name
          <input
            value={kitchenName}
            onChange={(e) => setKitchenName(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
            required
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600 sm:col-span-2">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          Contact Phone
          <input
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
            required
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          Contact Email
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          City
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
            required
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          Pincode
          <input
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
            required
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600 sm:col-span-2">
          Address
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
            required
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600 sm:col-span-2">
          Service Areas
          <input
            value={serviceAreas}
            onChange={(e) => setServiceAreas(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          Lunch Cutoff Time (IST)
          <input
            type="time"
            value={lunchCutoffTime}
            onChange={(e) => setLunchCutoffTime(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
          />
        </label>
        <label className="grid gap-1 text-xs font-bold text-stone-600">
          Dinner Cutoff Time (IST)
          <input
            type="time"
            value={dinnerCutoffTime}
            onChange={(e) => setDinnerCutoffTime(e.target.value)}
            className="rounded-xl border border-stone-300 px-3 py-2.5 text-sm font-normal text-stone-900 outline-none focus:border-orange-500"
          />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="sm:col-span-2 rounded-full bg-orange-600 py-3 font-bold text-white hover:bg-orange-700 disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Kitchen Profile"}
        </button>
      </form>
    </div>
  );
}
