import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import CollabRequestItem from "../components/CollabRequestItem";
import PublicationItem from "../components/PublicationItem";
import StatusChip from "../components/StatusChip";
import { useAuth } from "../hooks/useAuth";
import { deleteProject, getProjects } from "../api/projectsService";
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

const TABS = [
  { id: "devlogs", label: "Publicaciones" },
  { id: "collab", label: "Colaboración" },
  { id: "team", label: "Equipo" },
  { id: "about", label: "Sobre el proyecto" },
];

// No existe endpoint "get project by id"; intentamos varias páginas públicas.
async function findProjectById(id) {
  for (let page = 0; page < 3; page += 1) {
    const list = await getProjects({ page, limit: 50 }).catch(() => []);
    const found = list.find((p) => String(p.id) === String(id));
    if (found) return found;
    if (list.length < 50) break;
  }
  return null;
}

export default function ProjectDetail() {
  const { id } = useParams();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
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
  const isOwner = useMemo(
    () => Boolean(project && user?.name && project.owner === user.name),
    [project, user?.name],
  );
  const { pathname } = useLocation();
  const toast = useToast();
  const [isExpanded, setIsExpanded] = useState(false);
  const [voting, setVoting] = useState(false);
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
  // Carga el proyecto (si llegamos por URL directa) y sus publicaciones.
  useEffect(() => {
    let alive = true;
    (async () => {
      let current = location.state?.project ?? null;
      if (!current) {
        setLoading(true);
        current = await findProjectById(id);
        if (alive) setProject(current);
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
        if (alive)
          setFollowing(favs.some((f) => String(f.id) === String(project.id)));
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
        if (alive) setRequests(Array.isArray(reqs) ? reqs : []);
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
      toast.info("Inicia sesión para seguir proyectos.");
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
      toast.error("No se pudo actualizar favoritos.");
    }
  };

  const vote = async (quantity) => {
    if (voting) return;
    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info("Inicia sesión para votar.");
      return;
    }

    if (quantity < 1) {
      toast.info("No puedes votar menos de un punto");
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
      if (updated) setProject(updated);
      navigate(location.pathname, {
        replace: true,
        state: { ...(location.state ?? {}), project: updated },
      });
      toast.success("¡Punto añadido!");
    } catch {
      toast.error("Puntos no añadidos....");
    } finally {
      setVoting(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!user?.id || !isOwner) {
      return;
    }
    try {
      await deleteProject(user?.id, project.id);
      toast.success("Proyecto eliminado.");
      navigate(-1);
    } catch {
      toast.error("No se pudo borrar el proyecto.");
    }
  };

  const handleDeletePost = (postId) => {
    if (!user?.id) return;

    setDeletingPosts((prev) => [...prev, postId]);

    setTimeout(async () => {
      try {
        await deletePost(user.id, postId);
        setPosts((prev) => prev.filter((post) => post.id !== postId));
        toast.success("Publicación eliminada.");
      } catch {
        setDeletingPosts((prev) => prev.filter((id) => id !== postId));
        toast.error("No se pudo borrar la publicación.");
      }
    }, 280);
  };
  const requestJoin = async () => {
    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info("Inicia sesión para solicitar unirte.");
      return;
    }
    try {
      await createJoinRequest(user.id, project.id);
      toast.success("Solicitud enviada al equipo.");
    } catch (err) {
      toast.error(
        (err?.response?.status ?? 0) === 400
          ? "Ya enviaste una solicitud o ya eres miembro."
          : "No se pudo enviar la solicitud.",
      );
    }
  };

  const resolveRequest = async (requestId, operation) => {
    try {
      await handleRequest({ id: requestId, userId: user.id, operation });
      setRequests((prev) => prev.filter((r) => r.id !== requestId));
      const updated = await findProjectById(id);
      if (updated) setProject(updated);
      navigate(location.pathname, {
        replace: true,
        state: { ...(location.state ?? {}), project: updated },
      });
    } catch {
      toast.error("No se pudo procesar la solicitud.");
    }
  };

  if (loading) {
    return (
      <main className="project-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">Cargando proyecto…</p>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="project-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">Proyecto no encontrado</p>
          <Link to="/projects" className="text-link">
            Volver al descubrimiento →
          </Link>
        </div>
      </main>
    );
  }

  const cover = project.projectImageUrl || PLACEHOLDER_COVER;
  const members = project.members ?? [];
  const externalUrls = project.externalUrl ?? [];
  const collabPosts = posts.filter((p) =>
    SEARCHING_POST_TYPES.includes(p.postType),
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
                  {isExpanded ? "Ver menos ↑" : "Ver más ↓"}
                </button>
              )}
            </div>
          </div>
          <div className="project-banner-actions">
            {isOwner && (
              <button
                type="button"
                className="btn-pixel btn-pixel--delete"
                onClick={() => setDeleteModal(true)}
              ></button>
            )}
            {isOwner && (
              <button
                type="button"
                className="btn-pixel btn-pixel--notif"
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
              {following ? "Siguiendo ✓" : "Seguir +"}
            </button>
            <button
              type="button"
              className="btn-pixel btn-pixel--vote"
              disabled={isOwner || members.includes(user?.name) || voting}
              onClick={() => {
                setVoteModal(true);
              }}
            >
              ★ Votar
            </button>
            {isAuthenticated && !isOwner && !members.includes(user?.name) && (
              <button
                type="button"
                className="btn-pixel btn-request"
                disabled={isOwner || members.includes(user?.name)}
                onClick={requestJoin}
                title="Solicitud para unirse al proyecto"
              ></button>
            )}
            {isOwner && (
              <button
                type="button"
                className="btn-pixel"
                onClick={() => setEditOpen(true)}
              >
                Editar proyecto
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="project-stats-bar">
        <div className="project-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">★ {project.points ?? 0}</span>
            <span className="profile-stat-label">Puntos</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{members.length}</span>
            <span className="profile-stat-label">Miembros</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{posts.length}</span>
            <span className="profile-stat-label">Publicaciones</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{collabPosts.length}</span>
            <span className="profile-stat-label">Llamadas activas</span>
          </div>
        </div>
      </div>

      <nav className="project-tabs" aria-label="Secciones del proyecto">
        <div className="project-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`project-tab${tab === t.id ? " project-tab--active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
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
                + Nueva publicación
              </button>
            )}
            <div>
              {posts.length === 0 ? (
                <div className="empty-state">
                  <p className="empty-state-title">Aún no hay publicaciones.</p>
                  <p className="empty-state-sub">
                    El equipo todavía está preparando su primer devlog.
                  </p>
                </div>
              ) : (
                posts.map((p) => (
                  <PublicationItem
                    key={p.id}
                    publication={p}
                    showProject={false}
                    canManage={members.includes(user?.name)}
                    onDelete={() => handleDeletePost(p.id)}
                    onEdit={() => handleEditPost(p)}
                    className={
                      deletingPosts.includes(p.id) ? "pub-item--removing" : ""
                    }
                  />
                ))
              )}
            </div>
          </div>
        )}

        {tab === "collab" && (
          <>
            <div className="collab-grid">
              {collabPosts.length === 0 ? (
                <div className="empty-state">
                  <p className="empty-state-title">No hay llamadas abiertas.</p>
                  <p className="empty-state-sub">
                    Sigue el proyecto para enterarte cuando publiquen una.
                  </p>
                </div>
              ) : (
                collabPosts.map((c) => (
                  <CollabRequestItem
                    key={c.id}
                    request={c}
                    showProject={false}
                  />
                ))
              )}
            </div>
          </>
        )}

        {tab === "team" && (
          <div className="team-grid">
            {members.length === 0 ? (
              <p className="page-sub">
                Este proyecto todavía no tiene miembros listados.
              </p>
            ) : (
              members.map((name, i) => (
                <article key={i} className="team-card">
                  <div className="team-avatar">
                    <span>{name?.[0]?.toUpperCase() ?? "?"}</span>
                  </div>
                  <div className="team-card-body">
                    <p className="team-name">{name}</p>
                    <p className="team-role">Miembro</p>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {tab === "about" && (
          <article className="about-block">
            <p>
              <strong className="about-strong">{project.projectName}</strong> es
              un proyecto independiente actualmente en fase{" "}
              <span className="about-strong">{project.projectStatus}</span>. El
              equipo publica novedades y solicitudes de colaboración para
              construir comunidad alrededor del proceso creativo.
            </p>
            <dl className="about-facts">
              <div className="about-fact">
                <dt>Responsable</dt>
                <dd>{project.owner}</dd>
              </div>
              <div className="about-fact">
                <dt>Miembros</dt>
                <dd>{members.length > 0 ? members.join(", ") : "—"}</dd>
              </div>
              {project.createdAt && (
                <div className="about-fact">
                  <dt>Activo desde</dt>
                  <dd>{formatDate(project.createdAt)}</dd>
                </div>
              )}
              {externalUrls.length > 0 && (
                <div className="about-fact">
                  <dt>Enlaces</dt>
                  <dd>
                    {externalUrls.map((url, i) => (
                      <a
                        key={i}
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
            <h2 className="vote-modal-title">Votar puntos</h2>
            <p className="vote-modal-text">
              Introduce la cantidad de puntos que quieres votar.
            </p>

            <div className="vote-input-container">
              <input
                type="number"
                min="1"
                className="vote-input"
                id="vote-amount"
                placeholder="0"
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
                Cancelar
              </button>
              <button
                className="modal-btn"
                disabled={isOwner || members.includes(user?.name) || voting}
                onClick={() => {
                  vote(quantity);
                }}
              >
                Votar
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
              <h2 className="request-modal-title">Solicitudes</h2>

              <button
                type="button"
                className="request-modal-close"
                onClick={() => setRequestModal(false)}
                aria-label="Cerrar modal de solicitudes"
              >
                ×
              </button>
            </div>
            <div className="divider"></div>
            {requests.length === 0 ? (
              <div className="request-modal-empty">
                <p className="request-modal-empty-title">
                  No hay solicitudes pendientes.
                </p>
                <p className="request-modal-empty-text">
                  Cuando alguien solicite unirse al proyecto aparecerá aquí.
                </p>
              </div>
            ) : (
              <div className="request-modal-list">
                {requests.map((r) => (
                  <article
                    key={r.id}
                    className="collab-item request-modal-item"
                  >
                    <div className="collab-item-head">
                      <span className="collab-role">{r.userInfo?.name}</span>
                      <span className="collab-usertype">
                        {r.userInfo?.userType}
                      </span>
                    </div>

                    <p className="collab-summary">{r.userInfo?.email}</p>

                    <div className="collab-meta request-modal-actions">
                      <button
                        type="button"
                        className="collab-apply request-btn-accept"
                        onClick={() => resolveRequest(r.id, "ACCEPT")}
                      >
                        Aceptar
                      </button>

                      <button
                        type="button"
                        className="request-btn-reject"
                        onClick={() => resolveRequest(r.id, "REJECT")}
                      >
                        Rechazar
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
              <h2 className="request-modal-title">Eliminar proyecto</h2>

              <button
                type="button"
                className="request-modal-close"
                onClick={() => setDeleteModal(false)}
                aria-label="Cerrar modal de solicitudes"
              >
                ×
              </button>
            </div>
            <div className="divider"></div>

            <div className="request-modal-text">
              <p className="request-modal-empty-title">
                ¿Desea eliminar este proyecto?
              </p>
              <p className="request-modal-empty-text">
                Este proceso es irreversible...
              </p>
            </div>
            <div className="settings-actions">
              <button
                className="modal-btn-cancel"
                type="button"
                onClick={() => setDeleteModal(false)}
              >
                Cancelar
              </button>
              <button
                className="modal-btn modal-btn-delete"
                type="button"
                onClick={handleDeleteProject}
              >
                Eliminar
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
              ? prev.map((p) => (p.id === savedPost.id ? savedPost : p))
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
