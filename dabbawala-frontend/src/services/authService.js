import api from "./api";

export const authService = {
  login: (payload) =>
    api.post("/auth/login", payload),

  register: (payload) =>
    api.post("/auth/register", payload),

  refreshToken: (refreshToken) =>
    api.post("/auth/refresh", null, {
      params: {
        refreshToken,
      },
    }),

  logout: (refreshToken) =>
    api.post("/auth/logout", null, {
      params: {
        refreshToken,
      },
    }),

  forgotPassword: (payload) =>
    api.post("/auth/forgot-password", payload),

  resetPassword: (payload) =>
    api.post("/auth/reset-password", payload),

  verifyOtp: (payload) =>
    api.post("/auth/verify-otp", payload),

  verifyEmail: (payload) =>
    api.post("/auth/verify-email", payload),

  resendOtp: (payload) =>
    api.post("/auth/resend-otp", payload),

  twoFactor: (payload) =>
    api.post("/auth/2fa", payload),
};