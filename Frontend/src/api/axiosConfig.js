import axios from "axios";
import { storage } from "../utils/storage";

const axiosConfig = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "http://44.194.204.49:8080",
  headers: {
    "Content-Type": "application/json",
  },
  // Necesario para enviar/recibir la cookie HttpOnly del refresh token
  withCredentials: true,
});

axiosConfig.interceptors.request.use((config) => {
  const token = storage.get("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Refresca el accessToken de forma transparente cuando el back responde 401.
let refreshPromise = null;

axiosConfig.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error?.response?.status;
    const url = original?.url || "";
    const isAuthCall = url.includes("/auth/");

    if (status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${axiosConfig.defaults.baseURL}/auth/refresh`,
              {},
              { withCredentials: true },
            )
            .finally(() => {
              refreshPromise = null;
            });
        }
        const { data } = await refreshPromise;
        if (data?.accessToken) {
          storage.set("token", data.accessToken);
          original.headers = original.headers || {};
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return axiosConfig(original);
        }
      } catch {
        storage.remove("token");
        storage.remove("user");
      }
    }

    return Promise.reject(error);
  },
);

export default axiosConfig;
