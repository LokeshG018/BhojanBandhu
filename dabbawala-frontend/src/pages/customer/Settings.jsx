import { useState } from "react";

import {
  FiGlobe,
  FiMoon,
  FiSettings,
  FiSun,
} from "react-icons/fi";

export default function Settings() {
  const [settings, setSettings] = useState({
    theme: "light",
    language: "English",
    timezone: "Asia/Kolkata",
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-extrabold text-stone-900">

          Account Settings

        </h1>

        <p className="mt-2 text-stone-500">

          Manage your application preferences,
          privacy and account settings.

        </p>

      </div>

      {/* Account Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex items-center gap-3">

          <FiSettings className="text-2xl text-orange-600" />

          <h2 className="text-2xl font-bold">

            General Preferences

          </h2>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {/* Theme */}

          <div>

            <label className="mb-3 block font-semibold">

              Theme

            </label>

            <div className="grid grid-cols-2 gap-4">

              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    theme: "light",
                  })
                }
                className={`rounded-2xl border p-5 transition ${
                  settings.theme === "light"
                    ? "border-orange-500 bg-orange-50"
                    : "border-stone-300"
                }`}
              >

                <FiSun className="mx-auto text-3xl text-orange-500" />

                <p className="mt-3 font-semibold">

                  Light

                </p>

              </button>

              <button
                onClick={() =>
                  setSettings({
                    ...settings,
                    theme: "dark",
                  })
                }
                className={`rounded-2xl border p-5 transition ${
                  settings.theme === "dark"
                    ? "border-orange-500 bg-orange-50"
                    : "border-stone-300"
                }`}
              >

                <FiMoon className="mx-auto text-3xl text-stone-700" />

                <p className="mt-3 font-semibold">

                  Dark

                </p>

              </button>

            </div>

          </div>

          {/* Language */}

          <div>

            <label className="mb-3 block font-semibold">

              Language

            </label>

            <div className="relative">

              <FiGlobe className="absolute left-4 top-4 text-stone-400" />

              <select
                name="language"
                value={settings.language}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              >

                <option>English</option>
                <option>Hindi</option>
                <option>Marathi</option>

              </select>

            </div>

          </div>

          {/* Timezone */}

          <div className="md:col-span-2">

            <label className="mb-3 block font-semibold">

              Time Zone

            </label>

            <select
              name="timezone"
              value={settings.timezone}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            >

              <option>Asia/Kolkata</option>

              <option>Asia/Dubai</option>

              <option>Europe/London</option>

              <option>America/New_York</option>

            </select>

          </div>

        </div>

      </section>
            {/* Notification Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Notification Preferences

        </h2>

        <div className="mt-8 space-y-5">

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">

                Order Updates

              </h3>

              <p className="text-sm text-stone-500">

                Receive notifications about your orders.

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

                Delivery Alerts

              </h3>

              <p className="text-sm text-stone-500">

                Notify me when my meal is on the way.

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

                Promotional Offers

              </h3>

              <p className="text-sm text-stone-500">

                Receive offers, coupons and discounts.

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

                Subscription Reminders

              </h3>

              <p className="text-sm text-stone-500">

                Notify me before subscription renewal.

              </p>

            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

        </div>

      </section>

      {/* Privacy Settings */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Privacy Settings

        </h2>

        <div className="mt-8 space-y-5">

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">

                Show Profile to Vendors

              </h3>

              <p className="text-sm text-stone-500">

                Vendors can view your profile details.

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

                Share Order History

              </h3>

              <p className="text-sm text-stone-500">

                Improve recommendations using order history.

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

                Personalized Recommendations

              </h3>

              <p className="text-sm text-stone-500">

                Allow BhojanBandhu AI to personalize meals.

              </p>

            </div>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

        </div>

      </section>

      {/* Delivery Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Delivery Preferences

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              Preferred Delivery Time

            </label>

            <select className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500">

              <option>Lunch (12 PM - 2 PM)</option>

              <option>Dinner (7 PM - 9 PM)</option>

              <option>Flexible</option>

            </select>

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Default Delivery Address

            </label>

            <select className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500">

              <option>Home</option>

              <option>Office</option>

            </select>

          </div>

        </div>

      </section>

      {/* Payment Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Payment Preferences

        </h2>

        <div className="mt-8 grid gap-5">

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Save Payment Methods

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Enable Auto Payment for Subscription

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

        </div>

      </section>
            {/* Security Settings */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">
          Security
        </h2>

        <div className="mt-8 space-y-5">

          <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">
                Two-Factor Authentication
              </h3>

              <p className="text-sm text-stone-500">
                Add an extra layer of security to your account.
              </p>

            </div>

            <button className="rounded-xl bg-orange-600 px-5 py-2 font-semibold text-white transition hover:bg-orange-700">
              Enable
            </button>

          </div>

          <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">
                Change Password
              </h3>

              <p className="text-sm text-stone-500">
                Update your account password regularly for better security.
              </p>

            </div>

            <button className="rounded-xl border border-orange-300 px-5 py-2 font-semibold text-orange-700 transition hover:bg-orange-50">
              Change
            </button>

          </div>

        </div>

      </section>

      {/* Connected Devices */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">
          Connected Devices
        </h2>

        <div className="mt-8 space-y-4">

          <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">
                Windows PC
              </h3>

              <p className="text-sm text-stone-500">
                Chrome • Nagpur • Active Now
              </p>

            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
              Current Device
            </span>

          </div>

          <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <div>

              <h3 className="font-semibold">
                Android Phone
              </h3>

              <p className="text-sm text-stone-500">
                BhojanBandhu App • Last Active Yesterday
              </p>

            </div>

            <button className="rounded-xl border border-red-300 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-50">
              Sign Out
            </button>

          </div>

        </div>

      </section>

      {/* Save Settings */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">
              Save Your Settings
            </h2>

            <p className="mt-2 text-stone-500">
              Your preferences will be applied across all BhojanBandhu services.
            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">
              Reset to Default
            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">
              Save Settings
            </button>

          </div>

        </div>

      </section>

      {/* Danger Zone */}

      <section className="rounded-3xl border border-red-200 bg-red-50 p-8">

        <h2 className="text-2xl font-bold text-red-700">
          Danger Zone
        </h2>

        <p className="mt-3 max-w-3xl text-stone-600">
          Permanently deleting your account will remove your profile,
          subscriptions, saved addresses, payment preferences, and order
          history. This action cannot be undone.
        </p>

        <button className="mt-6 rounded-2xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700">
          Delete My Account
        </button>

      </section>

    </div>
  );
}