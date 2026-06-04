import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PointsBadge from "../components/PointsBadge";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";
import StatusChip from "../components/StatusChip";
import ProjectFormModal from "../components/ProjectFormModal";
import AvatarModal from "../components/AvatarModal";
import { getProfile, updateProfile } from "../api/profileService";
import { getFavorites } from "../api/favoritesService";
import { getMyRequests } from "../api/collabService";
import { PROFILE_TAGS, PROFILE_TAG_LABEL } from "../data/constants";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";

const TABS = [
  { id: "owned", label: "Mis proyectos" },
  { id: "favorites", label: "Favoritos" },
  { id: "settings", label: "Ajustes" },
];

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [profile, setProfile] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState("owned");
  const [form, setForm] = useState({
    bio: "",
    profileTags: [],
    externalUrl: "",
  });
  const [saving, setSaving] = useState(false);
  const [myRequests, setMyRequests] = useState([]);
  const [requestsOpen, setRequestsOpen] = useState(false);
  const [createProjectOpen, setCreateProjectOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const reloadProfile = () => {
    if (!user?.id) return;
    getProfile(user.id)
      .then(setProfile)
      .catch(() => {});
  };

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
    getFavorites(user.id)
      .then((favs) => setFavorites(Array.isArray(favs) ? favs : []))
      .catch(() => setFavorites([]));
    getMyRequests(user.id)
      .then((reqs) => setMyRequests(Array.isArray(reqs) ? reqs : []))
      .catch(() => setMyRequests([]));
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

  const avatarUrl = displayUser?.avatarUrl;

  return (
    <main className="profile-page">
      <div className="profile-banner">
        <div className="profile-banner-bg">
          <img src="/background5.webp" alt="" />
          <div className="profile-banner-overlay" />
        </div>
        <div className="profile-banner-content">
          <button
            type="button"
            className="profile-avatar profile-avatar--editable"
            onClick={() => setAvatarOpen(true)}
            aria-label="Cambiar avatar"
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={displayName}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span className="profile-avatar-initial">{initial}</span>
            )}
            <span className="profile-avatar-edit" aria-hidden="true">
              ✎
            </span>
          </button>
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
            type="button"
            className="bell-btn profile-requests-btn"
            onClick={() => setRequestsOpen(true)}
            aria-label={`Mis solicitudes (${myRequests.length})`}
            title="Mis solicitudes de entrada"
          >
            ✉
            {myRequests.length > 0 && (
              <span className="bell-badge">{myRequests.length}</span>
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

      <section className="project-tab-content">
        {activeTab === "owned" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">Tus proyectos</h2>
              <button
                type="button"
                className="btn-pixel"
                onClick={() => setCreateProjectOpen(true)}
              >
                + Crear proyecto
              </button>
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
                  className="btn-ghost"
                  onClick={() => setActiveTab("owned")}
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

      <ProjectFormModal
        open={createProjectOpen}
        onClose={() => setCreateProjectOpen(false)}
        userId={user?.id}
        onSaved={reloadProfile}
      />

      <AvatarModal
        open={avatarOpen}
        onClose={() => setAvatarOpen(false)}
        userId={user?.id}
        currentAvatarUrl={avatarUrl}
        onUploaded={reloadProfile}
      />

      <Modal
        open={requestsOpen}
        onClose={() => setRequestsOpen(false)}
        title="Mis solicitudes"
      >
        {myRequests.length === 0 ? (
          <p className="page-sub">Aún no has enviado ninguna solicitud.</p>
        ) : (
          <div className="request-list">
            {myRequests.map((r) => (
              <article key={r.id} className="request-row">
                <div className="request-row-info">
                  <span className="request-row-name">
                    {r.projectInfo?.projectName ?? "Proyecto"}
                  </span>
                </div>
                <StatusChip statusId={r.status} kind="request" size="md" />
              </article>
            ))}
          </div>
        )}
      </Modal>
    </main>
  );
}
