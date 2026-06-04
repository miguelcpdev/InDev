import { useEffect, useState } from "react";
import Modal from "./Modal";
import { uploadAvatar } from "../api/usersService";
import { useToast } from "../hooks/useToast";

// Modal dedicado a cambiar el avatar, con su propio feedback.
export default function AvatarModal({ open, onClose, userId, currentAvatarUrl, onUploaded }) {
  const toast = useToast();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);

  // Limpia el estado cada vez que se abre/cierra.
  useEffect(() => {
    if (!open) {
      setFile(null);
      setPreview(null);
      setSaving(false);
    }
  }, [open]);

  // Genera (y revoca) la URL de previsualización del archivo elegido.
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleSave = async () => {
    if (!file) {
      toast.error("Selecciona una imagen primero.");
      return;
    }
    setSaving(true);
    try {
      await uploadAvatar(userId, file);
      toast.success("Avatar actualizado.");
      onUploaded?.();
      onClose?.();
    } catch {
      toast.error("No se pudo subir el avatar.");
    } finally {
      setSaving(false);
    }
  };

  const shown = preview || currentAvatarUrl;

  return (
    <Modal open={open} onClose={onClose} title="Cambiar avatar" size="sm">
      <div className="avatar-modal">
        <div className="avatar-modal-preview">
          {shown ? (
            <img src={shown} alt="Vista previa del avatar" />
          ) : (
            <span className="avatar-modal-placeholder">Sin imagen</span>
          )}
        </div>
        <input
          className="auth-input"
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <div className="settings-actions">
          <button type="button" className="btn-ghost" onClick={onClose} disabled={saving}>
            Cancelar
          </button>
          <button
            type="button"
            className="auth-submit"
            onClick={handleSave}
            disabled={saving || !file}
          >
            {saving ? "Subiendo…" : "Guardar avatar"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
