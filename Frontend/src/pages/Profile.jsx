import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import PointsBadge from "../components/PointsBadge";
import ProjectCard from "../components/ProjectCard";
import { getProfile, updateProfile } from "../api/profileService";
import { uploadAvatar } from "../api/usersService";
import { getFavorites } from "../api/favoritesService";
import { PROFILE_TAGS, PROFILE_TAG_LABEL } from "../data/constants";
import { useAuth } from "../hooks/useAuth";
import { getRequestsByUser } from "../api/collabService";
import { useToast } from "../hooks/useToast";
import ProjectFormModal from "../components/ProjectFormModal";
const TABS = [
  { id: "owned", label: "Mis proyectos" },
  { id: "favorites", label: "Favoritos" },
  { id: "settings", label: "Ajustes" },
];

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState("owned");
  const [form, setForm] = useState({
    bio: "",
    profileTags: [],
    externalUrl: "",
  });
  const [saving, setSaving] = useState(false);
  const [avatarModal, setAvatarModal] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [userRequests, setUserRequests] = useState([]);
  const [userRequestsModal, setUserRequestsModal] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const toast = useToast();

  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!user?.id) return;
    getProfile(user.id)
      .then((data) => {
        setProfile(data);
        setForm({
          bio: data.bio ?? "",
          profileTags: data.profileTags ?? [],
          externalUrl: (data.externalUrl ?? []).join(", "),
        });
      })
      .catch(() => setProfile(null));

    getRequestsByUser(user.id)
      .then((reqs) => setUserRequests(Array.isArray(reqs) ? reqs : []))
      .catch(() => setUserRequests([]));

    getFavorites(user.id)
      .then((favs) => setFavorites(Array.isArray(favs) ? favs : []))
      .catch(() => setFavorites([]));
  }, [isAuthenticated, navigate, user?.id]);

  const displayUser = profile?.user ?? user;
  const ownedProjects = profile?.projects ?? [];
  const points = displayUser?.points ?? 0;
  const initial = displayUser?.name?.[0]?.toUpperCase() ?? "?";
  const displayName = displayUser?.name || "Usuario";

  const toggleTag = (tag) => {
    setForm((f) => ({
      ...f,
      profileTags: f.profileTags.includes(tag)
        ? f.profileTags.filter((t) => t !== tag)
        : [...f.profileTags, tag],
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        bio: form.bio,
        profileTags: form.profileTags,
        externalUrl: form.externalUrl
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const updated = await updateProfile(user.id, body);
      setProfile(updated);
      toast.success("Perfil actualizado.");
    } catch {
      toast.error("No se pudo guardar el perfil.");
    } finally {
      setSaving(false);
    }
  };

  const handleAvatar = async (file) => {
    if (!file) return;
    try {
      await uploadAvatar(user.id, file);
      const refreshed = await getProfile(user.id);
      setProfile(() => refreshed);
      toast.success("Avatar actualizado.");
      window.location.reload();
    } catch {
      toast.error("No se pudo subir el avatar.");
    }
  };

  const avatarUrl = displayUser?.avatarUrl;

  return (
    <main className="profile-page">
      <div className="profile-banner">
        <div className="profile-banner-bg">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/background5-small.webp"
            />
            <img src="/background5.webp" alt="" />
          </picture>
          <div className="profile-banner-overlay" />
        </div>
        <div className="profile-banner-content">
          <div className="profile-avatar" onClick={() => setAvatarModal(true)}>
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span className="profile-avatar-initial">{initial}</span>
            )}
          </div>
          <div className="profile-banner-info">
            <p className="profile-eyebrow">{displayUser?.userType}</p>
            <h1 className="profile-username">{displayName}</h1>
            <p className="profile-email">{displayUser?.email ?? ""}</p>
            {profile?.bio && <p className="page-sub">{profile.bio}</p>}
            {profile?.profileTags?.length > 0 && (
              <div className="project-banner-tags">
                {profile.profileTags.map((t) => (
                  <span key={t} className="project-tag">
                    #{PROFILE_TAG_LABEL[t] ?? t}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button
            className="btn-pixel btn-request"
            onClick={() => setUserRequestsModal(true)}
          >
            {userRequests.length > 0 && (
              <span className="notif-badge">
                {userRequests.length > 99 ? "99+" : userRequests.length}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="profile-stats-bar">
        <div className="profile-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">{ownedProjects.length}</span>
            <span className="profile-stat-label">Proyectos propios</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{favorites.length}</span>
            <span className="profile-stat-label">Favoritos</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat profile-stat--points">
            <PointsBadge value={points} label="Puntos" />
          </div>
        </div>
      </div>

      <nav className="project-tabs" aria-label="Secciones del perfil">
        <div className="project-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`project-tab${activeTab === t.id ? " project-tab--active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>
      {activeTab === "owned" && (
        <div className="create-project">
          <button
            type="button"
            className="btn-pixel"
            onClick={() => setCreateOpen(true)}
          >
            + Crear proyecto
          </button>
        </div>
      )}
      <section className="project-tab-content">
        {activeTab === "owned" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Tus proyectos</h2>
            </div>
            {ownedProjects.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">
                  Aún no has creado ningún proyecto.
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

        {activeTab === "favorites" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Proyectos favoritos</h2>
              <Link to="/projects" className="text-link">
                Descubrir más →
              </Link>
            </div>
            {favorites.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">
                  No tienes proyectos en favoritos.
                </p>
              </div>
            ) : (
              <div className="project-grid">
                {favorites.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "settings" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Ajustes</h2>
            </div>
            <form className="settings-form" onSubmit={handleSave}>
              <div className="settings-field">
                <label className="auth-label">Biografía</label>
                <textarea
                  className="auth-input"
                  rows={4}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder="Cuenta algo sobre ti…"
                />
              </div>
              <div className="settings-field">
                <label className="auth-label">Etiquetas de perfil</label>
                <div className="filter-chips">
                  {PROFILE_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`filter-chip${form.profileTags.includes(tag) ? " filter-chip--active" : ""}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {PROFILE_TAG_LABEL[tag]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="settings-field">
                <label className="auth-label">Enlaces externos</label>
                <input
                  className="auth-input"
                  type="text"
                  value={form.externalUrl}
                  onChange={(e) =>
                    setForm({ ...form, externalUrl: e.target.value })
                  }
                  placeholder="https://github.com/… , https://portfolio.…"
                />
                <p className="settings-hint">
                  Separa varios enlaces con comas.
                </p>
              </div>
              <div className="settings-field">
                <label className="auth-label">Correo electrónico</label>
                <input
                  className="auth-input"
                  type="email"
                  defaultValue={displayUser?.email ?? ""}
                  readOnly
                />
                <p className="settings-hint">
                  El correo no se puede modificar.
                </p>
              </div>
              <div className="settings-actions">
                <button
                  type="button"
                  className="btn-ghost btn-cancel"
                  onClick={() => {
                    setForm({
                      bio: "",
                      profileTags: [],
                      externalUrl: "",
                    });
                  }}
                >
                  Cancelar
                </button>
                <button type="submit" className="auth-submit" disabled={saving}>
                  {saving ? "Guardando…" : "Guardar cambios"}
                </button>
              </div>
            </form>
          </>
        )}
      </section>

      {avatarModal && (
        <div className="modal-overlay" onClick={() => setAvatarModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">Actualizar avatar</h3>
            <div className="divider-small"></div>
            {/* DROP ZONE */}
            <div
              className="drop-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];
                if (file) setAvatarFile(file);
              }}
            >
              {avatarFile ? (
                <p>{avatarFile.name}</p>
              ) : (
                <p className="modal-text">
                  Arrastra una imagen o haz{" "}
                  <span
                    style={{ textDecoration: "underline", cursor: "pointer" }}
                  >
                    click
                  </span>
                </p>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files?.[0])}
              />
            </div>
            {/* BOTONES */}
            <div className="modal-actions">
              <button
                onClick={() => {
                  setAvatarFile(null);
                  setAvatarModal(false);
                }}
                className="modal-btn-cancel"
              >
                Cancelar
              </button>

              <button
                disabled={!avatarFile}
                className="modal-btn"
                onClick={async () => {
                  handleAvatar(avatarFile);
                }}
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {userRequestsModal && (
        <div
          className="request-modal-overlay"
          onClick={() => setUserRequestsModal(false)}
        >
          <div className="request-modal" onClick={(e) => e.stopPropagation()}>
            <div className="request-modal-header">
              <h2 className="request-modal-title">Mis solicitudes</h2>

              <button
                type="button"
                className="request-modal-close"
                onClick={() => setUserRequestsModal(false)}
              >
                ×
              </button>
            </div>
            <div className="divider" />
            {userRequests.length === 0 ? (
              <div className="request-modal-empty">
                <p className="request-modal-empty-title">
                  No tienes solicitudes pendientes.
                </p>
              </div>
            ) : (
              <div className="request-modal-list">
                {userRequests.map((r) => (
                  <article
                    key={r.id}
                    className={`collab-item collab-item--${r.status?.toLowerCase()}`}
                  >
                    <div className="collab-item-head">
                      <span className="collab-role">
                        {r.projectInfo?.projectName}
                      </span>
                      <span
                        className={`collab-usertype collab-usertype--${r.status?.toLowerCase()}`}
                      >
                        {r.status}
                      </span>
                    </div>

                    <p className="collab-summary">
                      Owner: {r.projectInfo?.owner}
                    </p>

                    {r.createdAt && (
                      <p className="collab-meta">
                        Enviada: {new Date(r.createdAt).toLocaleDateString()}
                      </p>
                    )}
                    {r.updatedAt && (
                      <p className="collab-meta">
                        Actualizada:{" "}
                        {new Date(r.updatedAt).toLocaleDateString()}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <ProjectFormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        userId={user?.id}
        onSaved={(created) =>
          setProfile((prev) => ({
            ...prev,
            projects: [...prev.projects, created],
          }))
        }
      />
    </main>
  );
}
