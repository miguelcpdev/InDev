import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const NAV_LINKS = [
  { to: "/", label: "INICIO", end: true },
  { to: "/projects", label: "PROYECTOS" },
  { to: "/ranking", label: "RANKING" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate("/");
  };

  const getLinkClass = ({ isActive }) => `nav-link${isActive ? " nav-link--active" : ""}`;

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Navegación principal">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/logo.svg" alt="InDev logo" className="logo-img" />
          <span className="logo-text">InDev</span>
        </NavLink>

        <ul className="nav-links" role="list">
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={getLinkClass}
                onClick={closeMenu}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Activar modo oscuro" : "Activar modo claro"}
            title={theme === "light" ? "Modo oscuro" : "Modo claro"}
          >
            {theme === "light" ? "🌙" : "☀"}
          </button>
          {isAuthenticated ? (
            <div className="nav-user-name">
              <NavLink
                to="/profile"
                className={getLinkClass}
                onClick={closeMenu}
              >
                {user?.name}
              </NavLink>
              <button
                className="nav-logout"
                onClick={handleLogout}
                type="button"
              >
                Salir
              </button>
            </div>
          ) : (
            <>
              {!isMenuOpen && (
                <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                  INICIAR SESIÓN
                </NavLink>
              )}
              <NavLink to="/register" className="nav-cta" onClick={closeMenu}>
                Crear cuenta <span aria-hidden="true">↗</span>
              </NavLink>
            </>
          )}
          <button
            className="nav-toggle"
            type="button"
            aria-label="Menú"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((p) => !p)}
          >
            <span className={`bar${isMenuOpen ? " open" : ""}`} />
            <span className={`bar${isMenuOpen ? " open" : ""}`} />
            <span className={`bar${isMenuOpen ? " open" : ""}`} />
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="nav-drawer">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={getLinkClass}
              onClick={closeMenu}
            >
              {l.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              <NavLink
                to="/profile"
                className={getLinkClass}
                onClick={closeMenu}
              >
                {user?.name}
              </NavLink>
              <button
                className="nav-cta nav-cta--drawer"
                onClick={handleLogout}
                type="button"
              >
                Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getLinkClass} onClick={closeMenu}>
                INICIAR SESIÓN
              </NavLink>
              <NavLink
                to="/register"
                className="nav-cta nav-cta--drawer"
                onClick={closeMenu}
              >
                Crear cuenta ↗
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
}
