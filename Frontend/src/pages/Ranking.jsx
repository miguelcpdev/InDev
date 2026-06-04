import { Link } from "react-router-dom";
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
  //Dejalo asi, el ranking carga mas rapidoo porque esta cacheado mientras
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
          <p className="eyebrow">Visibilidad comunitaria</p>
          <h1 className="page-title">Ranking</h1>
          <p className="page-sub">
            La comunidad reparte sus puntos entre los proyectos abiertos. Aquí
            están los más votados y los últimos en llegar.
          </p>
        </div>
      </header>

      <section className="ranking-board">
        <div className="ranking-board-inner">
          {rankedLoading ? (
            <p className="page-sub">Cargando ranking…</p>
          ) : (
            <div className="dual-section dual-section--ranking">
              <div className="dual-col">
                <div className="dual-header">
                  <p className="eyebrow">Top global</p>
                  <h2 className="section-heading">Más votados</h2>
                </div>
                <ol className="ranking-list">
                  {ranked.map((p, i) => (
                    <Link
                      key={p.id}
                      ink
                      to={`/projects/${p.id}`}
                      state={{ project: p }}
                      className="ranking-row ranking-row--full"
                    >
                      <span className="ranking-pos">
                        #{String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="ranking-cover">
                        <img
                          src={
                            p.projectImageUrl ||
                            COVERS[Math.floor(Math.random() * COVERS.length)]
                          }
                          alt={p.projectName}
                        />
                      </div>
                      <div className="ranking-info">
                        <Link
                          to={`/projects/${p.id}`}
                          state={{ project: p }}
                          className="ranking-title"
                        >
                          {p.projectName}
                        </Link>
                        <span className="ranking-studio">{p.owner}</span>
                        <div className="ranking-status">
                          <StatusChip statusId={p.projectStatus} size="sm" />
                        </div>
                      </div>
                      <span className="ranking-votes">★ {p.points ?? 0}</span>
                    </Link>
                  ))}
                </ol>
              </div>
              {recentLoading ? (
                <p className="page-sub">Cargando recientes...</p>
              ) : (
                <div className="dual-col">
                  <div className="dual-header">
                    <p className="eyebrow">Novedades</p>
                    <h2 className="section-heading">Últimos proyectos</h2>
                  </div>
                  <ol className="ranking-list">
                    {recent.map((p, i) => (
                      <Link
                        key={p.id}
                        ink
                        to={`/projects/${p.id}`}
                        state={{ project: p }}
                        className="ranking-row ranking-row--full"
                      >
                        <span className="ranking-pos">
                          #{String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="ranking-cover">
                          <img
                            src={
                              p.projectImageUrl ||
                              COVERS[Math.floor(Math.random() * COVERS.length)]
                            }
                            alt={p.projectName}
                          />
                        </div>
                        <div className="ranking-info">
                          <Link
                            to={`/projects/${p.id}`}
                            state={{ project: p }}
                            className="ranking-title"
                          >
                            {p.projectName}
                          </Link>
                          <span className="ranking-studio">{p.owner}</span>
                        </div>
                        <span className="ranking-votes ranking-votes--dim">
                          {p.points ?? 0} ★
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
          <h2 className="section-heading">Cómo funcionan los puntos</h2>
          <ul className="rules-list">
            <li>
              Los usuarios reparten puntos entre los proyectos de la comunidad.
            </li>
            <li>No puedes dar puntos a tus propios proyectos.</li>
            <li>
              El ranking ordena los proyectos por el total de puntos acumulados.
            </li>
            <li>Cuantos más puntos, más visibilidad gana el proyecto.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
