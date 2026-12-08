import { useContext } from "react";
import { FiMail, FiPhone, FiShield, FiUser } from "react-icons/fi";
import { AuthContext } from "../../context/contexts";

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-stone-900">My Profile</h1>
        <p className="mt-1 text-stone-500">Your authenticated BhojanBandhu account details.</p>
      </div>

      <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-4 border-b border-stone-100 pb-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-600 text-xl font-extrabold text-white">
            {(user?.firstName || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-stone-950">
              {user?.firstName} {user?.lastName}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-0.5 text-xs font-bold text-orange-700">
              <FiShield /> {user?.role}
            </span>
          </div>
        </div>

        <div className="grid gap-3 text-sm text-stone-700">
          <div className="flex items-center gap-3">
            <FiUser className="text-stone-400" />
            <span><strong>User ID:</strong> {user?.id}</span>
          </div>
          <div className="flex items-center gap-3">
            <FiMail className="text-stone-400" />
            <span><strong>Email:</strong> {user?.email}</span>
          </div>
          <div className="flex items-center gap-3">
            <FiPhone className="text-stone-400" />
            <span><strong>Phone:</strong> {user?.phone || "Not provided"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
