import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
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
  const { t } = useTranslation();

  const isEdit = Boolean(post);
  const toast = useToast();

  const getInitialForm = () => ({
    subject: post?.subject ?? "",
    description: post?.description ?? "",
    textContent: post?.textContent ?? "",
    postType: post?.postType ?? "NEWS",
  });

  const [form, setForm] = useState(getInitialForm);
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(getInitialForm());

    // Limpiamos los archivos seleccionados del input por seguridad
    setFiles([]);
  }, [post]);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (!form.subject.trim() || !form.textContent.trim()) {
      toast.error(t("postFormModal.toast.requiredFields"));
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

        toast.success(t("postFormModal.toast.updated"));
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

        toast.success(t("postFormModal.toast.created"));
      }

      onSaved?.(result);
      onClose?.();
    } catch {
      toast.error(
        isEdit
          ? t("postFormModal.toast.updateError")
          : t("postFormModal.toast.createError"),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setForm(getInitialForm());
    setFiles([]);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={
        isEdit ? t("postFormModal.title.edit") : t("postFormModal.title.create")
      }
    >
      <form
        className="settings-form"
        onSubmit={handleSubmit}
        aria-disabled={saving}
      >
        <div className="settings-field">
          <label className="auth-label">
            {t("postFormModal.fields.subject.label")}
          </label>

          <input
            className="auth-input"
            type="text"
            value={form.subject}
            onChange={update("subject")}
            placeholder={t("postFormModal.fields.subject.placeholder")}
            disabled={saving}
            required
          />
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("postFormModal.fields.type.label")}
          </label>

          <select
            className="auth-input"
            value={form.postType}
            onChange={update("postType")}
            disabled={saving}
          >
            {POST_TYPE_LIST.map((postType) => (
              <option key={postType.id} value={postType.id}>
                {postType.label}
              </option>
            ))}
          </select>
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("postFormModal.fields.description.label")}
          </label>

          <input
            className="auth-input"
            type="text"
            value={form.description}
            onChange={update("description")}
            disabled={saving}
            placeholder={t("postFormModal.fields.description.placeholder")}
          />
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("postFormModal.fields.content.label")}
          </label>

          <textarea
            className="auth-input"
            rows={6}
            value={form.textContent}
            onChange={update("textContent")}
            placeholder={t("postFormModal.fields.content.placeholder")}
            disabled={saving}
            required
          />
        </div>

        <div className="settings-field">
          <label className="auth-label">
            {t("postFormModal.fields.files.label")}
          </label>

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
              files.map((file) => <p key={file.name}>{file.name} </p>)
            ) : (
              <p className="modal-text">
                {t("postFormModal.fields.files.dropTextBefore")}{" "}
                <span
                  style={{ textDecoration: "underline", cursor: "pointer" }}
                >
                  {t("postFormModal.fields.files.click")}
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
            onClick={handleCancel}
          >
            {t("postFormModal.actions.cancel")}
          </button>

          <button type="submit" className="modal-btn" disabled={saving}>
            {saving
              ? t("postFormModal.actions.saving")
              : isEdit
                ? t("postFormModal.actions.saveChanges")
                : t("postFormModal.actions.publish")}
          </button>
        </div>
      </form>
    </Modal>
  );
}
