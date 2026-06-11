import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import ProjectCard from "../components/ProjectCard";
import ProjectFormModal from "../components/ProjectFormModal";
import { getProjects, searchProjects } from "../api/projectsService";
import { PROJECT_STATUS_LIST } from "../data/constants";
import { useAuth } from "../hooks/useAuth";

const PAGE_SIZE = 12;

export default function Projects() {
  const { t } = useTranslation();
  const { user, isAuthenticated } = useAuth();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [createOpen, setCreateOpen] = useState(false);

  const debounceRef = useRef(null);

  const statusFilters = useMemo(
    () => [
      {
        id: "all",
        label: t("projectsPage.filters.all"),
      },
      ...PROJECT_STATUS_LIST.map((status) => ({
        id: status.id,
        label: t(`projectStatus.${status.id}`, {
          defaultValue: status.label,
        }),
      })),
    ],
    [t],
  );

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

        if (!append) {
          setItems([]);
        }
      } finally {
        setLoading(false);
      }
    },
    [query, statusFilter],
  );

  // Recarga desde la página 0 cuando cambian filtros o búsqueda con debounce.
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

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
          <p className="eyebrow">{t("projectsPage.eyebrow")}</p>
          <h1 className="page-title">{t("projectsPage.title")}</h1>
        </div>
      </header>

      {isAuthenticated && (
        <div className="create-project">
          <button
            type="button"
            className="btn-pixel"
            onClick={() => setCreateOpen(true)}
          >
            {t("projectsPage.actions.createProject")}
          </button>
        </div>
      )}

      <section className="filter-bar">
        <div className="filter-bar-inner">
          <input
            type="search"
            placeholder={t("projectsPage.search.placeholder")}
            className="filter-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div
            className="filter-chips"
            role="tablist"
            aria-label={t("projectsPage.filters.ariaLabel")}
          >
            {statusFilters.map((status) => (
              <button
                key={status.id}
                type="button"
                role="tab"
                aria-selected={statusFilter === status.id}
                className={`filter-chip${
                  statusFilter === status.id ? " filter-chip--active" : ""
                }`}
                disabled={loading || Boolean(query.trim())}
                onClick={() => setStatusFilter(status.id)}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-results">
        <div className="projects-results-meta">
          <span className="pixel-tag">
            {t("projectsPage.results.count", { count: items.length })}
          </span>
        </div>

        {error && (
          <div className="empty-state">
            <p className="empty-state-title">{t("projectsPage.error.title")}</p>
          </div>
        )}

        {!error && items.length === 0 && !loading ? (
          <div className="empty-state">
            <p className="empty-state-title">{t("projectsPage.empty.title")}</p>
            <p className="empty-state-sub">
              {t("projectsPage.empty.subtitle")}
            </p>
          </div>
        ) : (
          <div className="project-grid">
            {items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {loading && (
          <p className="page-sub" style={{ marginTop: "1rem" }}>
            {t("projectsPage.loading")}
          </p>
        )}

        {!loading && hasMore && items.length > 0 && (
          <div className="spotlight-footer">
            <button type="button" className="btn-pixel" onClick={loadMore}>
              {t("projectsPage.actions.loadMore")}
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
