import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiLock,
} from "react-icons/fi";
import { toast } from "react-hot-toast";
import { authService } from "../../services/authService";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await authService.resetPassword({
        token,
        password,
      });

      toast.success("Password reset successfully.");

      navigate("/login");
    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-orange-50 lg:grid-cols-[1fr_0.9fr]">

      {/* Left Panel */}

      <section className="hidden items-center justify-center bg-stone-950 p-10 text-white lg:flex">
        <div className="max-w-xl">
          <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold">
            Smart Dabbawala
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
            Create a new password.
          </h1>

          <p className="mt-5 text-lg leading-8 text-stone-300">
            Your new password should be secure, unique, and different from
            previously used passwords.
          </p>
        </div>
      </section>

      {/* Right Panel */}

      <section className="flex items-center justify-center px-4 py-12">

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl shadow-orange-950/10"
        >
          <Link
            to="/login"
            className="inline-flex items-center gap-2 font-bold text-orange-700 hover:underline"
          >
            <FiArrowLeft />
            Back to Login
          </Link>

          <h2 className="mt-8 text-3xl font-extrabold text-stone-950">
            Reset Password
          </h2>

          <p className="mt-2 text-stone-600">
            Enter your new password below.
          </p>

          {/* Password */}

          <label className="mt-8 grid gap-2 text-sm font-bold text-stone-700">
            New Password

            <span className="flex items-center gap-3 rounded-xl border border-stone-300 px-4 py-3 focus-within:border-orange-500">

              <FiLock className="text-stone-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                className="w-full outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>

            </span>
          </label>

          {/* Confirm Password */}

          <label className="mt-5 grid gap-2 text-sm font-bold text-stone-700">
            Confirm Password

            <span className="flex items-center gap-3 rounded-xl border border-stone-300 px-4 py-3 focus-within:border-orange-500">

              <FiLock className="text-stone-400" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full outline-none"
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

            </span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className={`mt-8 w-full rounded-full px-6 py-3.5 font-bold text-white transition ${
              loading
                ? "cursor-not-allowed bg-orange-400"
                : "bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-600/20"
            }`}
          >
            {loading ? "Updating Password..." : "Reset Password"}
          </button>

          <p className="mt-6 text-center text-sm text-stone-600">
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-bold text-orange-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default ResetPassword;