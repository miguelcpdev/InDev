import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import PublicationItem from "../components/PublicationItem";
import CollabRequestItem from "../components/CollabRequestItem";
import { useFetch } from "../hooks/useFetch";
import { getProjects, getMostRatedProjects } from "../api/projectsService";
import { getPosts } from "../api/publicationsService";
import { SEARCHING_POST_TYPES } from "../data/constants";
import { getLastGames } from "../api/gamesService";
import { useAuth } from "../hooks/useAuth";

const COVERS = [
  "/projectPlaceHolder1.webp",
  "/projectPlaceHolder2.webp",
  "/projectPlaceHolder3.webp",
  "/projectPlaceHolder4.webp",
  "/projectPlaceHolder5.webp",
];
const COVERS_SMALL = [
  "/projectPlaceHolder1-small.webp",
  "/projectPlaceHolder2-small.webp",
  "/projectPlaceHolder3-small.webp",
  "/projectPlaceHolder4-small.webp",
  "/projectPlaceHolder5-small.webp",
];
const PLACEHOLDER_COVER = COVERS[Math.floor(Math.random() * COVERS.length)];
const PLACEHOLDER_COVER_SMALL =
  COVERS_SMALL[Math.floor(Math.random() * COVERS_SMALL.length)];
async function loadHome() {
  const [projects, games, ranked, posts] = await Promise.all([
    getProjects({ page: 0, limit: 12 }).catch(() => []),
    getLastGames().catch(() => []),
    getMostRatedProjects().catch(() => []),
    getPosts({ page: 0, limit: 20 }).catch(() => []),
  ]);
  return { projects, games, ranked, posts };
}

export default function Home() {
  const { data, loading } = useFetch(loadHome, []);
  const { isAuthenticated } = useAuth();
  const projects = data?.projects ?? [];
  const games = data?.games ?? [];
  const ranked = data?.ranked ?? [];
  const posts = data?.posts ?? [];
  const spotlight = projects.slice(0, 6);
  const trending = ranked.slice(0, 5);
  const recentDevlogs = posts.slice(0, 5);
  const openCollabs = posts
    .filter((p) => SEARCHING_POST_TYPES.includes(p.postType))
    .slice(0, 3);

  return (
    <main className="home">
      {/* 1. HERO */}
      <section className="hero">
        <div className="hero-bg">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/homeBackground-small.webp"
            />
            <img src="/homeBackground.webp" alt="" className="hero-img" />
          </picture>
          <div className="hero-overlay" />
          <div className="hero-scanlines" aria-hidden="true" />
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">
            Plataforma social · Indie en desarrollo
          </p>
          <h1 className="hero-h1">
            <span className="hero-line">In</span>
            <span className="hero-line">Dev</span>
          </h1>
          <p className="hero-sub">
            Descubre, sigue y participa en videojuegos indie mientras se crean.
            Devlogs, hitos y llamadas de colaboración —todo girando alrededor
            del proyecto, no del feed.
          </p>
          <div className="hero-actions">
            <Link to="/projects" className="hero-cta hero-cta--primary">
              Explorar proyectos →
            </Link>
            {!isAuthenticated && (
              <Link to="/register" className="hero-cta">
                Crear cuenta ↗
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. PILARES */}
      <section className="pillars-section">
        <div className="pillars-header">
          <p className="eyebrow">Cómo funciona InDev</p>
          <h2 className="section-heading">Cuatro pilares, un solo espacio</h2>
        </div>
        <div className="pillars-grid">
          <article className="pillar-card">
            <span className="pillar-index">01</span>
            <h3 className="pillar-title">Descubrimiento continuo</h3>
            <p className="pillar-text">
              Sigue proyectos desde su prototipo. Estado de desarrollo y un
              ranking por puntos te ayudan a encontrar lo nuevo sin ahogarte en
              feeds genéricos.
            </p>
          </article>
          <article className="pillar-card">
            <span className="pillar-index">02</span>
            <h3 className="pillar-title">Publicaciones tipadas</h3>
            <p className="pillar-text">
              Novedades, lanzamientos o llamadas de ayuda. Cada publicación está
              clasificada y vinculada al proyecto al que pertenece.
            </p>
          </article>
          <article className="pillar-card">
            <span className="pillar-index">03</span>
            <h3 className="pillar-title">Interacción contextual</h3>
            <p className="pillar-text">
              Feedback estructurado en torno a hitos reales del desarrollo. Nada
              de métricas vanidosas: prioridad a la conversación útil.
            </p>
          </article>
          <article className="pillar-card">
            <span className="pillar-index">04</span>
            <h3 className="pillar-title">Postulación a equipos</h3>
            <p className="pillar-text">
              Programadores, artistas, músicos o testers responden a solicitudes
              abiertas y se integran a proyectos vivos.
            </p>
          </article>
        </div>
      </section>

      {/* 3. TIRA HORIZONTAL DE PORTADAS */}
      {games.length > 0 && (
        <div className="covers-strip" aria-label="Proyectos activos">
          <div className="covers-track">
            {[...games, ...games].map((g, i) => (
              <div className="cover-wrapper" key={i}>
                <img
                  src={
                    g.background_image ||
                    COVERS[Math.floor(Math.random() * COVERS.length)]
                  }
                  alt={g.name}
                  className="cover-item"
                />
                <div className="cover-overlay">{g.name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PROYECTOS EN FOCO */}
      <section className="spotlight-section">
        <div className="spotlight-header">
          <p className="spotlight-counter">
            {projects.length} proyectos abiertos
          </p>
          <p className="spotlight-label">Proyectos en foco</p>
        </div>
        {loading ? (
          <p className="page-sub">Cargando proyectos…</p>
        ) : spotlight.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-title">
              Todavía no hay proyectos publicados.
            </p>
          </div>
        ) : (
          <div className="project-grid">
            {spotlight.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
        <div className="spotlight-footer">
          <Link to="/projects" className="text-link">
            Ver todos los proyectos →
          </Link>
        </div>
      </section>

      {/* 5. RANKING + DEVLOGS */}
      <section className="dual-section">
        <div className="dual-col">
          <div className="dual-header">
            <p className="eyebrow">Top por puntos</p>
            <h2 className="section-heading">Proyectos más votados</h2>
          </div>
          {trending.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">
                Aún no hay proyectos en ranking.
              </p>
            </div>
          ) : (
            trending.map((p, i) => (
              <ol className="ranking-list" reversed={false}>
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  state={{ project: p }}
                  className="ranking-row"
                >
                  <span className="ranking-pos">
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="ranking-cover">
                    <picture>
                      <source
                        media="(max-width: 768px)"
                        srcSet={p.projectImageUrl || PLACEHOLDER_COVER_SMALL}
                      />
                      <img
                        src={p.projectImageUrl || PLACEHOLDER_COVER}
                        alt={p.projectName}
                      />
                    </picture>
                  </div>
                  <div className="ranking-info">
                    <p
                      to={`/projects/${p.id}`}
                      state={{ project: p }}
                      className="ranking-title"
                    >
                      {p.projectName}
                    </p>
                    <span className="ranking-studio">{p.owner}</span>
                  </div>
                  <span className="ranking-votes">★ {p.points ?? 0}</span>
                </Link>
              </ol>
            ))
          )}
          <Link to="/ranking" className="text-link">
            Ver ranking completo →
          </Link>
        </div>

        <div className="dual-col">
          <div className="dual-header">
            <p className="eyebrow">Actualidad</p>
            <h2 className="section-heading">Publicaciones recientes</h2>
          </div>
          {recentDevlogs.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">Aún no hay publicaciones.</p>
            </div>
          ) : (
            recentDevlogs.map((pub) => (
              <div className="publication-list">
                <PublicationItem
                  key={pub.id}
                  publication={pub}
                  projectId={pub.projectInfo?.projectId}
                />
              </div>
            ))
          )}
          <Link to="/posts" className="text-link">
            Ver publicaciones →
          </Link>
        </div>
      </section>

      {/* 6. FEATURE */}
      <section className="feature-section">
        <div className="feature-img-wrap">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/background1-small.webp"
            />
            <img src="/background1.webp" alt="" />
          </picture>
          <div className="feature-overlay" />
        </div>
        <div className="feature-caption">
          <h2 className="feature-heading">
            Talento +<br />
            proyectos vivos
          </h2>
          <p>
            ¿Animas, compones, modelas o testeas? Los equipos publican sus
            necesidades concretas y tú decides en qué historia quieres entrar.
          </p>
          <Link to="/projects" className="hero-cta">
            Ver llamadas abiertas →
          </Link>
        </div>
      </section>

      {/* 7. COLABORACIONES ABIERTAS */}
      <section className="collab-section">
        <div className="collab-header">
          <h2 className="section-heading">Llamadas abiertas</h2>
          <Link to="/projects" className="text-link">
            Todas las publicaciones →
          </Link>
        </div>
        {openCollabs.length === 0 ? (
          <p className="page-sub">
            No hay llamadas de colaboración activas ahora mismo.
          </p>
        ) : (
          <div className="collab-grid">
            {openCollabs.map((req) => (
              <CollabRequestItem key={req.id} request={req} />
            ))}
          </div>
        )}
      </section>

      {/* 8. FOOTER HERO */}
      <section className="footer-hero">
        <picture>
          <source media="(max-width: 768px)" srcSet="/background2-small.webp" />
          <img src="/background2.webp" alt="" className="footer-hero-img" />
        </picture>
        <div className="footer-hero-overlay" />
        <div className="footer-hero-content">
          <p className="footer-hero-text">Press start.</p>
          <p className="footer-hero-sub">Únete a InDev. Go Indie.</p>
          {isAuthenticated ? (
            <Link to="/profile" className="btn-ghost">
              Ver perfil ↗
            </Link>
          ) : (
            <Link to="/register" className="btn-ghost">
              Crear cuenta ↗
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
