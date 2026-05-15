import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CollabRequestItem from "../components/CollabRequestItem";
import PublicationItem from "../components/PublicationItem";
import StatusChip from "../components/StatusChip";
import {
  getCollabRequestsForProject,
  getProjectById,
  getPublicationsForProject,
} from "../data/mockProjects";

const TABS = [
  { id: "devlogs", label: "Publicaciones" },
  { id: "collab", label: "Colaboración" },
  { id: "team", label: "Equipo" },
  { id: "about", label: "Sobre el proyecto" },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const [tab, setTab] = useState("devlogs");
  const [following, setFollowing] = useState(false);

  const project = useMemo(() => getProjectById(id), [id]);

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

  const publications = getPublicationsForProject(project.id);
  const collabs = getCollabRequestsForProject(project.id);

  return (
    <main className="project-detail">
      {/* ── Banner ── */}
      <header className="project-banner">
        <div className="project-banner-bg">
          <img src={project.cover} alt="" />
          <div className="project-banner-overlay" />
        </div>
        <div className="project-banner-content">
          <div className="project-banner-cover">
            <img src={project.cover} alt={project.title} />
          </div>
          <div className="project-banner-info">
            <div className="project-banner-meta">
              <StatusChip statusId={project.status} />
              <span className="pixel-tag">{project.studio}</span>
            </div>
            <h1 className="project-banner-title">{project.title}</h1>
            <p className="project-banner-tagline">{project.tagline}</p>
            <div className="project-banner-tags">
              {project.tags.map((t) => (
                <span key={t} className="project-tag">
                  #{t}
                </span>
              ))}
            </div>
          </div>
          <div className="project-banner-actions">
            <button
              type="button"
              className={`btn-pixel${following ? " btn-pixel--active" : ""}`}
              onClick={() => setFollowing((v) => !v)}>
              {following ? "Siguiendo ✓" : "Seguir +"}
            </button>
            <button type="button" className="btn-pixel btn-pixel--vote">
              ★ Votar
            </button>
          </div>
        </div>
      </header>

      {/* ── Stats bar ── */}
      <div className="project-stats-bar">
        <div className="project-stats-inner">
          <div className="profile-stat">
            <span className="profile-stat-value">★ {project.weeklyVotes}</span>
            <span className="profile-stat-label">Votos esta semana</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{project.followers}</span>
            <span className="profile-stat-label">Seguidores</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{publications.length}</span>
            <span className="profile-stat-label">Publicaciones</span>
          </div>
          <div className="profile-stat-sep" aria-hidden="true" />
          <div className="profile-stat">
            <span className="profile-stat-value">{collabs.length}</span>
            <span className="profile-stat-label">Llamadas activas</span>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <nav className="project-tabs" aria-label="Secciones del proyecto">
        <div className="project-tabs-inner">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`project-tab${tab === t.id ? " project-tab--active" : ""}`}
              onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Contenido por tab ── */}
      <section className="project-tab-content">
        {tab === "devlogs" && (
          <div className="publication-list publication-list--detail">
            {publications.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">Aún no hay publicaciones.</p>
                <p className="empty-state-sub">El equipo todavía está preparando su primer devlog.</p>
              </div>
            ) : (
              publications.map((p) => <PublicationItem key={p.id} publication={p} showProject={false} />)
            )}
          </div>
        )}

        {tab === "collab" && (
          <div className="collab-grid">
            {collabs.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state-title">No hay llamadas abiertas.</p>
                <p className="empty-state-sub">Sigue el proyecto para enterarte cuando publiquen una.</p>
              </div>
            ) : (
              collabs.map((c) => <CollabRequestItem key={c.id} request={c} showProject={false} />)
            )}
          </div>
        )}

        {tab === "team" && (
          <div className="team-grid">
            {project.team.map((member, i) => (
              <article key={i} className="team-card">
                <div className="team-avatar">
                  <span>{member.name[0]}</span>
                </div>
                <div className="team-card-body">
                  <p className="team-name">{member.name}</p>
                  <p className="team-role">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "about" && (
          <article className="about-block">
            <p>
              <strong className="about-strong">{project.title}</strong> es un proyecto independiente
              actualmente en fase{" "}
              <span className="about-strong">{project.status.replace(/_/g, " ")}</span>. El equipo
              publica devlogs, hitos y solicitudes de colaboración de forma regular para construir
              la comunidad alrededor del proceso creativo.
            </p>
            <p>
              Síguelo para recibir cada nueva publicación y, si tienes puntos semanales disponibles,
              úsalos para impulsar su visibilidad en el ranking.
            </p>
            <dl className="about-facts">
              <div className="about-fact">
                <dt>Estudio</dt>
                <dd>{project.studio}</dd>
              </div>
              <div className="about-fact">
                <dt>Etiquetas</dt>
                <dd>{project.tags.join(", ")}</dd>
              </div>
              <div className="about-fact">
                <dt>Activo desde</dt>
                <dd>{project.createdAt}</dd>
              </div>
            </dl>
          </article>
        )}
      </section>
    </main>
  );
}
