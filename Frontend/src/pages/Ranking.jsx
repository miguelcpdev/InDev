import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import StatusChip from "../components/StatusChip";
import { useFetch } from "../hooks/useFetch";
import { getMostRatedProjects, getProjects } from "../api/projectsService";

const COVERS = [
  "/projectPlaceHolder1.webp",
  "/projectPlaceHolder2.webp",
  "/projectPlaceHolder3.webp",
  "/projectPlaceHolder4.webp",
  "/projectPlaceHolder5.webp",
];

async function loadRanking() {
  const ranked = getMostRatedProjects().catch(() => []);

  return ranked;
}

async function loadRecent() {
  const recent = getProjects({ page: 0, limit: 10 }).catch(() => []);

  return recent;
}

export default function Ranking() {
  const { t } = useTranslation();

  // Dejalo asi, el ranking carga mas rapido porque esta cacheado mientras
  // que el recientes tarda un poco mas en cargar
  const { data: rankedData, loading: rankedLoading } = useFetch(
    loadRanking,
    [],
  );

  const { data: recentData, loading: recentLoading } = useFetch(loadRecent, []);

  const ranked = rankedData ?? [];
  const recent = recentData ?? [];

  return (
    <main className="ranking-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">{t("rankingPage.hero.eyebrow")}</p>
          <h1 className="page-title">{t("rankingPage.hero.title")}</h1>
        </div>
      </header>

      <section className="ranking-board">
        <div className="ranking-board-inner">
          {rankedLoading ? (
            <p className="page-sub">{t("rankingPage.loading.ranking")}</p>
          ) : (
            <div className="dual-section dual-section--ranking">
              <div className="dual-col">
                <div className="dual-header">
                  <p className="eyebrow">
                    {t("rankingPage.sections.top.eyebrow")}
                  </p>
                  <h2 className="section-heading">
                    {t("rankingPage.sections.top.title")}
                  </h2>
                </div>

                <ol className="ranking-list">
                  {ranked.map((project, index) => (
                    <Link
                      key={project.id}
                      to={`/projects/${project.id}`}
                      state={{ project }}
                      className="ranking-row ranking-row--full"
                    >
                      <span className="ranking-pos">
                        #{String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="ranking-cover">
                        <img
                          src={
                            project.projectImageUrl ||
                            COVERS[Math.floor(Math.random() * COVERS.length)]
                          }
                          alt={project.projectName}
                        />
                      </div>

                      <div className="ranking-info">
                        <p className="ranking-title">{project.projectName}</p>

                        <span className="ranking-studio">{project.owner}</span>

                        <div className="ranking-status">
                          <StatusChip
                            statusId={project.projectStatus}
                            size="sm"
                          />
                        </div>
                      </div>

                      <span className="ranking-votes">
                        ★ {project.points ?? 0}
                      </span>
                    </Link>
                  ))}
                </ol>
              </div>

              {recentLoading ? (
                <p className="page-sub">{t("rankingPage.loading.recent")}</p>
              ) : (
                <div className="dual-col">
                  <div className="dual-header">
                    <p className="eyebrow">
                      {t("rankingPage.sections.recent.eyebrow")}
                    </p>
                    <h2 className="section-heading">
                      {t("rankingPage.sections.recent.title")}
                    </h2>
                  </div>

                  <ol className="ranking-list">
                    {recent.map((project, index) => (
                      <Link
                        key={project.id}
                        to={`/projects/${project.id}`}
                        state={{ project }}
                        className="ranking-row ranking-row--full"
                      >
                        <span className="ranking-pos">
                          #{String(index + 1).padStart(2, "0")}
                        </span>

                        <div className="ranking-cover">
                          <img
                            src={
                              project.projectImageUrl ||
                              COVERS[Math.floor(Math.random() * COVERS.length)]
                            }
                            alt={project.projectName}
                          />
                        </div>

                        <div className="ranking-info">
                          <p className="ranking-title">{project.projectName}</p>

                          <span className="ranking-studio">
                            {project.owner}
                          </span>
                        </div>

                        <span className="ranking-votes ranking-votes--dim">
                          {project.points ?? 0} ★
                        </span>
                      </Link>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <section className="ranking-rules">
        <div className="ranking-rules-inner">
          <h2 className="section-heading">{t("rankingPage.rules.title")}</h2>

          <ul className="rules-list">
            <li>{t("rankingPage.rules.1")}</li>
            <li>{t("rankingPage.rules.2")}</li>
            <li>{t("rankingPage.rules.3")}</li>
            <li>{t("rankingPage.rules.4")}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
