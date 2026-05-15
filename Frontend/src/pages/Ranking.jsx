import { Link } from "react-router-dom";
import StatusChip from "../components/StatusChip";
import { mockProjects } from "../data/mockProjects";

export default function Ranking() {
  const current = [...mockProjects].sort((a, b) => b.weeklyVotes - a.weeklyVotes);
  const historic = [...mockProjects].sort((a, b) => b.followers - a.followers);

  return (
    <main className="ranking-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">Visibilidad comunitaria</p>
          <h1 className="page-title">Ranking semanal</h1>
          <p className="page-sub">
            Cada semana, la comunidad reparte sus puntos entre proyectos abiertos a testing. Aquí
            está el resultado actual y el histórico acumulado.
          </p>
        </div>
      </header>

      <section className="ranking-board">
        <div className="ranking-board-inner">
          <div className="dual-section dual-section--ranking">
            <div className="dual-col">
              <div className="dual-header">
                <p className="eyebrow">Esta semana</p>
                <h2 className="section-heading">Top actual</h2>
              </div>
              <ol className="ranking-list">
                {current.map((p, i) => (
                  <li key={p.id} className="ranking-row ranking-row--full">
                    <span className="ranking-pos">#{String(i + 1).padStart(2, "0")}</span>
                    <div className="ranking-cover">
                      <img src={p.cover} alt={p.title} />
                    </div>
                    <div className="ranking-info">
                      <Link to={`/projects/${p.id}`} className="ranking-title">
                        {p.title}
                      </Link>
                      <span className="ranking-studio">{p.studio}</span>
                      <div className="ranking-status">
                        <StatusChip statusId={p.status} size="sm" />
                      </div>
                    </div>
                    <span className="ranking-votes">★ {p.weeklyVotes}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="dual-col">
              <div className="dual-header">
                <p className="eyebrow">Histórico</p>
                <h2 className="section-heading">Acumulado por seguidores</h2>
              </div>
              <ol className="ranking-list">
                {historic.map((p, i) => (
                  <li key={p.id} className="ranking-row ranking-row--full">
                    <span className="ranking-pos">#{String(i + 1).padStart(2, "0")}</span>
                    <div className="ranking-cover">
                      <img src={p.cover} alt={p.title} />
                    </div>
                    <div className="ranking-info">
                      <Link to={`/projects/${p.id}`} className="ranking-title">
                        {p.title}
                      </Link>
                      <span className="ranking-studio">{p.studio}</span>
                    </div>
                    <span className="ranking-votes ranking-votes--dim">{p.followers} ★</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="ranking-rules">
        <div className="ranking-rules-inner">
          <h2 className="section-heading">Cómo funcionan los puntos</h2>
          <ul className="rules-list">
            <li>Cada semana recibes una bolsa fija de puntos para repartir.</li>
            <li>Solo puedes votar proyectos abiertos a testing —no los tuyos.</li>
            <li>Los puntos se renuevan cada lunes; el ranking prioriza relevancia, no popularidad acumulada.</li>
            <li>Interactuar con un proyecto te devuelve parte de los puntos invertidos.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
