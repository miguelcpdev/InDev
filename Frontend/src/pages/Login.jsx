import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success("Sesión iniciada.");
      navigate("/");
    } catch (err) {
      const status = err?.response?.status;
      const fallback =
        status === 401 ? "Credenciales inválidas." : "No se pudo conectar.";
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
            <span className="auth-brand-line">Tus juegos favoritos</span>
            <span className="auth-brand-line auth-brand-gold">más cerca</span>
          </h2>
          <p className="auth-brand-sub">
            Accede a tu cuenta
            <br />
            Descubre nuevos mundos
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-back-home">
            ← Volver
          </Link>

          <p className="auth-eyebrow">Iniciar sesión</p>
          <h1 className="auth-title">Bienvenido de vuelta</h1>
          <p className="auth-subtitle">
            Inicia sesión para continuar con tu viaje.
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="email" className="auth-label">
                Correo electrónico
              </label>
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
              <label htmlFor="password" className="auth-label">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                className="auth-input"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Iniciando sesión…" : "Iniciar sesión"}
            </button>
          </form>

          <p className="auth-switch">
            ¿No tienes cuenta?{" "}
            <Link to="/register" className="text-link">
              Regístrate →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
