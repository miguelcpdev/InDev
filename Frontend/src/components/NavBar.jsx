import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  const getLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link--active" : ""}`;

  return (
    <>
      {/* ── Announcement bar ── */}
      <div className="announce-bar">
        <span>Nuevo · <em>Elden Ring: Shadow of the Erdtree</em> ya está disponible para reseñar</span>
      </div>

      {/* ── Main navbar ── */}
      <header className="navbar">
        <nav className="navbar-inner" aria-label="Navegación principal">

          {/* Logo */}
          <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
            <img src="/logo.svg" alt="FireLink logo" className="logo-img" />
            <span className="logo-text">
              Fire<span className="logo-accent">Link</span>
            </span>
          </NavLink>

          {/* Desktop links — center */}
          <ul className="nav-links" role="list">
            <li><NavLink to="/"        className={getLinkClass} onClick={closeMenu}>Inicio</NavLink></li>
            <li><NavLink to="/search"  className={getLinkClass} onClick={closeMenu}>Buscar</NavLink></li>
            <li><NavLink to="/profile" className={getLinkClass} onClick={closeMenu}>Perfil</NavLink></li>
          </ul>

          {/* Right: CTA + toggle */}
          <div className="nav-right">
            <NavLink to="/login" className="nav-cta" onClick={closeMenu}>
              Login <span aria-hidden="true">↗</span>
            </NavLink>
            <button
              className="nav-toggle"
              type="button"
              aria-label="Menú"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(p => !p)}
            >
              <span className={`bar${isMenuOpen ? " open" : ""}`} />
              <span className={`bar${isMenuOpen ? " open" : ""}`} />
              <span className={`bar${isMenuOpen ? " open" : ""}`} />
            </button>
          </div>

        </nav>

        {/* Mobile drawer */}
        {isMenuOpen && (
          <div className="nav-drawer">
            <NavLink to="/"        className={getLinkClass} onClick={closeMenu}>Inicio</NavLink>
            <NavLink to="/search"  className={getLinkClass} onClick={closeMenu}>Buscar</NavLink>
            <NavLink to="/profile" className={getLinkClass} onClick={closeMenu}>Perfil</NavLink>
            <NavLink to="/login"   className="nav-cta nav-cta--drawer" onClick={closeMenu}>Login ↗</NavLink>
          </div>
        )}
      </header>
    </>
  );
}
