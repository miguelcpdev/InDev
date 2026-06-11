import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(form);
      toast.success(t("login.toast.success"));
      navigate("/");
    } catch (err) {
      const status = err?.response?.status;

      const fallback =
        status === 401
          ? t("login.toast.invalidCredentials")
          : t("login.toast.connectionError");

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
              srcSet="/background3-small.webp"
            />
            <img src="/background3.webp" alt="" />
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
              {t("login.brand.titleLine1")}
            </span>
            <span className="auth-brand-line auth-brand-gold">
              {t("login.brand.titleLine2")}
            </span>
          </h2>

          <p className="auth-brand-sub">
            {t("login.brand.subtitleLine1")}
            <br />
            {t("login.brand.subtitleLine2")}
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-back-home">
            {t("login.back")}
          </Link>

          <p className="auth-eyebrow">{t("login.eyebrow")}</p>
          <h1 className="auth-title">{t("login.title")}</h1>
          <p className="auth-subtitle">{t("login.subtitle")}</p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="email" className="auth-label">
                {t("login.fields.email.label")}
              </label>

              <input
                id="email"
                name="email"
                type="email"
                className="auth-input"
                placeholder={t("login.fields.email.placeholder")}
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password" className="auth-label">
                {t("login.fields.password.label")}
              </label>

              <input
                id="password"
                name="password"
                type="password"
                className="auth-input"
                placeholder={t("login.fields.password.placeholder")}
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? t("login.actions.loading") : t("login.actions.submit")}
            </button>
          </form>

          <p className="auth-switch">
            {t("login.switch.text")}{" "}
            <Link to="/register" className="text-link">
              {t("login.switch.link")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
