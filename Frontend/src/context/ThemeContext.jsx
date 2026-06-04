import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { storage } from "../utils/storage";

export const ThemeContext = createContext(null);

function getInitialTheme() {
  const saved = storage.get("theme");
  if (saved === "light" || saved === "dark") return saved;
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: light)").matches
  ) {
    return "light";
  }
  return "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Refleja el tema en <html data-theme> y lo persiste.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storage.set("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
