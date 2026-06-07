import { useContext } from "react";
import { ToastContext } from "../context/ToastContext";

const ICON = {
  success: "✓",
  error: "✕",
  info: "i",
};

// Renderiza la pila de toasts. Se monta una vez dentro del layout.
export default function Toast() {
  const ctx = useContext(ToastContext);
  if (!ctx || ctx.toasts.length === 0) return null;

  return (
    <div
      className="toast-stack"
      role="region"
      aria-live="polite"
      aria-label="Notificaciones"
    >
      {ctx.toasts.map((t) => (
        <div
          key={t.id}
          className={`toast toast--${t.type} ${t.closing ? "toast--closing" : ""}`}
          role={t.type === "error" ? "alert" : "status"}
        >
          <span className="toast-icon" aria-hidden="true">
            {ICON[t.type] ?? "i"}
          </span>
          <span className="toast-message">{t.message}</span>
          <button
            type="button"
            className="toast-close"
            aria-label="Cerrar"
            onClick={() => ctx.dismiss(t.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
