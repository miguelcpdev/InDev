import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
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

const TAB_IDS = ["owned", "favorites", "settings"];

export default function Profile() {
  const { t } = useTranslation();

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

  const tabs = useMemo(
    () =>
      TAB_IDS.map((id) => ({
        id,
        label: t(`profilePage.tabs.${id}`),
      })),
    [t],
  );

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
  const displayName = displayUser?.name || t("profilePage.fallbackUser");
  const avatarUrl = displayUser?.avatarUrl;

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
      toast.success(t("profilePage.toast.profileUpdated"));
    } catch {
      toast.error(t("profilePage.toast.profileSaveError"));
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
      toast.success(t("profilePage.toast.avatarUpdated"));
      window.location.reload();
    } catch {
      toast.error(t("profilePage.toast.avatarUploadError"));
    }
  };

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
                {profile.profileTags.map((tag) => (
                  <span key={tag} className="project-tag">
                    #
                    {t(`profileTags.${tag}`, {
                      defaultValue: PROFILE_TAG_LABEL[tag] ?? tag,
                    })}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            className="btn-pixel btn-request"
            aria-label={t("profilePage.aria.openRequests")}
            title={t("profilePage.aria.openRequests")}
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
            <span className="profile-stat-label">
              {t("profilePage.stats.ownedProjects")}
            </span>
          </div>

          <div className="profile-stat-sep" aria-hidden="true" />

          <div className="profile-stat">
            <span className="profile-stat-value">{favorites.length}</span>
            <span className="profile-stat-label">
              {t("profilePage.stats.favorites")}
            </span>
          </div>

          <div className="profile-stat-sep" aria-hidden="true" />

          <div className="profile-stat profile-stat--points">
            <PointsBadge value={points} label={t("profilePage.stats.points")} />
          </div>
        </div>
      </div>

      <nav className="project-tabs" aria-label={t("profilePage.aria.sections")}>
        <div className="project-tabs-inner">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`project-tab${
                activeTab === tab.id ? " project-tab--active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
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
            {t("profilePage.actions.createProject")}
          </button>
        </div>
      )}

      <section className="project-tab-content">
        {activeTab === "owned" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">
                {t("profilePage.owned.title")}
              </h2>
            </div>

            {ownedProjects.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">
                  {t("profilePage.owned.empty")}
                </p>
              </div>
            ) : (
              <div className="project-grid">
                {ownedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "favorites" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">
                {t("profilePage.favorites.title")}
              </h2>

              <Link to="/projects" className="text-link">
                {t("profilePage.actions.discoverMore")}
              </Link>
            </div>

            {favorites.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">
                  {t("profilePage.favorites.empty")}
                </p>
              </div>
            ) : (
              <div className="project-grid">
                {favorites.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "settings" && (
          <>
            <div className="profile-section-head">
              <h2 className="section-heading">
                {t("profilePage.settings.title")}
              </h2>
            </div>

            <form className="settings-form" onSubmit={handleSave}>
              <div className="settings-field">
                <label className="auth-label">
                  {t("profilePage.settings.bio.label")}
                </label>

                <textarea
                  className="auth-input"
                  rows={4}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder={t("profilePage.settings.bio.placeholder")}
                />
              </div>

              <div className="settings-field">
                <label className="auth-label">
                  {t("profilePage.settings.profileTags.label")}
                </label>

                <div className="filter-chips">
                  {PROFILE_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`filter-chip${
                        form.profileTags.includes(tag)
                          ? " filter-chip--active"
                          : ""
                      }`}
                      onClick={() => toggleTag(tag)}
                    >
                      {t(`profileTags.${tag}`, {
                        defaultValue: PROFILE_TAG_LABEL[tag] ?? tag,
                      })}
                    </button>
                  ))}
                </div>
              </div>

              <div className="settings-field">
                <label className="auth-label">
                  {t("profilePage.settings.externalLinks.label")}
                </label>

                <input
                  className="auth-input"
                  type="text"
                  value={form.externalUrl}
                  onChange={(e) =>
                    setForm({ ...form, externalUrl: e.target.value })
                  }
                  placeholder={t(
                    "profilePage.settings.externalLinks.placeholder",
                  )}
                />

                <p className="settings-hint">
                  {t("profilePage.settings.externalLinks.hint")}
                </p>
              </div>

              <div className="settings-field">
                <label className="auth-label">
                  {t("profilePage.settings.email.label")}
                </label>

                <input
                  className="auth-input"
                  type="email"
                  defaultValue={displayUser?.email ?? ""}
                  readOnly
                />

                <p className="settings-hint">
                  {t("profilePage.settings.email.hint")}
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
                  {t("profilePage.actions.cancel")}
                </button>

                <button type="submit" className="auth-submit" disabled={saving}>
                  {saving
                    ? t("profilePage.actions.saving")
                    : t("profilePage.actions.saveChanges")}
                </button>
              </div>
            </form>
          </>
        )}
      </section>

      {avatarModal && (
        <div className="modal-overlay" onClick={() => setAvatarModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal-title">{t("profilePage.avatar.title")}</h3>

            <div className="divider-small"></div>

            <div
              className="drop-zone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files?.[0];

                if (file) {
                  setAvatarFile(file);
                }
              }}
            >
              {avatarFile ? (
                <p>{avatarFile.name}</p>
              ) : (
                <p className="modal-text">
                  {t("profilePage.avatar.dropTextBefore")}{" "}
                  <span
                    style={{ textDecoration: "underline", cursor: "pointer" }}
                  >
                    {t("profilePage.avatar.click")}
                  </span>
                </p>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={(e) => setAvatarFile(e.target.files?.[0])}
              />
            </div>

            <div className="modal-actions">
              <button
                onClick={() => {
                  setAvatarFile(null);
                  setAvatarModal(false);
                }}
                className="modal-btn-cancel"
              >
                {t("profilePage.actions.cancel")}
              </button>

              <button
                disabled={!avatarFile}
                className="modal-btn"
                onClick={async () => {
                  await handleAvatar(avatarFile);
                }}
              >
                {t("profilePage.actions.save")}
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
              <h2 className="request-modal-title">
                {t("profilePage.requests.title")}
              </h2>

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
                  {t("profilePage.requests.empty")}
                </p>
              </div>
            ) : (
              <div className="request-modal-list">
                {userRequests.map((request) => (
                  <article
                    key={request.id}
                    className={`collab-item collab-item--${request.status?.toLowerCase()}`}
                  >
                    <div className="collab-item-head">
                      <span className="collab-role">
                        {request.projectInfo?.projectName}
                      </span>

                      <span
                        className={`collab-usertype collab-usertype--${request.status?.toLowerCase()}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <p className="collab-summary">
                      {t("profilePage.requests.owner", {
                        owner: request.projectInfo?.owner,
                      })}
                    </p>

                    {request.createdAt && (
                      <p className="collab-meta">
                        {t("profilePage.requests.sent", {
                          date: new Date(
                            request.createdAt,
                          ).toLocaleDateString(),
                        })}
                      </p>
                    )}

                    {request.updatedAt && (
                      <p className="collab-meta">
                        {t("profilePage.requests.updated", {
                          date: new Date(
                            request.updatedAt,
                          ).toLocaleDateString(),
                        })}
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
            projects: [...(prev?.projects ?? []), created],
          }))
        }
      />
    </main>
  );
}
