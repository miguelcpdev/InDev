import {
  createContext,
  useCallback,
  useMemo,
  useState,
  useEffect,
} from "react";
import * as authService from "../api/authService";
import { storage } from "../utils/storage";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get("user"));
  const [token, setToken] = useState(() => storage.get("token"));
  const [ready, setReady] = useState(false);

  const login = useCallback(async (credentials) => {
    const data = await authService.login(credentials);
    setUser(data.user);
    setToken(data.token);
    storage.set("user", data.user);
    storage.set("token", data.token);
    return data;
  }, []);

  const register = useCallback(async (payload, file) => {
    const data = await authService.register(payload, file);
    setUser(data.user);
    setToken(data.token);
    storage.set("user", data.user);
    storage.set("token", data.token);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch {
      // Si el back falla limpiamos local igualmente
    }
    setUser(null);
    setToken(null);
    storage.remove("user");
    storage.remove("token");
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token),
      login,
      register,
      logout,
    }),
    [user, token, login, register, logout],
  );

  useEffect(() => {
    const initAuth = async () => {
      try {
        const data = await authService.refresh();

        if (data?.token) {
          setUser(data.user);
          setToken(data.token);
          storage.set("user", data.user);
          storage.set("token", data.token);
        }
      } catch {
        setUser(null);
        setToken(null);
        storage.remove("user");
        storage.remove("token");
      } finally {
        setReady(true);
      }
    };

    initAuth();
  }, []);

  if (!ready) return null;
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
