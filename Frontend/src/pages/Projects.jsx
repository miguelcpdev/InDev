import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectFormModal from "../components/ProjectFormModal";
import { getProjects, searchProjects } from "../api/projectsService";
import { PROJECT_STATUS_LIST } from "../data/constants";
import { useAuth } from "../hooks/useAuth";

const PAGE_SIZE = 12;

const STATUS_FILTERS = [
  { id: "all", label: "Todos" },
  ...PROJECT_STATUS_LIST.map((s) => ({ id: s.id, label: s.label })),
];

export default function Projects() {
  const { user, isAuthenticated } = useAuth();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const debounceRef = useRef(null);
  const [createOpen, setCreateOpen] = useState(false);

  const fetchPage = useCallback(
    async (pageToLoad, { append }) => {
      setLoading(true);
      setError(null);
      try {
        const q = query.trim();
        let result;
        if (q) {
          result = await searchProjects({
            page: pageToLoad,
            limit: PAGE_SIZE,
            userInput: q,
          });
        } else {
          result = await getProjects({
            page: pageToLoad,
            limit: PAGE_SIZE,
            projectStatus: statusFilter === "all" ? undefined : statusFilter,
          });
        }
        const list = Array.isArray(result) ? result : [];
        setHasMore(list.length === PAGE_SIZE);
        setItems((prev) => (append ? [...prev, ...list] : list));
      } catch (err) {
        setError(err);
        if (!append) setItems([]);
      } finally {
        setLoading(false);
      }
    },
    [query, statusFilter],
  );

  // Recarga desde la página 0 cuando cambian filtros o búsqueda (con debounce).
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPage(0);
      fetchPage(0, { append: false });
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [fetchPage]);

  const loadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchPage(next, { append: true });
  };

  return (
    <main className="projects-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">Descubrimiento</p>
          <h1 className="page-title">Proyectos indie en desarrollo</h1>
        </div>
      </header>
      {isAuthenticated && (
        <div className="create-project">
          <button
            type="button"
            className="btn-pixel"
            onClick={() => setCreateOpen(true)}
          >
            + Crear proyecto
          </button>
        </div>
      )}

      <section className="filter-bar">
        <div className="filter-bar-inner">
          <input
            type="search"
            placeholder="Buscar por nombre o descripción…"
            className="filter-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div
            className="filter-chips"
            role="tablist"
            aria-label="Estado del proyecto"
          >
            {STATUS_FILTERS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === s.id}
                className={`filter-chip${statusFilter === s.id ? " filter-chip--active" : ""}`}
                disabled={loading || Boolean(query.trim())}
                onClick={() => setStatusFilter(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-results">
        <div className="projects-results-meta">
          <span className="pixel-tag">{items.length} resultados</span>
        </div>

        {error && (
          <div className="empty-state">
            <p className="empty-state-title">
              No se pudieron cargar los proyectos.
            </p>
          </div>
        )}

        {!error && items.length === 0 && !loading ? (
          <div className="empty-state">
            <p className="empty-state-title">
              No hay proyectos con esos filtros.
            </p>
            <p className="empty-state-sub">
              Prueba a ampliar el estado o limpiar la búsqueda.
            </p>
          </div>
        ) : (
          <div className="project-grid">
            {items.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}

        {loading && (
          <p className="page-sub" style={{ marginTop: "1rem" }}>
            Cargando…
          </p>
        )}

        {!loading && hasMore && items.length > 0 && (
          <div className="spotlight-footer">
            <button type="button" className="btn-pixel" onClick={loadMore}>
              Cargar más
            </button>
          </div>
        )}
      </section>
      <ProjectFormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        userId={user?.id}
        onSaved={(created) => setItems((prev) => [created, ...prev])}
      />
    </main>
  );
}
