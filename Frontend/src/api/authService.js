import axiosConfig from "./axiosConfig";

export const login = async (credentials) => {
  const { data } = await axiosConfig.post("/api/auth/login", credentials);
  // Backend devuelve: { id, email, name, message, success }
  // Transformamos a formato que espera AuthContext: { user, token }
  return {
    user: {
      id: data.id,
      email: data.email,
      name: data.name,
    },
    token: data.email, // Usar email como token hasta implementar JWT
  };
};

export const register = async (payload) => {
  const { data } = await axiosConfig.post("/api/auth/register", payload);
  return {
    user: {
      id: data.id,
      email: data.email,
      name: data.name,
    },
    token: data.email, // Usar email como token hasta implementar JWT
  };
};

export const getProfile = async () => {
  const { data } = await axiosConfig.get("/users/me");
  return data;
};
