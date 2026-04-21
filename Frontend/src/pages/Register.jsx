import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/authService";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    try {
      await register({ username: form.username, email: form.email, password: form.password });
      navigate("/login");
    } catch (err) {
      setError(err?.response?.data?.message || "Error al registrarse. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* Panel izquierdo — imagen de fondo + branding */}
      <div className="auth-brand">
        <div className="auth-brand-bg">
          <img src="/homeBackground.webp" alt="" />
          <div className="auth-brand-overlay" />
        </div>
        <div className="auth-brand-content">
          <Link to="/" className="auth-logo">
            <img src="/logo.svg" alt="FireLink" className="auth-logo-img" />
            <span className="auth-logo-text">
              Fire<span className="auth-logo-accent">Link</span>
            </span>
          </Link>
          <h2 className="auth-brand-title">
            <span className="auth-brand-line">Enciende</span>
            <span className="auth-brand-line auth-brand-gold">tu hoguera.</span>
          </h2>
          <p className="auth-brand-sub">
            Únete a la comunidad. Comparte tus reseñas.<br />
            Descubre nuevos mundos.
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <p className="auth-eyebrow">Crear cuenta</p>
          <h1 className="auth-title">Bienvenido</h1>
          <p className="auth-subtitle">
            Completa los campos para unirte a FireLink.
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="username" className="auth-label">Nombre de usuario</label>
              <input
                id="username"
                name="username"
                type="text"
                className="auth-input"
                placeholder="tu_nombre"
                value={form.username}
                onChange={handleChange}
                required
                autoComplete="username"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="email" className="auth-label">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                className="auth-input"
                placeholder="correo@ejemplo.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="password" className="auth-label">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="confirmPassword" className="auth-label">Confirmar contraseña</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Creando cuenta…" : "Crear cuenta →"}
            </button>
          </form>

          <p className="auth-switch">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-link">Inicia sesión →</Link>
          </p>
        </div>
      </div>

    </div>
  );
}
