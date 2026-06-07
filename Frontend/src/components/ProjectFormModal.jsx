import { useState } from "react";
import Modal from "./Modal";
import {
  createProject,
  editProject,
  updateProjectImage,
} from "../api/projectsService";
import { PROJECT_STATUS_LIST } from "../data/constants";
import { useToast } from "../hooks/useToast";

// Modal para crear o editar un proyecto.
// project = null  → modo crear; project = objeto → modo editar.
export default function ProjectFormModal({
  open,
  onClose,
  onSaved,
  project,
  userId,
}) {
  const isEdit = Boolean(project);
  const toast = useToast();
  const [form, setForm] = useState(() => ({
    projectName: project?.projectName ?? "",
    projectDescription: project?.projectDescription ?? "",
    projectStatus: project?.projectStatus ?? "NEW",
    externalUrl: (project?.externalUrl ?? []).join(", "),
  }));
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    if (!form.projectName.trim() || !form.projectDescription.trim()) {
      toast.error("El nombre y la descripción son obligatorios.");
      return;
    }
    setSaving(true);
    try {
      const externalUrl = form.externalUrl
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      let result;
      if (isEdit) {
        result = await editProject({
          id: project.id,
          owner: userId,
          projectName: form.projectName,
          projectDescription: form.projectDescription,
          projectStatus: form.projectStatus,
          externalUrl,
        });
        if (file) {
          result = await updateProjectImage(userId, project.id, file);
        }
        toast.success("Proyecto actualizado.");
      } else {
        result = await createProject(
          {
            owner: userId,
            projectName: form.projectName,
            projectDescription: form.projectDescription,
            projectStatus: form.projectStatus,
            members: [],
            externalUrl,
          },
          file,
        );
        toast.success("Proyecto creado.");
      }
      onSaved?.(result);
      onClose?.();
    } catch {
      toast.error(
        isEdit
          ? "No se pudo actualizar el proyecto."
          : "No se pudo crear el proyecto.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <form
        className="settings-form"
        onSubmit={handleSubmit}
        aria-disabled={saving}
      >
        <div className="modal-header">
          <div className="modal-title">
            {isEdit ? "Editar proyecto" : "Crear proyecto"}
          </div>
          <button
            type="button"
            className="request-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="settings-field">
          <label className="auth-label">Nombre</label>
          <input
            className="auth-input"
            type="text"
            value={form.projectName}
            onChange={update("projectName")}
            placeholder="Nombre del proyecto"
            disabled={saving}
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Descripción</label>
          <textarea
            className="auth-input"
            rows={2}
            value={form.projectDescription}
            onChange={update("projectDescription")}
            placeholder="¿De qué trata tu proyecto?"
            required
          />
        </div>
        <div className="settings-field">
          <label className="auth-label">Estado</label>
          <select
            className="auth-input"
            value={form.projectStatus}
            onChange={update("projectStatus")}
            disabled={saving}
          >
            {PROJECT_STATUS_LIST.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className="settings-field">
          <label className="auth-label">Enlaces externos</label>
          <input
            className="auth-input"
            type="text"
            value={form.externalUrl}
            onChange={update("externalUrl")}
            placeholder="https://… , https://…"
            disabled={saving}
          />
          <p className="settings-hint">Separa varios enlaces con comas.</p>
        </div>
        <div className="settings-field">
          <label className="auth-label">Imagen del proyecto</label>
          <div
            className="drop-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const dropped = e.dataTransfer.files?.[0];
              if (dropped) setFile(dropped);
            }}
          >
            {file ? (
              <p>{file.name}</p>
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
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              disabled={saving}
            />
          </div>
        </div>
        <div className="settings-actions">
          <button type="button" className="modal-btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="modal-btn" disabled={saving}>
            {saving
              ? "Guardando…"
              : isEdit
                ? "Guardar cambios"
                : "Crear proyecto"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
