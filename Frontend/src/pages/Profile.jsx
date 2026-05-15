import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PointsBadge from "../components/PointsBadge";
import ProjectCard from "../components/ProjectCard";
import CollabRequestItem from "../components/CollabRequestItem";
import { getProfile } from "../api/authService";
import { mockCollabRequests, mockProjects } from "../data/mockProjects";
import { useAuth } from "../hooks/useAuth";

const TABS = [
  { id: "owned", label: "Mis proyectos" },
  { id: "followed", label: "Siguiendo" },
  { id: "applications", label: "Postulaciones" },
  { id: "settings", label: "Ajustes" },
];

export default function Profile() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [activeTab, setActiveTab] = useState("owned");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!user?.email) return;
    getProfile(user.email)
      .then(setProfileData)
      .catch(() => setProfileData(null));
  }, [isAuthenticated, navigate, user?.email]);

  const displayUser = profileData || user;
  const ownedProjects = mockProjects.slice(0, 2);
  const followedProjects = mockProjects.slice(2, 5);
  const sentApplications = mockCollabRequests.slice(0, 2);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const initial =
    displayUser?.username?.[0]?.toUpperCase() ?? displayUser?.name?.[0]?.toUpperCase() ?? "?";
  const displayName = displayUser?.username || displayUser?.name || "Usuario";

  return (
    <main className="profile-page">
      {/* ── Banner ── */}
      <div className="profile-banner">
        <div className="profile-banner-bg">
          <img src="/homeBackground.webp" alt="" />
          <div className="profile-banner-overlay" />
        </div>
        <div className="profile-banner-content">
          <div className="profile-avatar">
            <span className="profile-avatar-initial">{initial}</span>
          </div>
          <div className="profile-banner-info">
            <p className="profile-eyebrow">Perfil</p>
            <h1 className="profile-username">{displayName}</h1>
            <p className="profile-email">{displayUser?.email ?? ""}</p>
          </div>
          <button className="profile-logout-btn" onClick={handleLogout} type="button">
            Cerrar sesión →
          </button>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="profile-stats-bar">
        <div className="profile-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">{ownedProjects.length}</span>
            <span className="profile-stat-label">Proyectos propios</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{followedProjects.length}</span>
            <span className="profile-stat-label">Siguiendo</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{sentApplications.length}</span>
            <span className="profile-stat-label">Postulaciones</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat profile-stat--points">
            <PointsBadge value={7} max={10} />
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <nav className="project-tabs" aria-label="Secciones del perfil">
        <div className="project-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`project-tab${activeTab === t.id ? " project-tab--active" : ""}`}
              onClick={() => setActiveTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      <section className="project-tab-content">
        {activeTab === "owned" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Tus proyectos</h2>
              <button type="button" className="btn-pixel">
                + Nuevo proyecto
              </button>
            </div>
            {ownedProjects.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">Aún no has lanzado ningún proyecto.</p>
                <p className="empty-state-sub">
                  Recuerda: el proyecto solo se vuelve público cuando publicas tu primer devlog.
                </p>
              </div>
            ) : (
              <div className="project-grid">
                {ownedProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "followed" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Proyectos que sigues</h2>
              <Link to="/projects" className="text-link">
                Descubrir más →
              </Link>
            </div>
            <div className="project-grid">
              {followedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </>
        )}

        {activeTab === "applications" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Tus postulaciones</h2>
              <Link to="/projects" className="text-link">
                Ver llamadas abiertas →
              </Link>
            </div>
            <div className="collab-grid">
              {sentApplications.map((c) => (
                <CollabRequestItem key={c.id} request={c} />
              ))}
            </div>
          </>
        )}

        {activeTab === "settings" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Ajustes</h2>
            </div>
            <form className="settings-form" onSubmit={(e) => e.preventDefault()}>
              <div className="settings-field">
                <label className="auth-label">Nombre visible</label>
                <input
                  className="auth-input"
                  type="text"
                  defaultValue={displayName}
                  placeholder="Tu nombre de creador"
                />
              </div>
              <div className="settings-field">
                <label className="auth-label">Correo electrónico</label>
                <input
                  className="auth-input"
                  type="email"
                  defaultValue={displayUser?.email ?? ""}
                  readOnly
                />
                <p className="settings-hint">El correo no se puede modificar.</p>
              </div>
              <div className="settings-field">
                <label className="auth-label">Rol principal</label>
                <select className="auth-input" defaultValue="player">
                  <option value="player">Jugador / seguidor</option>
                  <option value="developer">Desarrollador/a indie</option>
                  <option value="artist">Artista / músico / tester</option>
                </select>
              </div>
              <div className="settings-toggle">
                <label className="settings-toggle-label">
                  <input type="checkbox" defaultChecked />
                  <span>Disponible para colaborar en otros proyectos</span>
                </label>
              </div>
              <div className="settings-actions">
                <button type="button" className="btn-ghost" onClick={() => setActiveTab("owned")}>
                  Cancelar
                </button>
                <button type="submit" className="auth-submit">
                  Guardar cambios
                </button>
              </div>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
