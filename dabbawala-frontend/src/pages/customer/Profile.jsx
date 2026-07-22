import { useState } from "react";

import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiEdit2,
  FiSave,
  FiAward,
} from "react-icons/fi";

export default function Profile() {
  const [profile, setProfile] = useState({
    firstName: "Lokesh",
    lastName: "Gakhre",
    email: "lokesh@example.com",
    phone: "+91 9876543210",
    dob: "2002-05-15",
    gender: "Male",
    address: "IT Park Road",
    city: "Nagpur",
    state: "Maharashtra",
    pincode: "440001",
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

      <div className="flex flex-col gap-2">

        <h1 className="text-3xl font-extrabold text-stone-900">

          My Profile

        </h1>

        <p className="text-stone-500">

          Manage your personal information,
          delivery address and account preferences.

        </p>

      </div>

      {/* Profile Summary */}

      <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">

          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-orange-600 text-5xl font-black text-white">

            {profile.firstName.charAt(0)}

          </div>

          <div className="flex-1">

            <h2 className="text-3xl font-black text-stone-900">

              {profile.firstName} {profile.lastName}

            </h2>

            <p className="mt-2 text-stone-500">

              Premium Customer

            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">

                Active Account

              </span>

              <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">

                Monthly Subscription

              </span>

            </div>

          </div>

          <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-700">

            <FiEdit2 />

            Edit Profile

          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-4">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <FiAward className="text-3xl text-orange-600" />

          <p className="mt-3 text-sm text-stone-500">

            Loyalty Points

          </p>

          <h2 className="mt-2 text-3xl font-black">

            2450

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <p className="text-sm text-stone-500">

            Orders

          </p>

          <h2 className="mt-2 text-3xl font-black">

            148

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <p className="text-sm text-stone-500">

            Active Subscription

          </p>

          <h2 className="mt-2 text-xl font-black text-green-600">

            Yes

          </h2>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <p className="text-sm text-stone-500">

            Member Since

          </p>

          <h2 className="mt-2 text-xl font-black">

            2025

          </h2>

        </div>

      </div>

      {/* Personal Information */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Personal Information

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 block font-semibold">

              First Name

            </label>

            <div className="relative">

              <FiUser className="absolute left-4 top-4 text-stone-400" />

              <input
                type="text"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Last Name

            </label>

            <input
              type="text"
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Email

            </label>

            <div className="relative">

              <FiMail className="absolute left-4 top-4 text-stone-400" />

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Phone

            </label>

            <div className="relative">

              <FiPhone className="absolute left-4 top-4 text-stone-400" />

              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>
                    <div>

            <label className="mb-2 block font-semibold">

              Date of Birth

            </label>

            <div className="relative">

              <FiCalendar className="absolute left-4 top-4 text-stone-400" />

              <input
                type="date"
                name="dob"
                value={profile.dob}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              Gender

            </label>

            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            >

              <option>Male</option>
              <option>Female</option>
              <option>Other</option>

            </select>

          </div>

        </div>

      </section>

      {/* Delivery Address */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Delivery Address

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          <div className="md:col-span-2">

            <label className="mb-2 block font-semibold">

              Address

            </label>

            <div className="relative">

              <FiMapPin className="absolute left-4 top-4 text-stone-400" />

              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                className="w-full rounded-2xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />

            </div>

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              City

            </label>

            <input
              type="text"
              name="city"
              value={profile.city}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              State

            </label>

            <input
              type="text"
              name="state"
              value={profile.state}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

          <div>

            <label className="mb-2 block font-semibold">

              PIN Code

            </label>

            <input
              type="text"
              name="pincode"
              value={profile.pincode}
              onChange={handleChange}
              className="w-full rounded-2xl border border-stone-300 p-3 outline-none focus:border-orange-500"
            />

          </div>

        </div>

      </section>

      {/* Food Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Food Preferences

        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" defaultChecked />

            Vegetarian

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            Vegan

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            Jain Food

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            High Protein

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            Diabetic Diet

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            Low Carb

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            Gluten Free

          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 p-4">

            <input type="checkbox" />

            No Onion / Garlic

          </label>

        </div>

      </section>

      {/* Subscription */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Subscription Information

        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl bg-orange-50 p-6">

            <p className="text-sm text-stone-500">

              Current Plan

            </p>

            <h3 className="mt-2 text-2xl font-black text-orange-700">

              Premium Monthly

            </h3>

          </div>

          <div className="rounded-2xl bg-green-50 p-6">

            <p className="text-sm text-stone-500">

              Status

            </p>

            <h3 className="mt-2 text-2xl font-black text-green-700">

              Active

            </h3>

          </div>

          <div className="rounded-2xl bg-blue-50 p-6">

            <p className="text-sm text-stone-500">

              Renewal Date

            </p>

            <h3 className="mt-2 text-2xl font-black text-blue-700">

              15 Aug 2026

            </h3>

          </div>

        </div>

      </section>
            {/* Security Settings */}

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
              placeholder="••••••••"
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

      {/* Notification Preferences */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <h2 className="text-2xl font-bold text-stone-900">

          Notification Preferences

        </h2>

        <div className="mt-8 grid gap-4">

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Order Updates

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Delivery Notifications

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Promotional Offers

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

          <label className="flex items-center justify-between rounded-2xl border border-stone-200 p-5">

            <span className="font-semibold">

              Subscription Reminders

            </span>

            <input
              type="checkbox"
              defaultChecked
            />

          </label>

        </div>

      </section>

      {/* Account Actions */}

      <section className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <h2 className="text-2xl font-bold text-stone-900">

              Save Changes

            </h2>

            <p className="mt-2 text-stone-500">

              Update your personal information,
              address, preferences and security settings.

            </p>

          </div>

          <div className="flex flex-wrap gap-4">

            <button className="flex items-center gap-2 rounded-2xl border border-red-300 px-6 py-3 font-semibold text-red-600 transition hover:bg-red-50">

              Delete Account

            </button>

            <button className="flex items-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white transition hover:bg-orange-700">

              <FiSave />

              Save Changes

            </button>

          </div>

        </div>

      </section>

    </div>
  );
}