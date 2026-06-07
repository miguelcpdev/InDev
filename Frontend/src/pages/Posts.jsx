import { useCallback, useEffect, useRef, useState } from "react";
import PublicationItem from "../components/PublicationItem";
import {
  getPosts,
  searchPosts,
  getRecommendedPosts,
} from "../api/publicationsService";
import { POST_TYPE_LIST } from "../data/constants";
import { useAuth } from "../hooks/useAuth";
const PAGE_SIZE = 12;

const TYPE_FILTERS = [
  { id: "all", label: "Todos" },

  ...POST_TYPE_LIST.map((t) => ({ id: t.id, label: t.label })),
];

export default function Posts() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const debounceRef = useRef(null);
  const { isAuthenticated } = useAuth();
  const TYPE_FILTERS_FINAL = isAuthenticated
    ? [{ id: "recommended", label: "Recomendados" }, ...TYPE_FILTERS]
    : TYPE_FILTERS;
  const fetchPage = useCallback(
    async (pageToLoad, { append }) => {
      setLoading(true);
      setError(null);

      try {
        const q = query.trim();
        let result;
        if (typeFilter === "recommended") {
          result = await getRecommendedPosts({
            page: pageToLoad,
            limit: PAGE_SIZE,
          });
        } else if (q) {
          result = await searchPosts({
            page: pageToLoad,
            limit: PAGE_SIZE,
            userInput: q,
          });
        } else {
          result = await getPosts({
            page: pageToLoad,
            limit: PAGE_SIZE,
            postType: typeFilter === "all" ? undefined : typeFilter,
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
    [query, typeFilter],
  );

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
    <main className="posts-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">Actualidad</p>
          <h1 className="page-title">Publicaciones recientes</h1>
        </div>
      </header>

      <section className="filter-bar">
        <div className="filter-bar-inner">
          <input
            type="search"
            placeholder="Buscar por título o contenido…"
            className="filter-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div
            className="filter-chips"
            role="tablist"
            aria-label="Tipo de publicación"
          >
            {TYPE_FILTERS_FINAL.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={typeFilter === t.id}
                className={`filter-chip${typeFilter === t.id ? " filter-chip--active" : ""}`}
                disabled={loading || Boolean(query.trim())}
                onClick={() => setTypeFilter(t.id)}
              >
                {t.label}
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
              No se pudieron cargar las publicaciones.
            </p>
          </div>
        )}

        {!error && items.length === 0 && !loading ? (
          <div className="empty-state">
            <p className="empty-state-title">
              No hay publicaciones con esos filtros.
            </p>
            <p className="empty-state-sub">
              Prueba a ampliar el tipo o limpiar la búsqueda.
            </p>
          </div>
        ) : (
          <div className="publication-list publication-list--detail">
            {items.map((pub) => (
              <PublicationItem
                key={pub.id}
                publication={pub}
                showProject={true}
                projectId={pub.projectInfo?.projectId}
              />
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
    </main>
  );
}
