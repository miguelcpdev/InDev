import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const NAV_LINKS = [
  { to: "/", label: "INICIO", end: true },
  { to: "/projects", label: "PROYECTOS" },
  { to: "/ranking", label: "RANKING" },
  { to: "/posts", label: "PUBLICACIONES" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");

    const handler = (e) => {
      if (e.matches) {
        setIsMenuOpen(false);
      }
    };

    media.addEventListener("change", handler);

    return () => media.removeEventListener("change", handler);
  }, []);

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate("/");
  };

  const getLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link--active" : ""}`;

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
          <button className={`theme-toggle ${theme}`} onClick={toggleTheme}>
            <span
              className={`theme-icon ${theme === "light" ? "moon" : "sun"}`}
            />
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
            className={`nav-toggle ${isMenuOpen ? "active" : ""}`}
            type="button"
            aria-label="Menú"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((p) => !p)}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      {isMenuOpen && window.innerWidth < 768 && (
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
                className="nav-cta nav-cta--drawer nav-cta-logout"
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
