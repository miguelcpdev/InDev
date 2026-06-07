import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "USER",
  });
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Las contraseñas no coinciden.");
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
      toast.success(request.name + " registrado con éxito.");
      navigate("/");
    } catch (err) {
      const status = err?.response?.status;
      const fallback =
        status === 409
          ? "Ya existe una cuenta con ese correo."
          : status === 400
            ? "Revisa los campos: el nombre admite 25 caracteres y la contraseña entre 6 y 25."
            : "Error al registrarse. Inténtalo de nuevo.";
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
            <span className="auth-brand-line">Únete a InDev</span>
            <span className="auth-brand-line auth-brand-gold">tGo Indie</span>
          </h2>
          <p className="auth-brand-sub">
            Únete a la comunidad. Comparte proyectos.
            <br />
            Descubre nuevos mundos.
          </p>
        </div>
      </div>

      {/* Panel derecho — formulario */}
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <Link to="/" className="auth-back-home">
            ← Volver
          </Link>

          <p className="auth-eyebrow">Crear cuenta</p>
          <h1 className="auth-title">Bienvenido</h1>
          <p className="auth-subtitle">
            Completa los campos para unirte a InDev.
          </p>

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="name" className="auth-label">
                Nombre visible
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="auth-input"
                placeholder="Tu nombre de creador"
                value={form.name}
                onChange={handleChange}
                required
                maxLength={25}
                autoComplete="name"
              />
            </div>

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
                maxLength={35}
                autoComplete="email"
              />
            </div>

            <div className="auth-field">
              <label htmlFor="userType" className="auth-label">
                ¿Cómo te describes?
              </label>
              <select
                id="userType"
                name="userType"
                className="auth-input"
                value={form.userType}
                onChange={handleChange}
              >
                <option value="USER">Jugador / seguidor</option>
                <option value="DEVELOPER">Desarrollador/a indie</option>
                <option value="ARTIST">Artista / músico / tester</option>
              </select>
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
                placeholder="6-25 caracteres"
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
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                className="auth-input"
                placeholder="Repite tu contraseña"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
                maxLength={25}
                autoComplete="new-password"
              />
            </div>

            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? "Creando cuenta…" : "Crear cuenta"}
            </button>
          </form>

          <p className="auth-switch">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-link">
              Inicia sesión →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
