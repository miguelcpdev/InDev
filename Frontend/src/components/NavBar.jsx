import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  const getNavLinkClass = ({ isActive }) =>
    `navbar-link${isActive ? " navbar-link--active" : ""}`;

  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Navegación principal">

        {/* Logo — izquierda */}
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2C14 2 8 8.5 8 14.5C8 17.8 9.8 20.5 12 22C11.5 20.5 11.8 18.8 13 17.5C13.5 20 15 21.8 14 25C17.5 23.5 20 19.5 20 15.5C20 12.5 18.5 10 17 8.5C17.2 10 16.5 11.5 15.5 12.5C15.5 8.5 14 2 14 2Z" fill="#f1bf50"/>
              <path d="M14 2C14 2 8 8.5 8 14.5C8 17.8 9.8 20.5 12 22C11.5 20.5 11.8 18.8 13 17.5C13.5 20 15 21.8 14 25C17.5 23.5 20 19.5 20 15.5C20 12.5 18.5 10 17 8.5C17.2 10 16.5 11.5 15.5 12.5C15.5 8.5 14 2 14 2Z" fill="url(#fireGrad)" opacity="0.8"/>
              <defs>
                <linearGradient id="fireGrad" x1="14" y1="2" x2="14" y2="25" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f1bf50"/>
                  <stop offset="60%" stopColor="#d34a24"/>
                  <stop offset="100%" stopColor="#ab1a06"/>
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="navbar-brand-text">
            Fire<span className="navbar-brand-accent">Link</span>
          </span>
        </NavLink>

        {/* Toggle mobile */}
        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="Abrir o cerrar menú"
        >
          <span className={isMenuOpen ? "bar bar--top open" : "bar bar--top"} />
          <span className={isMenuOpen ? "bar bar--mid open" : "bar bar--mid"} />
          <span className={isMenuOpen ? "bar bar--bot open" : "bar bar--bot"} />
        </button>

        {/* Links — centro */}
        <div className={`navbar-menu${isMenuOpen ? " navbar-menu--open" : ""}`}>
          <div className="navbar-links">
            <NavLink to="/" className={getNavLinkClass} onClick={closeMenu}>
              Inicio
            </NavLink>
            <NavLink to="/search" className={getNavLinkClass} onClick={closeMenu}>
              Buscar
            </NavLink>
            <NavLink to="/profile" className={getNavLinkClass} onClick={closeMenu}>
              Perfil
            </NavLink>
          </div>

          {/* CTA — derecha */}
          <NavLink to="/login" className="navbar-cta" onClick={closeMenu}>
            Login <span className="cta-arrow">↗</span>
          </NavLink>
        </div>

      </nav>
    </header>
  );
}
