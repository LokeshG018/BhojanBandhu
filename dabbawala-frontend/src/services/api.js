import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8081/api/v1",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("smart_dabbawala_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      status: error.response?.status || 0,
      message: error.response?.data?.message || error.message || "Something went wrong",
      data: error.response?.data || null,
    };
    return Promise.reject(normalized);
  }
);

export default api;
