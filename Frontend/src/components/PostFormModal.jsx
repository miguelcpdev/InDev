import { useState, useEffect } from "react";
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
  useEffect(() => {
    setForm({
      subject: post?.subject ?? "",
      description: post?.description ?? "",
      textContent: post?.textContent ?? "",
      postType: post?.postType ?? "NEWS",
    });
    // Limpiamos los archivos seleccionados del input por seguridad
    setFiles([]);
  }, [post]);
  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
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
      <form
        className="settings-form"
        onSubmit={handleSubmit}
        aria-disabled={saving}
      >
        <div className="settings-field">
          <label className="auth-label">Título</label>
          <input
            className="auth-input"
            type="text"
            value={form.subject}
            onChange={update("subject")}
            placeholder="Título de la publicación"
            disabled={saving}
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Tipo</label>
          <select
            className="auth-input"
            value={form.postType}
            onChange={update("postType")}
            disabled={saving}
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
            disabled={saving}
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
            disabled={saving}
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Archivos adjuntos</label>
          <div
            className="drop-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files?.[0];
              if (file) setFiles([file]);
            }}
          >
            {files.length > 0 ? (
              files.map((file) => <p>{file.name + " "} </p>)
            ) : (
              <p className="modal-text">
                Arrastra una imagen o haz{" "}
                <span
                  style={{ textDecoration: "underline", cursor: "pointer" }}
                >
                  click
                </span>
              </p>
            )}
            <input
              className="auth-input"
              type="file"
              accept="image/*"
              multiple
              disabled={saving}
              onChange={(e) => setFiles([...(e.target.files ?? [])])}
            />
          </div>
        </div>
        <div className="settings-actions">
          <button
            type="button"
            className="modal-btn-cancel"
            onClick={() => {
              setForm({
                subject: post?.subject ?? "",
                description: post?.description ?? "",
                textContent: post?.textContent ?? "",
                postType: post?.postType ?? "NEWS",
              });
              setFiles([]);
              onClose();
            }}
          >
            Cancelar
          </button>
          <button type="submit" className="modal-btn" disabled={saving}>
            {saving ? "Guardando…" : isEdit ? "Guardar cambios" : "Publicar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
