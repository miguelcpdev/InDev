import { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "./Modal";
import {
  createProject,
  editProject,
  updateProjectImage,
} from "../api/projectsService";
import { PROJECT_STATUS_LIST } from "../data/constants";
import { useToast } from "../hooks/useToast";

// Modal para crear o editar un proyecto.
// project = null  modo crear; project = objeto modo editar.
export default function ProjectFormModal({
  open,
  onClose,
  onSaved,
  project,
  userId,
}) {
  const { t } = useTranslation();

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
      toast.error(t("projectFormModal.toast.requiredFields"));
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

        toast.success(t("projectFormModal.toast.updated"));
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

        toast.success(t("projectFormModal.toast.created"));
      }

      onSaved?.(result);
      onClose?.();
    } catch {
      toast.error(
        isEdit
          ? t("projectFormModal.toast.updateError")
          : t("projectFormModal.toast.createError"),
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
            {isEdit
              ? t("projectFormModal.title.edit")
              : t("projectFormModal.title.create")}
          </div>

          <button
            type="button"
            className="request-modal-close"
            onClick={onClose}
            aria-label={t("projectFormModal.actions.cancel")}
          >
            ×
          </button>
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("projectFormModal.fields.name.label")}
          </label>

          <input
            className="auth-input"
            type="text"
            value={form.projectName}
            onChange={update("projectName")}
            placeholder={t("projectFormModal.fields.name.placeholder")}
            disabled={saving}
            required
          />
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("projectFormModal.fields.description.label")}
          </label>

          <textarea
            className="auth-input"
            rows={2}
            value={form.projectDescription}
            onChange={update("projectDescription")}
            placeholder={t("projectFormModal.fields.description.placeholder")}
            disabled={saving}
            required
          />
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("projectFormModal.fields.status.label")}
          </label>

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
          <label className="auth-label">
            {t("projectFormModal.fields.externalLinks.label")}
          </label>

          <input
            className="auth-input"
            type="text"
            value={form.externalUrl}
            onChange={update("externalUrl")}
            placeholder={t("projectFormModal.fields.externalLinks.placeholder")}
            disabled={saving}
          />

          <p className="settings-hint">
            {t("projectFormModal.fields.externalLinks.hint")}
          </p>
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("projectFormModal.fields.image.label")}
          </label>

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
                {t("projectFormModal.fields.image.dropTextBefore")}{" "}
                <span
                  style={{ textDecoration: "underline", cursor: "pointer" }}
                >
                  {t("projectFormModal.fields.image.click")}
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
            {t("projectFormModal.actions.cancel")}
          </button>

          <button type="submit" className="modal-btn" disabled={saving}>
            {saving
              ? t("projectFormModal.actions.saving")
              : isEdit
                ? t("projectFormModal.actions.saveChanges")
                : t("projectFormModal.actions.createProject")}
          </button>
        </div>
      </form>
    </Modal>
  );
}
