import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import PublicationItem from "../components/PublicationItem";
import {
  getPosts,
  searchPosts,
  getRecommendedPosts,
} from "../api/publicationsService";
import { POST_TYPE_LIST } from "../data/constants";
import { useAuth } from "../hooks/useAuth";

const PAGE_SIZE = 12;

export default function Posts() {
  const { t } = useTranslation();

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [hasMore, setHasMore] = useState(true);
  const debounceRef = useRef(null);

  const { isAuthenticated } = useAuth();

  const typeFilters = useMemo(
    () => [
      { id: "all", label: t("postsPage.filters.all") },
      ...POST_TYPE_LIST.map((postType) => ({
        id: postType.id,
        label: t(`postTypes.${postType.id}`, {
          defaultValue: postType.label,
        }),
      })),
    ],
    [t],
  );

  const typeFiltersFinal = useMemo(
    () =>
      isAuthenticated
        ? [
            {
              id: "recommended",
              label: t("postsPage.filters.recommended"),
            },
            ...typeFilters,
          ]
        : typeFilters,
    [isAuthenticated, t, typeFilters],
  );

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

        if (!append) {
          setItems([]);
        }
      } finally {
        setLoading(false);
      }
    },
    [query, typeFilter],
  );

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
    <main className="posts-page">
      <header className="projects-header">
        <div className="projects-header-inner">
          <p className="eyebrow">{t("postsPage.eyebrow")}</p>
          <h1 className="page-title">{t("postsPage.title")}</h1>
        </div>
      </header>

      <section className="filter-bar">
        <div className="filter-bar-inner">
          <input
            type="search"
            placeholder={t("postsPage.search.placeholder")}
            className="filter-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div
            className="filter-chips"
            role="tablist"
            aria-label={t("postsPage.filters.ariaLabel")}
          >
            {typeFiltersFinal.map((postType) => (
              <button
                key={postType.id}
                type="button"
                role="tab"
                aria-selected={typeFilter === postType.id}
                className={`filter-chip${
                  typeFilter === postType.id ? " filter-chip--active" : ""
                }`}
                disabled={loading || Boolean(query.trim())}
                onClick={() => setTypeFilter(postType.id)}
              >
                {postType.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-results">
        <div className="projects-results-meta">
          <span className="pixel-tag">
            {t("postsPage.results.count", { count: items.length })}
          </span>
        </div>

        {error && (
          <div className="empty-state">
            <p className="empty-state-title">{t("postsPage.error.title")}</p>
          </div>
        )}

        {!error && items.length === 0 && !loading ? (
          <div className="empty-state">
            <p className="empty-state-title">{t("postsPage.empty.title")}</p>
            <p className="empty-state-sub">{t("postsPage.empty.subtitle")}</p>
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
            {t("postsPage.loading")}
          </p>
        )}

        {!loading && hasMore && items.length > 0 && (
          <div className="spotlight-footer">
            <button type="button" className="btn-pixel" onClick={loadMore}>
              {t("postsPage.loadMore")}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
