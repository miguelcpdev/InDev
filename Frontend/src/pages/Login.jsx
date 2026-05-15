import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: import.meta.env.VITE_TEST_USER_EMAIL || "",
    password: import.meta.env.VITE_TEST_USER_PASSWORD || "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      const status = err?.response?.status;
      const fallback =
        status === 401
          ? "Credenciales inválidas."
          : "No se pudo conectar. Verifica que el backend esté arriba en :8080.";
      setError(err?.response?.data?.message || fallback);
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
            Accede a tu cuenta. Comparte tus reseñas.
            <br />
            Descubre nuevos mundos.
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <p className="auth-eyebrow">Iniciar sesión</p>
          <h1 className="auth-title">Bienvenido de vuelta</h1>
          <p className="auth-subtitle">Inicia sesión para continuar con tu viaje.</p>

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

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Iniciando sesión…" : "Iniciar sesión →"}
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
