import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import CollabRequestItem from "../components/CollabRequestItem";
import PublicationItem from "../components/PublicationItem";
import StatusChip from "../components/StatusChip";
import Modal from "../components/Modal";
import ProjectFormModal from "../components/ProjectFormModal";
import PostFormModal from "../components/PostFormModal";
import ConfirmModal from "../components/ConfirmModal";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { getProjects, deleteProject } from "../api/projectsService";
import { getPostsByProjectId, deletePost } from "../api/publicationsService";
import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../api/favoritesService";
import { addPoints } from "../api/pointsService";
import {
  createJoinRequest,
  getRequests,
  handleRequest,
} from "../api/collabService";
import { SEARCHING_POST_TYPES } from "../data/constants";
import { formatDate } from "../utils/formatDate";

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
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const toast = useToast();

  const [project, setProject] = useState(location.state?.project ?? null);
  const [posts, setPosts] = useState([]);
  const [requests, setRequests] = useState([]);
  const [tab, setTab] = useState("devlogs");
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(!location.state?.project);
  const [requestsOpen, setRequestsOpen] = useState(false);
  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [deleteProjectOpen, setDeleteProjectOpen] = useState(false);
  const [postFormOpen, setPostFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [deletingPost, setDeletingPost] = useState(null);
  const [voteModal, setVoteModal] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const isOwner = useMemo(
    () => Boolean(project && user?.name && project.owner === user.name),
    [project, user?.name],
  );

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
    getRequests(user.id, project.id)
      .then((reqs) => {
        if (alive) setRequests(Array.isArray(reqs) ? reqs : []);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [isOwner, user?.id, project?.id]);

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

  const vote = async (quantity = 1) => {
    if (!isAuthenticated || !user?.id || !project?.id) {
      toast.info("Inicia sesión para votar.");
      return;
    }
    if (quantity < 1) {
      toast.error("No puedes votar menos de un punto.");
      return;
    }
    try {
      await addPoints({ quantity, userId: user.id, projectId: project.id });
      const updated = await findProjectById(id);
      if (updated) {
        setProject(updated);
        navigate(location.pathname, {
          replace: true,
          state: { ...(location.state ?? {}), project: updated },
        });
      }
      toast.success("¡Punto añadido!");
    } catch {
      toast.error("No puedes dar puntos a este proyecto.");
    }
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
        err?.response?.status === 400
          ? "Ya enviaste una solicitud o ya eres miembro."
          : "No se pudo enviar la solicitud.",
      );
    }
  };

  const resolveRequest = async (requestId, operation) => {
    try {
      await handleRequest({ id: requestId, userId: user.id, operation });
      setRequests((prev) => prev.filter((r) => r.id !== requestId));
      toast.success(operation === "ACCEPT" ? "Solicitud aceptada." : "Solicitud rechazada.");
    } catch {
      toast.error("No se pudo procesar la solicitud.");
    }
  };

  const confirmDeleteProject = async () => {
    try {
      await deleteProject(user.id, project.id);
      toast.success("Proyecto eliminado.");
      setDeleteProjectOpen(false);
      navigate("/projects");
    } catch {
      toast.error("No se pudo eliminar el proyecto.");
    }
  };

  const confirmDeletePost = async () => {
    if (!deletingPost) return;
    try {
      await deletePost(user.id, deletingPost.id);
      setPosts((prev) => prev.filter((p) => p.id !== deletingPost.id));
      toast.success("Publicación eliminada.");
    } catch {
      toast.error("No se pudo eliminar la publicación.");
    } finally {
      setDeletingPost(null);
    }
  };

  const refreshPosts = async () => {
    const list = await getPostsByProjectId(project?.id ?? id).catch(() => []);
    setPosts(Array.isArray(list) ? list : []);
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
            <p className="project-banner-tagline">
              {project.projectDescription}
            </p>
          </div>
          <div className="project-banner-actions">
            {isOwner && (
              <button
                type="button"
                className="bell-btn"
                onClick={() => setRequestsOpen(true)}
                aria-label={`Solicitudes de entrada (${requests.length})`}
                title="Solicitudes de entrada"
              >
                🔔
                {requests.length > 0 && (
                  <span className="bell-badge">{requests.length}</span>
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
              onClick={() => {
                setVoteModal(true);
              }}
            >
              ★ Votar
            </button>
            {isAuthenticated && !isOwner && (
              <button type="button" className="btn-pixel" onClick={requestJoin}>
                Solicitar unirse
              </button>
            )}
            {isOwner && (
              <>
                <button
                  type="button"
                  className="btn-pixel"
                  onClick={() => setEditProjectOpen(true)}
                >
                  Editar
                </button>
                <button
                  type="button"
                  className="btn-pixel btn-pixel--danger"
                  onClick={() => setDeleteProjectOpen(true)}
                >
                  Eliminar
                </button>
              </>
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
          <>
            {isOwner && (
              <div className="profile-section-head">
                <h2 className="section-heading">Publicaciones</h2>
                <button
                  type="button"
                  className="btn-pixel"
                  onClick={() => {
                    setEditingPost(null);
                    setPostFormOpen(true);
                  }}
                >
                  + Nueva publicación
                </button>
              </div>
            )}
            <div className="publication-list publication-list--detail">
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
                    canManage={isOwner}
                    onEdit={() => {
                      setEditingPost(p);
                      setPostFormOpen(true);
                    }}
                    onDelete={() => setDeletingPost(p)}
                  />
                ))
              )}
            </div>
          </>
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

      {isOwner && (
        <Modal
          open={requestsOpen}
          onClose={() => setRequestsOpen(false)}
          title="Solicitudes de entrada"
        >
          {requests.length === 0 ? (
            <p className="page-sub">No hay solicitudes pendientes.</p>
          ) : (
            <div className="request-list">
              {requests.map((r) => (
                <article key={r.id} className="request-row">
                  <div className="request-row-info">
                    <span className="request-row-name">{r.userInfo?.name}</span>
                    <span className="request-row-sub">{r.userInfo?.email}</span>
                  </div>
                  <div className="request-row-actions">
                    <button
                      type="button"
                      className="collab-apply"
                      onClick={() => resolveRequest(r.id, "ACCEPT")}
                    >
                      Aceptar
                    </button>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => resolveRequest(r.id, "REJECT")}
                    >
                      Rechazar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Modal>
      )}

      {isOwner && (
        <>
          <ProjectFormModal
            open={editProjectOpen}
            onClose={() => setEditProjectOpen(false)}
            project={project}
            userId={user.id}
            onSaved={(updated) => setProject((p) => ({ ...p, ...updated }))}
          />
          <PostFormModal
            open={postFormOpen}
            onClose={() => setPostFormOpen(false)}
            post={editingPost}
            projectId={project.id}
            userId={user.id}
            onSaved={refreshPosts}
          />
          <ConfirmModal
            open={deleteProjectOpen}
            onClose={() => setDeleteProjectOpen(false)}
            onConfirm={confirmDeleteProject}
            title="Eliminar proyecto"
            message={`¿Seguro que quieres eliminar "${project.projectName}"? Esta acción no se puede deshacer.`}
          />
        </>
      )}

      <ConfirmModal
        open={Boolean(deletingPost)}
        onClose={() => setDeletingPost(null)}
        onConfirm={confirmDeletePost}
        title="Eliminar publicación"
        message={
          deletingPost
            ? `¿Seguro que quieres eliminar "${deletingPost.subject}"?`
            : ""
        }
      />

      <Modal
        open={voteModal}
        onClose={() => setVoteModal(false)}
        title="Votar puntos"
        size="sm"
      >
        <div className="settings-form">
          <p className="page-sub">
            Introduce la cantidad de puntos que quieres votar.
          </p>
          <div className="settings-field">
            <label className="auth-label">Puntos</label>
            <input
              type="number"
              min="1"
              className="auth-input"
              placeholder="1"
              defaultValue={1}
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>
          <div className="settings-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setVoteModal(false)}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="auth-submit"
              disabled={isOwner}
              onClick={() => {
                vote(quantity);
                setVoteModal(false);
              }}
            >
              Votar
            </button>
          </div>
        </div>
      </Modal>
    </main>
  );
}
