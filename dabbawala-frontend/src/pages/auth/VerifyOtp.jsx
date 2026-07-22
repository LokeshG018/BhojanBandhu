import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiArrowLeft, FiShield } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { authService } from "../../services/authService";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!otp) {
      toast.error("Please enter the OTP.");
      return;
    }

    if (otp.length !== 6) {
      toast.error("OTP must be 6 digits.");
      return;
    }

    try {
      setLoading(true);

      await authService.verifyOtp({
        email,
        otp,
      });

      toast.success("OTP verified successfully.");

      navigate("/reset-password", {
        state: {
          email,
          otp,
        },
      });
    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Invalid OTP."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);

      await authService.forgotPassword({
        email,
      });

      toast.success("OTP sent successfully.");
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          "Unable to resend OTP."
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-orange-50 lg:grid-cols-[1fr_0.9fr]">

      {/* Left Section */}

      <section className="hidden items-center justify-center bg-stone-950 p-10 text-white lg:flex">
        <div className="max-w-xl">
          <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold">
            Smart Dabbawala
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
            Verify your identity.
          </h1>

          <p className="mt-5 text-lg leading-8 text-stone-300">
            Enter the One-Time Password sent to your registered email address.
          </p>
        </div>
      </section>

      {/* Right Section */}

      <section className="flex items-center justify-center px-4 py-12">

        <form
          onSubmit={handleVerify}
          className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl shadow-orange-950/10"
        >
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-2 font-bold text-orange-700 hover:underline"
          >
            <FiArrowLeft />
            Back
          </Link>

          <div className="mt-6 flex justify-center">
            <div className="rounded-full bg-orange-100 p-5">
              <FiShield
                size={34}
                className="text-orange-600"
              />
            </div>
          </div>

          <h2 className="mt-6 text-center text-3xl font-extrabold text-stone-950">
            Verify OTP
          </h2>

          <p className="mt-2 text-center text-stone-600">
            Enter the 6-digit OTP sent to
          </p>

          <p className="mt-1 text-center font-bold text-orange-700">
            {email || "your email"}
          </p>

          <label className="mt-8 grid gap-2">

            <span className="text-sm font-bold text-stone-700">
              OTP
            </span>

            <input
              type="text"
              maxLength={6}
              inputMode="numeric"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(
                  e.target.value.replace(/\D/g, "")
                )
              }
              className="rounded-xl border border-stone-300 px-4 py-4 text-center text-2xl tracking-[0.6em] outline-none focus:border-orange-500"
            />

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
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resending}
            className="mt-4 w-full rounded-full border border-orange-600 px-6 py-3 font-bold text-orange-700 transition hover:bg-orange-50"
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>

          <p className="mt-8 text-center text-sm text-stone-600">
            Didn't receive the code?
            <button
              type="button"
              onClick={handleResendOtp}
              className="ml-2 font-bold text-orange-700 hover:underline"
            >
              Resend
            </button>
          </p>

        </form>

      </section>
    </main>
  );
}

export default VerifyOtp;