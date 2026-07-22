import { useState } from "react";
import {
  FiCamera,
  FiEdit,
  FiHome,
  FiMail,
  FiMapPin,
  FiPhone,
  FiUser,
} from "react-icons/fi";

export default function Profile() {

  const [profile, setProfile] = useState({
    ownerName: "Lokesh Gakhre",
    kitchenName: "Annapurna Kitchen",
    email: "lokesh@example.com",
    phone: "+91 9876543210",
    address: "Nagpur, Maharashtra",
    cuisine: "North Indian, South Indian, Jain",
    description:
      "Healthy homemade meals prepared with fresh ingredients.",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (

    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-3xl font-extrabold text-stone-900">

            Vendor Profile

          </h1>

          <p className="mt-2 text-stone-500">

            Manage your kitchen information and business profile.

          </p>

        </div>

        <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700">

          <FiEdit />

          Edit Profile

        </button>

      </div>

      {/* Cover */}

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 to-orange-500 p-10 text-white">

        <div className="absolute right-8 top-8">

          <button className="rounded-full bg-white/20 p-3 backdrop-blur hover:bg-white/30">

            <FiCamera size={20} />

          </button>

        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center">

          <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white text-5xl">

            🍱

          </div>

          <div>

            <h2 className="text-4xl font-black">

              {profile.kitchenName}

            </h2>

            <p className="mt-2 text-orange-100">

              Managed by {profile.ownerName}

            </p>

            <span className="mt-4 inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-bold">

              Verified Vendor

            </span>

          </div>

        </div>

      </section>

      {/* Profile Information */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Business Information

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">

              <FiUser />

              Owner Name

            </label>

            <input
              name="ownerName"
              value={profile.ownerName}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div>

            <label className="mb-2 font-semibold">

              Kitchen Name

            </label>

            <input
              name="kitchenName"
              value={profile.kitchenName}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">

              <FiMail />

              Email

            </label>

            <input
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">

              <FiPhone />

              Phone

            </label>

            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div className="md:col-span-2">

            <label className="mb-2 flex items-center gap-2 font-semibold">

              <FiMapPin />

              Address

            </label>

            <textarea
              rows={3}
              name="address"
              value={profile.address}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">

              <FiHome />

              Cuisine

            </label>

            <input
              name="cuisine"
              value={profile.cuisine}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

          <div>

            <label className="mb-2 font-semibold">

              Description

            </label>

            <textarea
              rows={3}
              name="description"
              value={profile.description}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 focus:border-orange-500 outline-none"
            />

          </div>

        </div>

      </section>
            {/* Business & Legal Information */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Business & Legal Information

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              FSSAI License Number

            </label>

            <input
              type="text"
              defaultValue="11522009001234"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              GST Number

            </label>

            <input
              type="text"
              defaultValue="27ABCDE1234F1Z5"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              PAN Number

            </label>

            <input
              type="text"
              defaultValue="ABCDE1234F"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Business Type

            </label>

            <select className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500">

              <option>Home Kitchen</option>

              <option>Cloud Kitchen</option>

              <option>Restaurant</option>

              <option>Catering Service</option>

            </select>

          </div>

        </div>

      </section>

      {/* Bank Details */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Bank Details

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              Account Holder

            </label>

            <input
              defaultValue="Lokesh Gakhre"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Bank Name

            </label>

            <input
              defaultValue="State Bank of India"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Account Number

            </label>

            <input
              defaultValue="XXXX XXXX 4567"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              IFSC Code

            </label>

            <input
              defaultValue="SBIN0001234"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </section>

      {/* Business Hours */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Business Hours

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              Opening Time

            </label>

            <input
              type="time"
              defaultValue="08:00"
              className="w-full rounded-2xl border border-stone-300 p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Closing Time

            </label>

            <input
              type="time"
              defaultValue="22:00"
              className="w-full rounded-2xl border border-stone-300 p-3"
            />

          </div>

        </div>

      </section>

      {/* Delivery Areas */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Delivery Areas

        </h2>

        <div className="mt-6 flex flex-wrap gap-3">

          {[
            "Civil Lines",
            "Dharampeth",
            "Sadar",
            "IT Park",
            "Sitabuldi",
            "Wardha Road",
          ].map((area) => (

            <span
              key={area}
              className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700"
            >

              {area}

            </span>

          ))}

        </div>

      </section>

      {/* Vendor Statistics */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold">

          Business Statistics

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-4">

          <div className="rounded-2xl bg-green-50 p-6 text-center">

            <h3 className="text-3xl font-black text-green-700">

              892

            </h3>

            <p className="mt-2 text-sm text-stone-500">

              Orders Delivered

            </p>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6 text-center">

            <h3 className="text-3xl font-black text-blue-700">

              248

            </h3>

            <p className="mt-2 text-sm text-stone-500">

              Customers

            </p>

          </div>

          <div className="rounded-2xl bg-yellow-50 p-6 text-center">

            <h3 className="text-3xl font-black text-yellow-700">

              ⭐ 4.9

            </h3>

            <p className="mt-2 text-sm text-stone-500">

              Rating

            </p>

          </div>

          <div className="rounded-2xl bg-orange-50 p-6 text-center">

            <h3 className="text-3xl font-black text-orange-700">

              ₹4.8L

            </h3>

            <p className="mt-2 text-sm text-stone-500">

              Lifetime Revenue

            </p>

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

                Order Notifications

              </h3>

              <p className="text-sm text-stone-500">

                Receive notifications when a new order is placed.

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

                Payment Notifications

              </h3>

              <p className="text-sm text-stone-500">

                Get notified when payouts are processed.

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

                Promotional Emails

              </h3>

              <p className="text-sm text-stone-500">

                Receive updates about new platform features.

              </p>

            </div>

            <input
              type="checkbox"
            />

          </label>

        </div>

      </section>

      {/* Security */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Security

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              Current Password

            </label>

            <input
              type="password"
              placeholder="Enter current password"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              New Password

            </label>

            <input
              type="password"
              placeholder="Enter new password"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div className="md:col-span-2">

            <label className="mb-2 block font-semibold">

              Confirm Password

            </label>

            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </section>

      {/* Social Links */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Social Media & Website

        </h2>

        <div className="mt-8 grid gap-6">

          <input
            type="url"
            placeholder="Website URL"
            className="rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="url"
            placeholder="Instagram Profile"
            className="rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="url"
            placeholder="Facebook Page"
            className="rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
          />

        </div>

      </section>

      {/* Upload Section */}

      <section className="rounded-3xl border border-dashed border-orange-300 bg-orange-50 p-8 text-center">

        <h2 className="text-2xl font-bold text-stone-900">

          Upload Kitchen Branding

        </h2>

        <p className="mt-2 text-stone-600">

          Upload your kitchen logo and cover image to improve your storefront.

        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <button className="rounded-2xl border border-orange-300 bg-white px-6 py-3 font-semibold text-orange-700 transition hover:bg-orange-100">

            Upload Logo

          </button>

          <button className="rounded-2xl border border-orange-300 bg-white px-6 py-3 font-semibold text-orange-700 transition hover:bg-orange-100">

            Upload Cover

          </button>

        </div>

      </section>

      {/* Save Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Save Profile

            </h2>

            <p className="mt-2 text-stone-500">

              Review your information before saving changes.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="rounded-2xl border border-stone-300 px-6 py-3 font-semibold transition hover:bg-stone-100">

              Cancel

            </button>

            <button className="rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              Save Changes

            </button>

          </div>

        </div>

      </section>

    </div>

  );

}