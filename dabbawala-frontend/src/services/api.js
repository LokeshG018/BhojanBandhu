import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

let refreshPromise = null;

function clearAuthStorage() {
  localStorage.removeItem("smart_dabbawala_token");
  localStorage.removeItem("smart_dabbawala_refresh_token");
  localStorage.removeItem("smart_dabbawala_user");
}

// Attach JWT automatically to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("smart_dabbawala_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Single-flight refresh + normalized backend error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url || "";

    const isAuthEndpoint =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/refresh");

    if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
      const refreshToken = localStorage.getItem("smart_dabbawala_refresh_token");
      if (refreshToken) {
        originalRequest._retry = true;
        try {
          if (!refreshPromise) {
            refreshPromise = axios
              .post(`${BASE_URL}/auth/refresh`, null, {
                params: { refreshToken },
              })
              .finally(() => {
                refreshPromise = null;
              });
          }

          const refreshRes = await refreshPromise;
          const { accessToken, refreshToken: newRefreshToken, user } = refreshRes.data;

          if (accessToken) {
            localStorage.setItem("smart_dabbawala_token", accessToken);
            if (newRefreshToken) {
              localStorage.setItem("smart_dabbawala_refresh_token", newRefreshToken);
            }
            if (user) {
              localStorage.setItem("smart_dabbawala_user", JSON.stringify(user));
            }
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return api(originalRequest);
          }
        } catch {
          clearAuthStorage();
          if (window.location.pathname !== "/login") {
            window.location.assign("/login");
          }
        }
      }
    }

    const normalizedError = {
      status: status || 0,
      message:
        error.response?.data?.message ||
        error.message ||
        "Something went wrong",
      data: error.response?.data || null,
    };

    return Promise.reject(normalizedError);
  }
);

export default api;
