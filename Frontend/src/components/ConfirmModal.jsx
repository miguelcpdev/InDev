import { useState } from "react";
import Modal from "./Modal";

// Modal de confirmación genérico (p. ej. para borrados).
export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "¿Estás seguro?",
  message,
  confirmLabel = "Eliminar",
}) {
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    setBusy(true);
    try {
      await onConfirm?.();
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      {message && <p className="page-sub">{message}</p>}
      <div className="settings-actions">
        <button type="button" className="btn-ghost" onClick={onClose} disabled={busy}>
          Cancelar
        </button>
        <button
          type="button"
          className="btn-danger"
          onClick={handleConfirm}
          disabled={busy}
        >
          {busy ? "Eliminando…" : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
