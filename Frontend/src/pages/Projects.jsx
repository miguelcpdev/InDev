import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { PROJECT_STATUS, mockProjects } from "../data/mockProjects";

const SORT_OPTIONS = [
  { id: "trending", label: "Top semanal" },
  { id: "recent", label: "Recientes" },
  { id: "followers", label: "Más seguidos" },
];

const STATUS_FILTERS = [
  { id: "all", label: "Todos" },
  ...Object.values(PROJECT_STATUS).map((s) => ({ id: s.id, label: s.label })),
];

export default function Projects() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sort, setSort] = useState("trending");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = mockProjects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.studio.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
    if (sort === "trending") list = list.sort((a, b) => b.weeklyVotes - a.weeklyVotes);
    if (sort === "recent") list = list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "followers") list = list.sort((a, b) => b.followers - a.followers);
    return list;
  }, [query, statusFilter, sort]);

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">Descubrimiento</p>
          <h1 className="page-title">Proyectos indie en desarrollo</h1>
          <p className="page-sub">
            Filtra por estado, etiqueta o palabra clave. Cada proyecto vive aquí mientras se cocina.
          </p>
        </div>
      </header>

      <section className="filter-bar">
        <div className="filter-bar-inner">
          <input
            type="search"
            placeholder="Buscar por título, estudio o tag…"
            className="filter-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className="filter-chips" role="tablist" aria-label="Estado del proyecto">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === s.id}
                className={`filter-chip${statusFilter === s.id ? " filter-chip--active" : ""}`}
                onClick={() => setStatusFilter(s.id)}>
                {s.label}
              </button>
            ))}
          </div>

          <div className="filter-sort">
            <label className="filter-sort-label" htmlFor="sort">
              Orden
            </label>
            <select
              id="sort"
              className="filter-sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="projects-results">
        <div className="projects-results-meta">
          <span className="pixel-tag">{visible.length} resultados</span>
        </div>
        {visible.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-title">No hay proyectos con esos filtros.</p>
            <p className="empty-state-sub">Prueba a ampliar el estado o limpiar la búsqueda.</p>
          </div>
        ) : (
          <div className="project-grid">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
