import { lazy } from "react";
import { Route } from "react-router-dom";

/* ===========================
   Authentication Pages
=========================== */

const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Register"));
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("../pages/auth/ResetPassword"));
const VerifyOtp = lazy(() => import("../pages/auth/VerifyOtp"));

const AuthRoutes = (
  <>
    {/* Login */}
    <Route
      path="/login"
      element={<Login />}
    />

    {/* Register */}
    <Route
      path="/register"
      element={<Register />}
    />

    {/* Forgot Password */}
    <Route
      path="/forgot-password"
      element={<ForgotPassword />}
    />

    {/* Reset Password */}
    <Route
      path="/reset-password"
      element={<ResetPassword />}
    />

    {/* Verify OTP */}
    <Route
      path="/verify-otp"
      element={<VerifyOtp />}
    />
  </>
);

export default AuthRoutes;