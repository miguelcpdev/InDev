import axios from "axios";
import { storage } from "../utils/storage";

const axiosConfig = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "http://localhost:8080",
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

export default axiosConfig;
