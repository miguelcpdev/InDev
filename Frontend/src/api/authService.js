import axiosConfig from "./axiosConfig";

// LoginResponse: { id, name, email, avatarUrl, accessToken, isAdmin }
function toAuthResult(data, fallbackName) {
  console.log(data.accessToken);
  
  return {
    user: {
      id: data.id,
      name: data.name ?? fallbackName,
      email: data.email,
      avatarUrl: data.avatarUrl ?? null,
      isAdmin: Boolean(data.isAdmin),
    },
    token: data.accessToken,
  };
}

// POST /auth/login
export const login = async (credentials) => {
  const { data } = await axiosConfig.post("/auth/login", {
    email: credentials.email,
    password: credentials.password,
  });
  return toAuthResult(data);
};

// POST /auth/signup (multipart/form-data: data + file opcional)
export const register = async (payload, file) => {
  const body = {
    name: payload.name ?? payload.username,
    email: payload.email,
    password: payload.password,
  };
  if (payload.userType) body.userType = payload.userType;

  const formData = new FormData();
  formData.append(
    "data",
    new Blob([JSON.stringify(body)], { type: "application/json" }),
  );
  if (file) formData.append("file", file);

  const { data } = await axiosConfig.post("/auth/signup", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return toAuthResult(data, body.name);
};

// POST /auth/logout — revoca el refresh token (la cookie viaja sola)
export const logout = async () => {
  await axiosConfig.post("/auth/logout");
};

// POST /auth/refresh — emite un nuevo accessToken usando la cookie
export const refresh = async () => {
  const { data } = await axiosConfig.post("/auth/refresh");
  return toAuthResult(data);
};
