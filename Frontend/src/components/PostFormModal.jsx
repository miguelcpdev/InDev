import { useState } from "react";
import Modal from "./Modal";
import {
  createPost,
  updatePost,
  updatePostFiles,
} from "../api/publicationsService";
import { POST_TYPE_LIST } from "../data/constants";
import { useToast } from "../hooks/useToast";

// Modal para crear o editar una publicación de un proyecto.
// post = null → crear; post = objeto → editar.
export default function PostFormModal({
  open,
  onClose,
  onSaved,
  post,
  projectId,
  userId,
}) {
  const isEdit = Boolean(post);
  const toast = useToast();
  const [form, setForm] = useState(() => ({
    subject: post?.subject ?? "",
    description: post?.description ?? "",
    textContent: post?.textContent ?? "",
    postType: post?.postType ?? "NEWS",
  }));
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.textContent.trim()) {
      toast.error("El título y el contenido son obligatorios.");
      return;
    }
    setSaving(true);
    try {
      let result;
      if (isEdit) {
        result = await updatePost({
          id: post.id,
          user: userId,
          subject: form.subject,
          description: form.description,
          textContent: form.textContent,
          postType: form.postType,
        });
        if (files.length > 0) {
          result = await updatePostFiles(userId, post.id, files);
        }
        toast.success("Publicación actualizada.");
      } else {
        result = await createPost(
          projectId,
          {
            user: userId,
            subject: form.subject,
            description: form.description,
            textContent: form.textContent,
            postType: form.postType,
          },
          files,
        );
        toast.success("Publicación creada.");
      }
      onSaved?.(result);
      onClose?.();
    } catch {
      toast.error(
        isEdit
          ? "No se pudo actualizar la publicación."
          : "No se pudo crear la publicación.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEdit ? "Editar publicación" : "Nueva publicación"}
    >
      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="settings-field">
          <label className="auth-label">Título</label>
          <input
            className="auth-input"
            type="text"
            value={form.subject}
            onChange={update("subject")}
            placeholder="Título de la publicación"
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Tipo</label>
          <select
            className="auth-input"
            value={form.postType}
            onChange={update("postType")}
          >
            {POST_TYPE_LIST.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div className="settings-field">
          <label className="auth-label">Resumen</label>
          <input
            className="auth-input"
            type="text"
            value={form.description}
            onChange={update("description")}
            placeholder="Breve resumen (opcional)"
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Contenido</label>
          <textarea
            className="auth-input"
            rows={6}
            value={form.textContent}
            onChange={update("textContent")}
            placeholder="Escribe el contenido de la publicación…"
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Archivos adjuntos</label>
          <input
            className="auth-input"
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setFiles([...(e.target.files ?? [])])}
          />
        </div>
        <div className="settings-actions">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="auth-submit" disabled={saving}>
            {saving ? "Guardando…" : isEdit ? "Guardar cambios" : "Publicar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
