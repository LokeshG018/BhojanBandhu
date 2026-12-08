import { useState } from "react";
import {
  FiSave,
  FiSettings,
  FiGlobe,
  FiMapPin,
  FiClock,
  FiInfo,
  FiShield,
  FiBell,
  FiCreditCard,
  FiTruck,
  FiMail,
  FiMonitor,
} from "react-icons/fi";

export default function Settings() {

  const [platformName, setPlatformName] = useState("BhojanBandhu");

  const [supportEmail, setSupportEmail] = useState(
    "support@bhojanbandhu.com"
  );

  const [supportPhone, setSupportPhone] = useState("+91 9876543210");

  const [currency, setCurrency] = useState("INR");

  const [timezone, setTimezone] = useState(
    "Asia/Kolkata"
  );

  return (

    <div className="space-y-8">

      {/* ================= Header ================= */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">

            Admin Portal

          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">

            Platform Settings

          </h1>

          <p className="mt-2 max-w-3xl text-stone-500">

            Configure marketplace preferences, security,
            notifications, payment gateways and platform behaviour.

          </p>

        </div>

        <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

          <FiSave />

          Save Changes

        </button>

      </div>

      {/* ================= General Settings ================= */}

      <SettingCard
        title="General Settings"
        description="Basic marketplace information."
        icon={<FiSettings />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Platform Name

            </label>

            <input
              value={platformName}
              onChange={(e) => setPlatformName(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Currency

            </label>

            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >

              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>

            </select>

          </div>

        </div>

      </SettingCard>

      {/* ================= Contact Settings ================= */}

      <SettingCard
        title="Support Information"
        description="Public support details."
        icon={<FiInfo />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Support Email

            </label>

            <input
              value={supportEmail}
              onChange={(e) => setSupportEmail(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Support Phone

            </label>

            <input
              value={supportPhone}
              onChange={(e) => setSupportPhone(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </SettingCard>

      {/* ================= Regional ================= */}

      <SettingCard
        title="Regional Preferences"
        description="Configure language, timezone and location."
        icon={<FiGlobe />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Time Zone

            </label>

            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >

              <option>Asia/Kolkata</option>
              <option>Asia/Dubai</option>
              <option>Europe/London</option>

            </select>

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Default City

            </label>

            <div className="relative">

              <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"/>

              <input
                defaultValue="Nagpur"
                className="w-full rounded-xl border border-stone-300 py-3 pl-11 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>

        </div>

      </SettingCard>

      {/* ================= Operating Hours ================= */}

      <SettingCard
        title="Marketplace Timing"
        description="Configure marketplace working hours."
        icon={<FiClock />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Opening Time

            </label>

            <input
              type="time"
              defaultValue="07:00"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">

              Closing Time

            </label>

            <input
              type="time"
              defaultValue="22:00"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </SettingCard>
            {/* ================= Security Settings ================= */}

      <SettingCard
        title="Security Settings"
        description="Authentication and password policies."
        icon={<FiShield />}
      >

        <div className="space-y-6">

          <ToggleSetting
            title="Enable Two-Factor Authentication"
            description="Require administrators to verify login using OTP."
            defaultChecked
          />

          <ToggleSetting
            title="Allow Vendor Self Registration"
            description="New vendors can register and wait for approval."
            defaultChecked
          />

          <ToggleSetting
            title="Force Password Reset Every 90 Days"
            description="Improve platform security."
          />

          <ToggleSetting
            title="Enable Login Audit Logs"
            description="Track every administrator login."
            defaultChecked
          />

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Minimum Password Length
              </label>

              <input
                type="number"
                defaultValue={8}
                className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Session Timeout (Minutes)
              </label>

              <input
                type="number"
                defaultValue={30}
                className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

          </div>

        </div>

      </SettingCard>

      {/* ================= Notification Settings ================= */}

      <SettingCard
        title="Notification Settings"
        description="Configure platform notifications."
        icon={<FiBell />}
      >

        <div className="space-y-6">

          <ToggleSetting
            title="Email Notifications"
            description="Send emails for orders and subscriptions."
            defaultChecked
          />

          <ToggleSetting
            title="SMS Notifications"
            description="Send SMS updates to customers."
            defaultChecked
          />

          <ToggleSetting
            title="Push Notifications"
            description="Enable mobile push notifications."
            defaultChecked
          />

          <ToggleSetting
            title="Vendor Alerts"
            description="Notify vendors instantly about new orders."
            defaultChecked
          />

        </div>

      </SettingCard>

      {/* ================= Payment Settings ================= */}

      <SettingCard
        title="Payment Gateway"
        description="Configure payment processing."
        icon={<FiCreditCard />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">
              Payment Provider
            </label>

            <select className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500">

              <option>Razorpay</option>

              <option>Stripe</option>

              <option>PayU</option>

            </select>

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">
              Transaction Fee (%)
            </label>

            <input
              defaultValue="2"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

        <div className="mt-8 space-y-5">

          <ToggleSetting
            title="Cash On Delivery"
            description="Allow customers to pay during delivery."
            defaultChecked
          />

          <ToggleSetting
            title="Online Payments"
            description="Accept UPI, Cards and Net Banking."
            defaultChecked
          />

          <ToggleSetting
            title="Automatic Refunds"
            description="Automatically process refunds after cancellation."
          />

        </div>

      </SettingCard>
            {/* ================= Delivery Settings ================= */}

      <SettingCard
        title="Delivery Settings"
        description="Configure delivery operations and order assignments."
        icon={<FiTruck />}
      >

        <div className="space-y-6">

          <ToggleSetting
            title="Auto Assign Delivery Partner"
            description="Automatically assign deliveries to available delivery partners."
            defaultChecked
          />

          <ToggleSetting
            title="Live Order Tracking"
            description="Allow customers to track delivery in real-time."
            defaultChecked
          />

          <ToggleSetting
            title="Enable Delivery OTP"
            description="Require OTP verification before completing delivery."
            defaultChecked
          />

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Maximum Delivery Radius (KM)
              </label>

              <input
                type="number"
                defaultValue="20"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Average Delivery Time (Minutes)
              </label>

              <input
                type="number"
                defaultValue="30"
                className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

          </div>

        </div>

      </SettingCard>

      {/* ================= Email Configuration ================= */}

      <SettingCard
        title="Email Configuration"
        description="SMTP server settings used by the platform."
        icon={<FiMail />}
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block text-sm font-semibold">
              SMTP Host
            </label>

            <input
              defaultValue="smtp.gmail.com"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">
              SMTP Port
            </label>

            <input
              defaultValue="587"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">
              Sender Email
            </label>

            <input
              defaultValue="support@bhojanbandhu.com"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm font-semibold">
              Sender Name
            </label>

            <input
              defaultValue="BhojanBandhu"
              className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </SettingCard>

      {/* ================= Appearance ================= */}

      <SettingCard
        title="Appearance"
        description="Customize dashboard appearance."
        icon={<FiMonitor />}
      >

        <div className="space-y-6">

          <ToggleSetting
            title="Dark Mode"
            description="Allow users to switch between light and dark themes."
          />

          <ToggleSetting
            title="Compact Dashboard"
            description="Reduce spacing inside tables and cards."
          />

          <ToggleSetting
            title="Show Dashboard Animations"
            description="Enable subtle UI animations."
            defaultChecked
          />

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Primary Theme Color
              </label>

              <select className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500">

                <option>Orange</option>
                <option>Blue</option>
                <option>Green</option>

              </select>

            </div>

            <div>

              <label className="mb-2 block text-sm font-semibold">
                Dashboard Density
              </label>

              <select className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500">

                <option>Comfortable</option>
                <option>Compact</option>

              </select>

            </div>

          </div>

        </div>

      </SettingCard>
            {/* ================= Save Panel ================= */}

      <div className="rounded-3xl border border-orange-200 bg-orange-50 p-6">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">
              Save Configuration
            </h2>

            <p className="mt-2 text-stone-600">
              Review all platform settings before saving. Changes will affect
              the entire marketplace.
            </p>

          </div>

          <div className="flex gap-3">

            <button className="rounded-xl border border-stone-300 bg-white px-6 py-3 font-semibold hover:border-orange-400">
              Reset
            </button>

            <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700">

              <FiSave />

              Save Changes

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

/* -------------------------------------------------------------------------- */
/*                               Setting Card                                 */
/* -------------------------------------------------------------------------- */

function SettingCard({
  title,
  description,
  icon,
  children,
}) {
  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

      <div className="mb-8 flex items-start gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-orange-600">

          {icon}

        </div>

        <div>

          <h2 className="text-2xl font-bold text-stone-900">
            {title}
          </h2>

          <p className="mt-2 text-stone-500">
            {description}
          </p>

        </div>

      </div>

      {children}

    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Toggle Component                               */
/* -------------------------------------------------------------------------- */

function ToggleSetting({
  title,
  description,
  defaultChecked = false,
}) {

  const [enabled, setEnabled] = useState(defaultChecked);

  return (

    <div className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

      <div>

        <h3 className="font-bold text-stone-900">
          {title}
        </h3>

        <p className="mt-1 text-sm text-stone-500">
          {description}
        </p>

      </div>

      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative h-7 w-14 rounded-full transition ${
          enabled
            ? "bg-orange-600"
            : "bg-stone-300"
        }`}
      >

        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
            enabled
              ? "left-8"
              : "left-1"
          }`}
        />

      </button>

    </div>

  );

}