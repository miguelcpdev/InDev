import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "USER",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error(t("register.toast.passwordMismatch"));
      return;
    }

    setLoading(true);

    try {
      const request = {
        name: form.name,
        email: form.email,
        password: form.password,
        userType: form.userType,
      };

      await register(request);

      toast.success(
        t("register.toast.success", {
          name: request.name,
        }),
      );

      navigate("/");
    } catch (err) {
      const status = err?.response?.status;

      const fallback =
        status === 409
          ? t("register.toast.emailExists")
          : status === 400
            ? t("register.toast.invalidFields")
            : t("register.toast.genericError");

      toast.error(fallback);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* Panel izquierdo — imagen de fondo + branding */}
      <div className="auth-brand">
        <div className="auth-brand-bg">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/background4-small.webp"
            />
            <img src="/background4.webp" alt="" />
          </picture>
          <div className="auth-brand-overlay" />
        </div>

        <div className="auth-brand-content">
          <Link to="/" className="auth-logo">
            <img src="/logo.svg" alt="InDev" className="auth-logo-img" />
            <span className="auth-logo-text">InDev</span>
          </Link>

          <h2 className="auth-brand-title">
            <span className="auth-brand-line">
              {t("register.brand.titleLine1")}
            </span>
            <span className="auth-brand-line auth-brand-gold">
              {t("register.brand.titleLine2")}
            </span>
          </h2>

          <p className="auth-brand-sub">
            {t("register.brand.subtitleLine1")}
            <br />
            {t("register.brand.subtitleLine2")}
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-back-home">
            {t("register.back")}
          </Link>

          <p className="auth-eyebrow">{t("register.eyebrow")}</p>
          <h1 className="auth-title">{t("register.title")}</h1>
          <p className="auth-subtitle">{t("register.subtitle")}</p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="name" className="auth-label">
                {t("register.fields.name.label")}
              </label>

              <input
                id="name"
                name="name"
                type="text"
                className="auth-input"
                placeholder={t("register.fields.name.placeholder")}
                value={form.name}
                onChange={handleChange}
                required
                maxLength={25}
                autoComplete="name"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="email" className="auth-label">
                {t("register.fields.email.label")}
              </label>

              <input
                id="email"
                name="email"
                type="email"
                className="auth-input"
                placeholder={t("register.fields.email.placeholder")}
                value={form.email}
                onChange={handleChange}
                required
                maxLength={35}
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="userType" className="auth-label">
                {t("register.fields.userType.label")}
              </label>

              <select
                id="userType"
                name="userType"
                className="auth-input"
                value={form.userType}
                onChange={handleChange}
              >
                <option value="USER">
                  {t("register.fields.userType.options.USER")}
                </option>
                <option value="DEVELOPER">
                  {t("register.fields.userType.options.DEVELOPER")}
                </option>
                <option value="ARTIST">
                  {t("register.fields.userType.options.ARTIST")}
                </option>
              </select>
            </div>

            <div className="auth-field">
              <label htmlFor="password" className="auth-label">
                {t("register.fields.password.label")}
              </label>

              <input
                id="password"
                name="password"
                type="password"
                className="auth-input"
                placeholder={t("register.fields.password.placeholder")}
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                maxLength={25}
                autoComplete="new-password"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="confirmPassword" className="auth-label">
                {t("register.fields.confirmPassword.label")}
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className="auth-input"
                placeholder={t("register.fields.confirmPassword.placeholder")}
                value={form.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
                maxLength={25}
                autoComplete="new-password"
              />
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading
                ? t("register.actions.loading")
                : t("register.actions.submit")}
            </button>
          </form>

          <p className="auth-switch">
            {t("register.switch.text")}{" "}
            <Link to="/login" className="text-link">
              {t("register.switch.link")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
