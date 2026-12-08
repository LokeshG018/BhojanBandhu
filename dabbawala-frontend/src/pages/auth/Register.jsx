import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { authService } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [role, setRole] = useState("ROLE_CUSTOMER");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      toast.error("Phone number must be a valid 10-digit Indian mobile number");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await authService.register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        password,
        role,
      });

      toast.success("Registration successful! Please sign in.");

      navigate("/login");
    } catch (err) {
      console.error(err);

      toast.error(
        err?.message ||
          err?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl rounded-3xl border border-stone-200 bg-white p-8 shadow-xl"
      >
        <Link
          to="/"
          className="font-bold text-orange-600 hover:underline"
        >
          ← Smart Dabbawala
        </Link>

        <h1 className="mt-6 text-3xl font-extrabold">
          Create Account
        </h1>

        <p className="mt-2 text-stone-600">
          Join Smart Dabbawala as a Customer or Vendor.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { label: "Customer", value: "ROLE_CUSTOMER" },
            { label: "Vendor", value: "ROLE_VENDOR" },
          ].map((item) => (
            <label
              key={item.value}
              className={`cursor-pointer rounded-2xl border p-4 font-bold transition ${
                role === item.value
                  ? "border-orange-500 bg-orange-50 text-orange-700"
                  : "border-stone-200"
              }`}
            >
              <input
                type="radio"
                className="mr-2"
                checked={role === item.value}
                onChange={() => setRole(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          <div>
            <label className="font-semibold">First Name</label>
            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiUser />
              <input
                className="w-full px-3 py-3 outline-none"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold">Last Name</label>
            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiUser />
              <input
                className="w-full px-3 py-3 outline-none"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="font-semibold">Phone</label>
            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiPhone />
              <input
                className="w-full px-3 py-3 outline-none"
                placeholder="9876543210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="font-semibold">Email</label>
            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiMail />
              <input
                type="email"
                className="w-full px-3 py-3 outline-none"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="font-semibold">Password</label>

            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiLock />

              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-3 py-3 outline-none"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="font-semibold">
              Confirm Password
            </label>

            <div className="mt-2 flex items-center rounded-xl border px-4">
              <FiLock />

              <input
                type={showConfirmPassword ? "text" : "password"}
                className="w-full px-3 py-3 outline-none"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? (
                  <FiEyeOff />
                ) : (
                  <FiEye />
                )}
              </button>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-8 w-full rounded-full bg-orange-600 py-3.5 font-bold text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="mt-6 text-center text-sm text-stone-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold text-orange-600 hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}

export default Register;