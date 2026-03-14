import { createContext, useMemo, useState } from "react";
import * as authService from "../api/authService";
import { storage } from "../utils/storage";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get("user"));
  const [token, setToken] = useState(() => storage.get("token"));

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    setUser(data.user);
    setToken(data.token);
    storage.set("user", data.user);
    storage.set("token", data.token);
    return data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    storage.remove("user");
    storage.remove("token");
  };

  const value = useMemo(() => ({ user, token, isAuthenticated: Boolean(token), login, logout }), [user, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
