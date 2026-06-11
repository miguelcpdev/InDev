import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { useTranslation } from "react-i18next";

const NAV_LINKS = [
  { to: "/", labelKey: "navbar.links.home", end: true },
  { to: "/projects", labelKey: "navbar.links.projects" },
  { to: "/ranking", labelKey: "navbar.links.ranking" },
  { to: "/posts", labelKey: "navbar.links.posts" },
];

const LANGUAGES = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
];

export default function NavBar() {
  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage || i18n.language || "es";

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentLang =
    LANGUAGES.find((l) => currentLanguage.startsWith(l.code)) ?? LANGUAGES[0];

  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    const handler = (e) => {
      if (e.matches) {
        setIsMenuOpen(false);
      }
    };

    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (languageCode) => {
    i18n.changeLanguage(languageCode);
    localStorage.setItem("i18nextLng", languageCode);
    setIsLangOpen(false);
    closeMenu();
  };

  const handleLogout = async () => {
    await logout();
    closeMenu();
    navigate("/");
  };

  const getLinkClass = ({ isActive }) =>
    `nav-link${isActive ? " nav-link--active" : ""}`;

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label={t("navbar.aria.main")}>
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          <img src="/logo.svg" alt={t("navbar.logoAlt")} className="logo-img" />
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
                {t(l.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <div className="language-switcher" ref={dropdownRef}>
            <button
              type="button"
              className={`language-trigger ${isLangOpen ? "is-open" : ""}`}
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-label={t("navbar.language.label")}
              aria-haspopup="menu"
              aria-expanded={isLangOpen}
            >
              <img
                src={`/flags/${currentLang.code}.svg`}
                alt={currentLang.name}
                className="flag-icon"
              />
            </button>

            {isLangOpen && (
              <div className="language-dropdown" role="menu">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    className={`language-option ${
                      currentLanguage.startsWith(lang.code) ? "active" : ""
                    }`}
                    onClick={() => handleLanguageChange(lang.code)}
                    aria-label={lang.name}
                    title={lang.name}
                    role="menuitem"
                  >
                    <img
                      src={`/flags/${lang.code}.svg`}
                      alt={lang.name}
                      className="flag-icon"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className={`theme-toggle ${theme}`}
            onClick={toggleTheme}
            type="button"
            aria-label={t("navbar.aria.toggleTheme")}
          >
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
                {t("navbar.auth.logout")}
              </button>
            </div>
          ) : (
            <>
              {!isMenuOpen && (
                <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                  {t("navbar.auth.login")}
                </NavLink>
              )}

              <NavLink to="/register" className="nav-cta" onClick={closeMenu}>
                {t("navbar.auth.register")} <span aria-hidden="true">↗</span>
              </NavLink>
            </>
          )}

          <button
            className={`nav-toggle ${isMenuOpen ? "active" : ""}`}
            type="button"
            aria-label={t("navbar.aria.menu")}
            aria-expanded={isMenuOpen}
            onClick={() => {
              setIsMenuOpen((prev) => !prev);
              setIsLangOpen(false);
            }}
          >
            <span className="bar" />
            <span className="bar" />
            <span className="bar" />
          </button>
        </div>
      </nav>

      {isMenuOpen && window.innerWidth < 1024 && (
        <div className="nav-drawer">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={getLinkClass}
              onClick={closeMenu}
            >
              {t(l.labelKey)}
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
                {t("navbar.auth.logout")}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={getLinkClass} onClick={closeMenu}>
                {t("navbar.auth.login")}
              </NavLink>

              <NavLink
                to="/register"
                className="nav-cta nav-cta--drawer"
                onClick={closeMenu}
              >
                {t("navbar.auth.register")} ↗
              </NavLink>
            </>
          )}
        </div>
      )}
    </header>
  );
}
