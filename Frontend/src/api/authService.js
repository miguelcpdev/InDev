import axiosConfig from "./axiosConfig";

// POST /auth/login  →  { email, accessToken, isAdmin }
export const login = async (credentials) => {
  const { data } = await axiosConfig.post("/auth/login", {
    email: credentials.email,
    password: credentials.password,
  });
  return {
    user: {
      email: data.email,
      name: data.name,
      isAdmin: Boolean(data.isAdmin),
    },
    token: data.accessToken,
  };
};

// POST /auth/signup  →  { email, accessToken, isAdmin }
// El back exige: { name, email, password, userType? }
export const register = async (payload) => {
  const body = {
    name: payload.name ?? payload.username,
    email: payload.email,
    password: payload.password,
  };
  if (payload.userType) body.userType = payload.userType;

  const { data } = await axiosConfig.post("/auth/signup", body);
  return {
    user: {
      email: data.email,
      name: body.name,
      isAdmin: Boolean(data.isAdmin),
    },
    token: data.accessToken,
  };
};

// POST /auth/logout — revoca el refresh token (la cookie viaja sola)
export const logout = async () => {
  await axiosConfig.post("/auth/logout");
};

// POST /auth/refresh — emite un nuevo accessToken usando la cookie
export const refresh = async () => {
  const { data } = await axiosConfig.post("/auth/refresh");
  return {
    token: data.accessToken,
    email: data.email,
    isAdmin: Boolean(data.isAdmin),
  };
};

// GET /users/{email}  →  { email, name, roles, points, avatarUrl, userType }
export const getProfile = async (email) => {
  if (!email) throw new Error("getProfile necesita un email");
  const { data } = await axiosConfig.get(`/users/${encodeURIComponent(email)}`);
  return data;
};
