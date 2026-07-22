import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiMail } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { authService } from "../../services/authService";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      await authService.forgotPassword({
        email,
      });

      setEmailSent(true);

      toast.success(
        "Password reset instructions have been sent to your email."
      );
    } catch (err) {
      console.error(err);

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to process your request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-orange-50 lg:grid-cols-[1fr_0.9fr]">
      {/* Left Side */}
      <section className="hidden items-center justify-center bg-stone-950 p-10 text-white lg:flex">
        <div className="max-w-xl">
          <span className="rounded-full bg-orange-500 px-4 py-2 text-sm font-bold">
            Smart Dabbawala
          </span>

          <h1 className="mt-8 text-5xl font-extrabold tracking-tight">
            Reset your password securely.
          </h1>

          <p className="mt-5 text-lg leading-8 text-stone-300">
            Enter your registered email address and we'll send you instructions
            to reset your password securely.
          </p>
        </div>
      </section>

      {/* Right Side */}
      <section className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl shadow-orange-950/10">

          <Link
            to="/login"
            className="inline-flex items-center gap-2 font-bold text-orange-700 hover:underline"
          >
            <FiArrowLeft />
            Back to Login
          </Link>

          <h2 className="mt-8 text-3xl font-extrabold text-stone-950">
            Forgot Password
          </h2>

          <p className="mt-2 text-stone-600">
            Enter your registered email address to receive a password reset link.
          </p>

          {emailSent ? (
            <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6">
              <h3 className="text-lg font-bold text-green-700">
                Email Sent Successfully
              </h3>

              <p className="mt-3 text-sm leading-6 text-green-700">
                We've sent password reset instructions to:
              </p>

              <p className="mt-2 font-bold text-green-800">
                {email}
              </p>

              <p className="mt-5 text-sm text-stone-600">
                Please check your inbox (and spam folder if necessary).
              </p>

              <Link
                to="/login"
                className="mt-6 inline-block rounded-full bg-orange-600 px-6 py-3 font-bold text-white transition hover:bg-orange-700"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8">

              <label className="grid gap-2 text-sm font-bold text-stone-700">
                Email Address

                <span className="flex items-center gap-3 rounded-xl border border-stone-300 px-4 py-3 focus-within:border-orange-500">
                  <FiMail className="text-stone-400" />

                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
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
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          )}

          <p className="mt-8 text-center text-sm text-stone-600">
            Remember your password?{" "}
            <Link
              to="/login"
              className="font-bold text-orange-700 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default ForgotPassword;