import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import CollabRequestItem from "../components/CollabRequestItem";
import PublicationItem from "../components/PublicationItem";
import StatusChip from "../components/StatusChip";
import { useAuth } from "../hooks/useAuth";
import { deleteProject, getProjectsById } from "../api/projectsService";
import { deletePost, getPostsByProjectId } from "../api/publicationsService";
import ProjectFormModal from "../components/ProjectFormModal";
import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../api/favoritesService";
import { addPoints } from "../api/pointsService";
import {
  createJoinRequest,
  getRequestsByProject,
  handleRequest,
} from "../api/collabService";
import { SEARCHING_POST_TYPES } from "../data/constants";
import { formatDate } from "../utils/formatDate";
import PostFormModal from "../components/PostFormModal";
import { useToast } from "../hooks/useToast";

const COVERS = [
  "/projectPlaceHolder1.webp",
  "/projectPlaceHolder2.webp",
  "/projectPlaceHolder3.webp",
  "/projectPlaceHolder4.webp",
  "/projectPlaceHolder5.webp",
];

const PLACEHOLDER_COVER = COVERS[Math.floor(Math.random() * COVERS.length)];

const TAB_IDS = ["devlogs", "collab", "team", "about"];

export default function ProjectDetail() {
  const { t } = useTranslation();

  const { id } = useParams();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [project, setProject] = useState(location.state?.project ?? null);
  const [posts, setPosts] = useState([]);
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("devlogs");
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(!location.state?.project);
  const [voteModal, setVoteModal] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [requestModal, setRequestModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [postOpen, setPostOpen] = useState(false);
  const [deletingPosts, setDeletingPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [voting, setVoting] = useState(false);

  const { pathname } = useLocation();

  const tabs = useMemo(
    () =>
      TAB_IDS.map((tabId) => ({
        id: tabId,
        label: t(`projectDetail.tabs.${tabId}`),
      })),
    [t],
  );

  const isOwner = useMemo(
    () => Boolean(project && user?.name && project.owner === user.name),
    [project, user?.name],
  );
  // No existe endpoint "get project by id"; intentamos varias páginas públicas.
  async function findProjectById(id) {
    for (let page = 0; page < 3; page += 1) {
      const found = await getProjectsById(id).catch(() => navigate(-1));
      if (found) return found;
    }

    return null;
  }
  const DESCRIPTION_LIMIT = 150;
  const description = project?.projectDescription ?? "";
  const isLongDescription = description.length > DESCRIPTION_LIMIT;
  const displayedDescription =
    isExpanded || !isLongDescription
      ? description
      : `${description.slice(0, DESCRIPTION_LIMIT)}...`;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Carga el proyecto si llegamos por URL directa y sus publicaciones.
  useEffect(() => {
    let alive = true;

    (async () => {
      let current = location.state?.project ?? null;

      if (!current) {
        setLoading(true);
        current = await findProjectById(id);

        if (alive) {
          setProject(current);
        }
      }

      const projectId = current?.id ?? id;
      const list = await getPostsByProjectId(projectId).catch(() => []);

      if (alive) {
        setPosts(Array.isArray(list) ? list : []);
        setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [id, location.state]);

  // Comprueba si el proyecto está en favoritos del usuario.
  useEffect(() => {
    if (!isAuthenticated || !user?.id || !project?.id) return;

    let alive = true;

    getFavorites(user.id)
      .then((favs) => {
        if (alive) {
          setFollowing(favs.some((f) => String(f.id) === String(project.id)));
        }
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, [isAuthenticated, user?.id, project?.id]);

  // El dueño carga las solicitudes pendientes.
  useEffect(() => {
    if (!isOwner || !user?.id || !project?.id) return;

    let alive = true;

    getRequestsByProject(user.id, project.id)
      .then((reqs) => {
        if (alive) {
          setRequests(Array.isArray(reqs) ? reqs : []);
        }
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, [isOwner, user?.id, project?.id]);

  const handleEditPost = (post) => {
    setEditingPost(post);
    setPostOpen(true);
  };

  const toggleFavorite = async () => {
    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info(t("projectDetail.toast.loginToFollow"));
      return;
    }

    try {
      if (following) {
        await removeFavorite(user.id, project.id);
        setFollowing(false);
      } else {
        await addFavorite(user.id, project.id);
        setFollowing(true);
      }
    } catch {
      toast.error(t("projectDetail.toast.favoriteError"));
    }
  };

  const vote = async (quantity) => {
    if (voting) return;

    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info(t("projectDetail.toast.loginToVote"));
      return;
    }

    if (quantity < 1) {
      toast.info(t("projectDetail.toast.minimumVote"));
      return;
    }

    setVoting(true);

    try {
      await addPoints({
        quantity: quantity ? quantity : 0,
        userId: user.id,
        projectId: project.id,
      });

      const updated = await findProjectById(id);

      if (updated) {
        setProject(updated);
      }

      navigate(location.pathname, {
        replace: true,
        state: { ...(location.state ?? {}), project: updated },
      });

      toast.success(t("projectDetail.toast.voteSuccess"));
    } catch {
      toast.error(t("projectDetail.toast.voteError"));
    } finally {
      setVoting(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!user?.id || !isOwner) return;

    try {
      await deleteProject(user?.id, project.id);
      toast.success(t("projectDetail.toast.projectDeleted"));
      navigate(-1);
    } catch {
      toast.error(t("projectDetail.toast.projectDeleteError"));
    }
  };

  const handleDeletePost = (postId) => {
    if (!user?.id) return;

    setDeletingPosts((prev) => [...prev, postId]);

    setTimeout(async () => {
      try {
        await deletePost(user.id, postId);
        setPosts((prev) => prev.filter((post) => post.id !== postId));
        toast.success(t("projectDetail.toast.postDeleted"));
      } catch {
        setDeletingPosts((prev) => prev.filter((id) => id !== postId));
        toast.error(t("projectDetail.toast.postDeleteError"));
      }
    }, 280);
  };

  const requestJoin = async () => {
    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info(t("projectDetail.toast.loginToJoin"));
      return;
    }

    try {
      await createJoinRequest(user.id, project.id);
      toast.success(t("projectDetail.toast.joinRequestSent"));
    } catch (err) {
      toast.error(
        (err?.response?.status ?? 0) === 400
          ? t("projectDetail.toast.joinRequestAlreadySent")
          : t("projectDetail.toast.joinRequestError"),
      );
    }
  };

  const resolveRequest = async (requestId, operation) => {
    try {
      await handleRequest({ id: requestId, userId: user.id, operation });

      setRequests((prev) => prev.filter((request) => request.id !== requestId));

      const updated = await findProjectById(id);

      if (updated) {
        setProject(updated);
      }

      navigate(location.pathname, {
        replace: true,
        state: { ...(location.state ?? {}), project: updated },
      });
    } catch {
      toast.error(t("projectDetail.toast.requestProcessError"));
    }
  };

  if (loading) {
    return (
      <main className="project-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">{t("projectDetail.loading")}</p>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="project-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">
            {t("projectDetail.notFound.title")}
          </p>

          <Link to="/projects" className="text-link">
            {t("projectDetail.notFound.backToDiscovery")}
          </Link>
        </div>
      </main>
    );
  }

  const cover = project.projectImageUrl || PLACEHOLDER_COVER;
  const members = project.members ?? [];
  const externalUrls = project.externalUrl ?? [];
  const collabPosts = posts.filter((post) =>
    SEARCHING_POST_TYPES.includes(post.postType),
  );

  return (
    <main className="project-detail">
      <header className="project-banner">
        <div className="project-banner-bg">
          <img src={cover} alt="" />
          <div className="project-banner-overlay" />
        </div>

        <div className="project-banner-content">
          <div className="project-banner-cover">
            <img src={cover} alt={project.projectName} />
          </div>

          <div className="project-banner-info">
            <div className="project-banner-meta">
              <StatusChip statusId={project.projectStatus} />
              <span className="pixel-tag">{project.owner}</span>
            </div>

            <h1 className="project-banner-title">{project.projectName}</h1>

            <div className="project-banner-tagline-container">
              <p className="project-banner-tagline">{displayedDescription}</p>

              {isLongDescription && (
                <button
                  type="button"
                  className="btn-text-toggle"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded
                    ? t("projectDetail.description.showLess")
                    : t("projectDetail.description.showMore")}
                </button>
              )}
            </div>
          </div>

          <div className="project-banner-actions">
            {isOwner && (
              <button
                type="button"
                className="btn-pixel btn-pixel--delete"
                aria-label={t("projectDetail.actions.deleteProject")}
                title={t("projectDetail.actions.deleteProject")}
                onClick={() => setDeleteModal(true)}
              />
            )}

            {isOwner && (
              <button
                type="button"
                className="btn-pixel btn-pixel--notif"
                aria-label={t("projectDetail.actions.openRequests")}
                title={t("projectDetail.actions.openRequests")}
                onClick={() => setRequestModal(true)}
              >
                {requests.length > 0 && (
                  <span className="notif-badge">
                    {requests.length > 99 ? "99+" : requests.length}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              className={`btn-pixel${following ? " btn-pixel--active" : ""}`}
              onClick={toggleFavorite}
            >
              {following
                ? t("projectDetail.actions.following")
                : t("projectDetail.actions.follow")}
            </button>

            <button
              type="button"
              className="btn-pixel btn-pixel--vote"
              disabled={isOwner || members.includes(user?.name) || voting}
              onClick={() => {
                setVoteModal(true);
              }}
            >
              {t("projectDetail.actions.vote")}
            </button>

            {isAuthenticated && !isOwner && !members.includes(user?.name) && (
              <button
                type="button"
                className="btn-pixel btn-request"
                disabled={isOwner || members.includes(user?.name)}
                onClick={requestJoin}
                title={t("projectDetail.actions.joinRequestTitle")}
                aria-label={t("projectDetail.actions.joinRequestTitle")}
              />
            )}

            {isOwner && (
              <button
                type="button"
                className="btn-pixel"
                onClick={() => setEditOpen(true)}
              >
                {t("projectDetail.actions.editProject")}
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="project-stats-bar">
        <div className="project-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">★ {project.points ?? 0}</span>
            <span className="profile-stat-label">
              {t("projectDetail.stats.points")}
            </span>
          </div>

          <div className="profile-stat-sep" aria-hidden="true" />

          <div className="profile-stat">
            <span className="profile-stat-value">{members.length}</span>
            <span className="profile-stat-label">
              {t("projectDetail.stats.members")}
            </span>
          </div>

          <div className="profile-stat-sep" aria-hidden="true" />

          <div className="profile-stat">
            <span className="profile-stat-value">{posts.length}</span>
            <span className="profile-stat-label">
              {t("projectDetail.stats.posts")}
            </span>
          </div>

          <div className="profile-stat-sep" aria-hidden="true" />

          <div className="profile-stat">
            <span className="profile-stat-value">{collabPosts.length}</span>
            <span className="profile-stat-label">
              {t("projectDetail.stats.activeCalls")}
            </span>
          </div>
        </div>
      </div>

      <nav
        className="project-tabs"
        aria-label={t("projectDetail.aria.sections")}
      >
        <div className="project-tabs-inner">
          {tabs.map((tabItem) => (
            <button
              key={tabItem.id}
              type="button"
              className={`project-tab${
                tab === tabItem.id ? " project-tab--active" : ""
              }`}
              onClick={() => setTab(tabItem.id)}
            >
              {tabItem.label}
            </button>
          ))}
        </div>
      </nav>

      <section className="project-tab-content">
        {tab === "devlogs" && (
          <div className="publication-list publication-list--detail">
            {isAuthenticated && (isOwner || members.includes(user?.name)) && (
              <button
                type="button"
                className="btn-pixel btn-pixel--active"
                onClick={() => setPostOpen(true)}
              >
                {t("projectDetail.actions.newPost")}
              </button>
            )}

            <div>
              {posts.length === 0 ? (
                <div className="empty-state">
                  <p className="empty-state-title">
                    {t("projectDetail.posts.emptyTitle")}
                  </p>
                  <p className="empty-state-sub">
                    {t("projectDetail.posts.emptySubtitle")}
                  </p>
                </div>
              ) : (
                posts.map((post) => (
                  <PublicationItem
                    key={post.id}
                    publication={post}
                    showProject={false}
                    canManage={members.includes(user?.name)}
                    onDelete={() => handleDeletePost(post.id)}
                    onEdit={() => handleEditPost(post)}
                    className={
                      deletingPosts.includes(post.id)
                        ? "pub-item--removing"
                        : ""
                    }
                  />
                ))
              )}
            </div>
          </div>
        )}

        {tab === "collab" && (
          <div className="collab-grid">
            {collabPosts.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">
                  {t("projectDetail.collab.emptyTitle")}
                </p>
                <p className="empty-state-sub">
                  {t("projectDetail.collab.emptySubtitle")}
                </p>
              </div>
            ) : (
              collabPosts.map((collabPost) => (
                <CollabRequestItem
                  key={collabPost.id}
                  request={collabPost}
                  showProject={false}
                />
              ))
            )}
          </div>
        )}

        {tab === "team" && (
          <div className="team-grid">
            {members.length === 0 ? (
              <p className="page-sub">{t("projectDetail.team.empty")}</p>
            ) : (
              members.map((name, index) => (
                <article key={`${name}-${index}`} className="team-card">
                  <div className="team-avatar">
                    <span>{name?.[0]?.toUpperCase() ?? "?"}</span>
                  </div>

                  <div className="team-card-body">
                    <p className="team-name">{name}</p>
                    <p className="team-role">{t("projectDetail.team.role")}</p>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "about" && (
          <article className="about-block">
            <p>
              <span
                dangerouslySetInnerHTML={{
                  __html: t("projectDetail.about.text", {
                    projectName: `<strong class="about-strong">${project.projectName}</strong>`,
                    status: `<span class="about-strong">${project.projectStatus}</span>`,
                  }),
                }}
              />
            </p>

            <dl className="about-facts">
              <div className="about-fact">
                <dt>{t("projectDetail.about.owner")}</dt>
                <dd>{project.owner}</dd>
              </div>

              <div className="about-fact">
                <dt>{t("projectDetail.about.members")}</dt>
                <dd>
                  {members.length > 0
                    ? members.join(", ")
                    : t("projectDetail.about.emptyValue")}
                </dd>
              </div>

              {project.createdAt && (
                <div className="about-fact">
                  <dt>{t("projectDetail.about.activeSince")}</dt>
                  <dd>{formatDate(project.createdAt)}</dd>
                </div>
              )}

              {externalUrls.length > 0 && (
                <div className="about-fact">
                  <dt>{t("projectDetail.about.links")}</dt>
                  <dd>
                    {externalUrls.map((url, index) => (
                      <a
                        key={`${url}-${index}`}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                        style={{ display: "block" }}
                      >
                        {url}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </article>
        )}
      </section>

      {voteModal && (
        <div
          className="vote-modal-overlay"
          id="vote-modal"
          onClick={() => setVoteModal(false)}
        >
          <div className="vote-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="vote-modal-title">
              {t("projectDetail.voteModal.title")}
            </h2>

            <p className="vote-modal-text">
              {t("projectDetail.voteModal.text")}
            </p>

            <div className="vote-input-container">
              <input
                type="number"
                min="1"
                className="vote-input"
                id="vote-amount"
                placeholder={t("projectDetail.voteModal.placeholder")}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="vote-modal-actions">
              <button
                className="vote-modal-btn-cancel"
                onClick={() => {
                  setVoteModal(false);
                }}
              >
                {t("projectDetail.actions.cancel")}
              </button>

              <button
                className="modal-btn"
                disabled={isOwner || members.includes(user?.name) || voting}
                onClick={() => {
                  vote(quantity);
                }}
              >
                {t("projectDetail.voteModal.submit")}
              </button>
            </div>
          </div>
        </div>
      )}

      {requestModal && (
        <div
          className="request-modal-overlay"
          onClick={() => setRequestModal(false)}
        >
          <div className="request-modal" onClick={(e) => e.stopPropagation()}>
            <div className="request-modal-header">
              <h2 className="request-modal-title">
                {t("projectDetail.requestsModal.title")}
              </h2>

              <button
                type="button"
                className="request-modal-close"
                onClick={() => setRequestModal(false)}
                aria-label={t("projectDetail.actions.closeRequestsModal")}
              >
                ×
              </button>
            </div>

            <div className="divider"></div>

            {requests.length === 0 ? (
              <div className="request-modal-empty">
                <p className="request-modal-empty-title">
                  {t("projectDetail.requestsModal.emptyTitle")}
                </p>
                <p className="request-modal-empty-text">
                  {t("projectDetail.requestsModal.emptyText")}
                </p>
              </div>
            ) : (
              <div className="request-modal-list">
                {requests.map((request) => (
                  <article
                    key={request.id}
                    className="collab-item request-modal-item"
                  >
                    <div className="collab-item-head">
                      <span className="collab-role">
                        {request.userInfo?.name}
                      </span>
                      <span className="collab-usertype">
                        {request.userInfo?.userType}
                      </span>
                    </div>

                    <p className="collab-summary">{request.userInfo?.email}</p>

                    <div className="collab-meta request-modal-actions">
                      <button
                        type="button"
                        className="collab-apply request-btn-accept"
                        onClick={() => resolveRequest(request.id, "ACCEPT")}
                      >
                        {t("projectDetail.actions.accept")}
                      </button>

                      <button
                        type="button"
                        className="request-btn-reject"
                        onClick={() => resolveRequest(request.id, "REJECT")}
                      >
                        {t("projectDetail.actions.reject")}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {deleteModal && (
        <div
          className="request-modal-overlay"
          onClick={() => setDeleteModal(false)}
        >
          <div className="request-modal" onClick={(e) => e.stopPropagation()}>
            <div className="request-modal-header">
              <h2 className="request-modal-title">
                {t("projectDetail.deleteModal.title")}
              </h2>

              <button
                type="button"
                className="request-modal-close"
                onClick={() => setDeleteModal(false)}
                aria-label={t("projectDetail.actions.closeDeleteModal")}
              >
                ×
              </button>
            </div>

            <div className="divider"></div>

            <div className="request-modal-text">
              <p className="request-modal-empty-title">
                {t("projectDetail.deleteModal.question")}
              </p>
              <p className="request-modal-empty-text">
                {t("projectDetail.deleteModal.warning")}
              </p>
            </div>

            <div className="settings-actions">
              <button
                className="modal-btn-cancel"
                type="button"
                onClick={() => setDeleteModal(false)}
              >
                {t("projectDetail.actions.cancel")}
              </button>

              <button
                className="modal-btn modal-btn-delete"
                type="button"
                onClick={handleDeleteProject}
              >
                {t("projectDetail.actions.delete")}
              </button>
            </div>
          </div>
        </div>
      )}

      <ProjectFormModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSaved={(updated) => setProject(updated)}
        project={project}
        userId={user?.id}
      />

      <PostFormModal
        onClose={() => {
          setPostOpen(false);
          setEditingPost(null);
        }}
        onSaved={(savedPost) =>
          setPosts((prev) =>
            editingPost
              ? prev.map((post) =>
                  post.id === savedPost.id ? savedPost : post,
                )
              : [...prev, savedPost],
          )
        }
        open={postOpen}
        projectId={project?.id}
        userId={user?.id}
        post={editingPost}
        canManage={members.includes(user?.name)}
      />
    </main>
  );
}
