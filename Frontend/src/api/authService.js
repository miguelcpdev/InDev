import axiosConfig from "./axiosConfig";

export const login = async (credentials) => {
  const { data } = await axiosConfig.post("/api/auth/login", credentials);
  return data;
};

export const register = async (payload) => {
  const { data } = await axiosConfig.post("/api/auth/register", payload);
  return data;
};

export const getProfile = async () => {
  const { data } = await axiosConfig.get("/users/me");
  return data;
};
