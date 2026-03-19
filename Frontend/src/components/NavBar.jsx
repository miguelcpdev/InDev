import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const getNavLinkClass = ({ isActive }) => `navbar-link${isActive ? " navbar-link--active" : ""}`;

  return (
    <header className="navbar">
      <nav className="navbar-container" aria-label="Navegacion principal">
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <img className="navbar-logo" src="/logo.svg" alt="Logo FireLink" />
          <span>FireLink</span>
        </NavLink>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label="Abrir o cerrar menu">
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar-menu${isMenuOpen ? " navbar-menu--open" : ""}`}>
          <NavLink to="/" className={getNavLinkClass} onClick={closeMenu}>
            Inicio
          </NavLink>
          <NavLink to="/search" className={getNavLinkClass} onClick={closeMenu}>
            Buscar
          </NavLink>
          <NavLink to="/profile" className={getNavLinkClass} onClick={closeMenu}>
            Perfil
          </NavLink>
          <NavLink to="/login" className="navbar-cta" onClick={closeMenu}>
            Login
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
