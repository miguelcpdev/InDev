import { createContext, useCallback, useMemo, useRef, useState } from "react";

export const ToastContext = createContext(null);

const DEFAULT_DURATION = 4000;
const EXIT_DURATION = 200;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);
  const timersRef = useRef(new Map());

  const dismiss = useCallback((id) => {
    const prevTimer = timersRef.current.get(id);
    if (prevTimer) {
      clearTimeout(prevTimer);
      timersRef.current.delete(id);
    }

    setToasts((prev) =>
      prev.map((t) =>
        t.id === id && !t.closing ? { ...t, closing: true } : t,
      ),
    );

    const removeTimer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
      timersRef.current.delete(id);
    }, EXIT_DURATION);

    timersRef.current.set(id, removeTimer);
  }, []);

  const push = useCallback(
    (type, message, duration = DEFAULT_DURATION) => {
      if (!message) return;
      const id = ++idRef.current;

      setToasts((prev) => [...prev, { id, type, message, closing: false }]);

      if (duration > 0) {
        const timer = setTimeout(() => dismiss(id), duration);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss],
  );

  const toast = useMemo(
    () => ({
      success: (msg, duration) => push("success", msg, duration),
      error: (msg, duration) => push("error", msg, duration),
      info: (msg, duration) => push("info", msg, duration),
      dismiss,
    }),
    [push, dismiss],
  );

  const value = useMemo(
    () => ({ toast, toasts, dismiss }),
    [toast, toasts, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
}
