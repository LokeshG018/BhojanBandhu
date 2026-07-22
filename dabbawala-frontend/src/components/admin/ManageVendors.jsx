import { useMemo, useState } from "react";
import {
  FiUsers,
  FiUserPlus,
  FiSearch,
  FiFilter,
  FiDownload,
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiDollarSign,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
} from "react-icons/fi";

const vendors = [
  {
    id: 1,
    name: "Sharma Kitchen",
    owner: "Rajesh Sharma",
    email: "sharma@gmail.com",
    city: "Nagpur",
    earnings: "₹54,200",
    status: "Active",
    verification: "Verified",
  },
  {
    id: 2,
    name: "Annapurna Foods",
    owner: "Priya Joshi",
    email: "annapurna@gmail.com",
    city: "Pune",
    earnings: "₹31,850",
    status: "Pending",
    verification: "Pending",
  },
  {
    id: 3,
    name: "Home Kitchen",
    owner: "Ramesh Patel",
    email: "homekitchen@gmail.com",
    city: "Mumbai",
    earnings: "₹76,900",
    status: "Active",
    verification: "Verified",
  },
  {
    id: 4,
    name: "Nagpur Tiffins",
    owner: "Sneha Verma",
    email: "nagpur@gmail.com",
    city: "Nagpur",
    earnings: "₹18,700",
    status: "Blocked",
    verification: "Rejected",
  },
];

export default function ManageVendors() {
  const [search, setSearch] = useState("");
  const [verification, setVerification] = useState("All");

  const filteredVendors = useMemo(() => {
    return vendors.filter((vendor) => {
      const matchesSearch =
        vendor.name.toLowerCase().includes(search.toLowerCase()) ||
        vendor.owner.toLowerCase().includes(search.toLowerCase()) ||
        vendor.email.toLowerCase().includes(search.toLowerCase());

      const matchesVerification =
        verification === "All"
          ? true
          : vendor.verification === verification;

      return matchesSearch && matchesVerification;
    });
  }, [search, verification]);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
            Admin Portal
          </p>

          <h1 className="mt-2 text-4xl font-black text-stone-900">
            Manage Vendors
          </h1>

          <p className="mt-2 text-stone-500">
            Verify, approve and manage all marketplace vendors.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 font-semibold hover:border-orange-400">
            <FiDownload />
            Export
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700">
            <FiUserPlus />
            Add Vendor
          </button>

        </div>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Vendors"
          value="684"
          icon={<FiUsers />}
          color="orange"
        />

        <StatCard
          title="Verified"
          value="602"
          icon={<FiCheckCircle />}
          color="green"
        />

        <StatCard
          title="Pending Approval"
          value="58"
          icon={<FiClock />}
          color="blue"
        />

        <StatCard
          title="Blocked"
          value="24"
          icon={<FiXCircle />}
          color="red"
        />

      </div>

      {/* Search */}

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full lg:max-w-md">

            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />

            <input
              placeholder="Search vendors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-stone-300 py-3 pl-12 pr-4 outline-none focus:border-orange-500"
            />

          </div>

          <div className="flex gap-3">

            <button className="flex items-center gap-2 rounded-xl border border-stone-300 px-5 py-3 hover:border-orange-500">
              <FiFilter />
              Filters
            </button>

            <select
              value={verification}
              onChange={(e) => setVerification(e.target.value)}
              className="rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
            >
              <option>All</option>
              <option>Verified</option>
              <option>Pending</option>
              <option>Rejected</option>
            </select>

          </div>

        </div>

      </div>

      {/* Vendors Table */}

      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-stone-50">

            <tr className="text-left text-sm uppercase tracking-wide text-stone-500">

              <th className="px-6 py-5">Vendor</th>

              <th>Owner</th>

              <th>City</th>

              <th>Earnings</th>

              <th>Verification</th>

              <th>Status</th>

              <th className="text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredVendors.map((vendor) => (

              <tr
                key={vendor.id}
                className="border-t border-stone-200 hover:bg-orange-50/40"
              >

                <td className="px-6 py-5">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">

                      {vendor.name.charAt(0)}

                    </div>

                    <div>

                      <p className="font-bold text-stone-900">
                        {vendor.name}
                      </p>

                      <p className="text-sm text-stone-500">
                        {vendor.email}
                      </p>

                    </div>

                  </div>

                </td>

                <td>{vendor.owner}</td>

                <td>{vendor.city}</td>

                <td>{vendor.earnings}</td>

                <td></td>
                                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      vendor.verification === "Verified"
                        ? "bg-green-100 text-green-700"
                        : vendor.verification === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {vendor.verification}
                  </span>
                </td>

                <td>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      vendor.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : vendor.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {vendor.status}
                  </span>

                </td>

                <td className="text-center">

                  <div className="flex items-center justify-center gap-2">

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-blue-100 hover:text-blue-700"
                      title="View Vendor"
                    >
                      <FiEye />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-orange-100 hover:text-orange-700"
                      title="Edit Vendor"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-red-100 hover:text-red-700"
                      title="Delete Vendor"
                    >
                      <FiTrash2 />
                    </button>

                    <button
                      className="rounded-lg p-2 text-stone-600 transition hover:bg-stone-100"
                      title="More Options"
                    >
                      <FiMoreVertical />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {filteredVendors.length === 0 && (

              <tr>

                <td
                  colSpan={7}
                  className="py-20 text-center"
                >

                  <FiUsers className="mx-auto mb-4 text-5xl text-stone-300" />

                  <h3 className="text-xl font-bold text-stone-700">
                    No Vendors Found
                  </h3>

                  <p className="mt-2 text-stone-500">
                    Try changing your search or verification filter.
                  </p>

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
            {/* Pagination */}

      <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white px-6 py-5 shadow-sm md:flex-row md:items-center md:justify-between">

        <p className="text-sm text-stone-500">
          Showing{" "}
          <strong>{filteredVendors.length}</strong> of{" "}
          <strong>{vendors.length}</strong> vendors
        </p>

        <div className="flex items-center gap-2">

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            Previous
          </button>

          <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-bold text-white">
            1
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            2
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            3
          </button>

          <button className="rounded-lg border border-stone-300 px-4 py-2 text-sm transition hover:border-orange-500">
            Next
          </button>

        </div>

      </div>

    </div>

  );
}

/* -------------------------------------------------------------------------- */
/*                                 Stat Card                                  */
/* -------------------------------------------------------------------------- */

function StatCard({ title, value, icon, color }) {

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

      <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-600">

        <FiDollarSign />

        Updated just now

      </div>

    </div>

  );

}