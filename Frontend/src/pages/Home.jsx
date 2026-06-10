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
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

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
          <p className="hero-eyebrow">{t("home.hero.eyebrow")}</p>

          <h1 className="hero-h1">
            <span className="hero-line">{t("home.hero.title1")}</span>
            <span className="hero-line">{t("home.hero.title2")}</span>
          </h1>

          <p className="hero-sub">{t("home.hero.subtitle")}</p>

          <div className="hero-actions">
            <Link to="/projects" className="hero-cta hero-cta--primary">
              {t("home.hero.explore")}
            </Link>

            {!isAuthenticated && (
              <Link to="/register" className="hero-cta">
                {t("home.hero.register")}
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 2. PILARES */}
      <section className="pillars-section">
        <div className="pillars-header">
          <p className="eyebrow">{t("home.pillars.eyebrow")}</p>
          <h2 className="section-heading">{t("home.pillars.title")}</h2>
        </div>

        <div className="pillars-grid">
          <article className="pillar-card">
            <span className="pillar-index">01</span>
            <h3 className="pillar-title">{t("home.pillars.1.title")}</h3>
            <p className="pillar-text">{t("home.pillars.1.text")}</p>
          </article>

          <article className="pillar-card">
            <span className="pillar-index">02</span>
            <h3 className="pillar-title">{t("home.pillars.2.title")}</h3>
            <p className="pillar-text">{t("home.pillars.2.text")}</p>
          </article>

          <article className="pillar-card">
            <span className="pillar-index">03</span>
            <h3 className="pillar-title">{t("home.pillars.3.title")}</h3>
            <p className="pillar-text">{t("home.pillars.3.text")}</p>
          </article>

          <article className="pillar-card">
            <span className="pillar-index">04</span>
            <h3 className="pillar-title">{t("home.pillars.4.title")}</h3>
            <p className="pillar-text">{t("home.pillars.4.text")}</p>
          </article>
        </div>
      </section>

      {/* 3. TIRA HORIZONTAL DE PORTADAS */}
      {games.length > 0 && (
        <div className="covers-strip" aria-label={t("home.covers.ariaLabel")}>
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
            {t("home.spotlight.count", { count: projects.length })}
          </p>

          <p className="spotlight-label">{t("home.spotlight.label")}</p>
        </div>

        {loading ? (
          <p className="page-sub">{t("common.loadingProjects")}</p>
        ) : spotlight.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-title">{t("home.spotlight.empty")}</p>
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
            {t("home.spotlight.viewAll")}
          </Link>
        </div>
      </section>

      {/* 5. RANKING + DEVLOGS */}
      <section className="dual-section">
        <div className="dual-col">
          <div className="dual-header">
            <p className="eyebrow">{t("home.ranking.eyebrow")}</p>
            <h2 className="section-heading">{t("home.ranking.title")}</h2>
          </div>

          {trending.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">{t("home.ranking.empty")}</p>
            </div>
          ) : (
            trending.map((p, i) => (
              <ol className="ranking-list" reversed={false} key={p.id}>
                <Link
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
                    <p className="ranking-title">{p.projectName}</p>
                    <span className="ranking-studio">{p.owner}</span>
                  </div>

                  <span className="ranking-votes">★ {p.points ?? 0}</span>
                </Link>
              </ol>
            ))
          )}

          <Link to="/ranking" className="text-link">
            {t("home.ranking.viewAll")}
          </Link>
        </div>

        <div className="dual-col">
          <div className="dual-header">
            <p className="eyebrow">{t("home.posts.eyebrow")}</p>
            <h2 className="section-heading">{t("home.posts.title")}</h2>
          </div>

          {recentDevlogs.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">{t("home.posts.empty")}</p>
            </div>
          ) : (
            recentDevlogs.map((pub) => (
              <div className="publication-list" key={pub.id}>
                <PublicationItem
                  publication={pub}
                  projectId={pub.projectInfo?.projectId}
                />
              </div>
            ))
          )}

          <Link to="/posts" className="text-link">
            {t("home.posts.viewAll")}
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
          <h2 className="feature-heading">{t("home.feature.title")}</h2>

          <p>{t("home.feature.text")}</p>

          <Link to="/projects" className="hero-cta">
            {t("home.feature.cta")}
          </Link>
        </div>
      </section>

      {/* 7. COLABORACIONES ABIERTAS */}
      <section className="collab-section">
        <div className="collab-header">
          <h2 className="section-heading">{t("home.collab.title")}</h2>

          <Link to="/projects" className="text-link">
            {t("home.collab.viewAll")}
          </Link>
        </div>

        {openCollabs.length === 0 ? (
          <p className="page-sub">{t("home.collab.empty")}</p>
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
          <p className="footer-hero-text">{t("home.footer.pressStart")}</p>
          <p className="footer-hero-sub">{t("home.footer.subtitle")}</p>

          {isAuthenticated ? (
            <Link to="/profile" className="btn-ghost">
              {t("home.footer.profile")}
            </Link>
          ) : (
            <Link to="/register" className="btn-ghost">
              {t("home.footer.register")}
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
