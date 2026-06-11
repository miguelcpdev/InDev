import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { deletePost, getPosts } from "../api/publicationsService";
import { getPostTypeMeta } from "../data/constants";
import { formatDate } from "../utils/formatDate";
import { useAuth } from "../hooks/useAuth";
import PostFormModal from "../components/PostFormModal";
import { useToast } from "../hooks/useToast";

// No existe endpoint "get post by id"; si llegamos por URL directa
// escaneamos el feed público hasta encontrarlo (espejo de findProjectById).
async function findPostById(id) {
  for (let page = 0; page < 5; page += 1) {
    const list = await getPosts({ page, limit: 50 }).catch(() => []);
    const found = list.find((p) => String(p.id) === String(id));
    if (found) return found;
    if (list.length < 50) break;
  }

  return null;
}

export default function PostDetail() {
  const { t } = useTranslation();

  const { id } = useParams();
  const location = useLocation();
  const statePost = location.state?.post ?? null;

  const [fetched, setFetched] = useState(null);
  const [loading, setLoading] = useState(!statePost);
  const [post, setPost] = useState(statePost ?? null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [postOpen, setPostOpen] = useState(false);

  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user } = useAuth();

  const canManage = post?.projectInfo?.members?.includes(user?.id) ?? false;

  const openViewer = (index) => {
    setActiveIndex(index);
    setViewerOpen(true);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const closeViewer = () => setViewerOpen(false);

  const files = post?.attachedFiles ?? [];

  const next = () => setActiveIndex((i) => (i + 1) % files.length);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + files.length) % files.length);

  useEffect(() => {
    if (statePost) {
      setPost(statePost);
      return;
    }

    let alive = true;

    (async () => {
      setLoading(true);
      const found = await findPostById(id);

      if (alive) {
        setFetched(found);
        setPost(found);
        setLoading(false);
      }
    })();

    return () => {
      alive = false;
    };
  }, [id, statePost]);

  if (loading) {
    return (
      <main className="post-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">{t("postDetail.loading")}</p>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="post-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">{t("postDetail.notFound.title")}</p>

          <Link to="/projects" className="text-link">
            {t("postDetail.notFound.backToDiscovery")}
          </Link>
        </div>
      </main>
    );
  }

  const type = getPostTypeMeta(post.postType);

  const handleDelete = async (postId) => {
    try {
      await deletePost(user?.id, postId);
      toast.success(t("postDetail.toast.deleted"));
    } catch {
      toast.error(t("postDetail.toast.deleteError"));
    }
  };

  return (
    <main className="post-detail">
      <article className="post-article">
        <div className="pub-header">
          <span className={`pub-type pub-type--${type.tone}`}>
            {t(`postTypes.${post.postType}`, { defaultValue: type.label })}
          </span>

          {canManage && (
            <div className="pub-actions">
              <button
                type="button"
                className="modal-btn-cancel"
                aria-label={t("postDetail.actions.edit")}
                title={t("postDetail.actions.edit")}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPostOpen(true);
                }}
              />

              <button
                type="button"
                className="modal-btn-cancel"
                aria-label={t("postDetail.actions.delete")}
                title={t("postDetail.actions.delete")}
                onClick={async (e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  await handleDelete(post.id);
                  navigate(-1);
                }}
              />
            </div>
          )}
        </div>

        <h1 className="post-title">{post.subject}</h1>

        <div className="post-meta">
          {post.projectInfo && (
            <Link
              className="pub-meta-link"
              to={`/projects/${post.projectInfo.projectId}`}
            >
              {post.projectInfo.projectName}
            </Link>
          )}

          {post.userInfo?.userName && (
            <>
              <span className="pub-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="pub-meta-dim">{post.userInfo.userName}</span>
            </>
          )}

          {post.createdAt && (
            <>
              <span className="pub-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="pub-meta-dim">{formatDate(post.createdAt)}</span>
            </>
          )}
        </div>

        {post.description && (
          <p className="post-description">{post.description}</p>
        )}

        {post.textContent && <p className="post-content">{post.textContent}</p>}

        {files.length > 0 && (
          <div className="post-files">
            {files.slice(0, 3).map((url, i) => (
              <div
                key={url}
                className={`post-file-stack post-file-stack--${i}`}
                onClick={() => openViewer(i)}
              >
                <img
                  src={url}
                  alt={t("postDetail.files.attachmentAlt", {
                    number: i + 1,
                  })}
                />
              </div>
            ))}

            {files.length > 3 && (
              <div className="post-file-more">+{files.length - 3}</div>
            )}
          </div>
        )}

        <Link to={-1} className="text-link">
          {t("postDetail.actions.back")}
        </Link>
      </article>

      {viewerOpen && (
        <div className="viewer-overlay" onClick={closeViewer}>
          <button
            className="viewer-nav viewer-prev"
            aria-label={t("postDetail.actions.back")}
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
          >
            ←
          </button>

          <img
            src={files[activeIndex]}
            className="viewer-image"
            alt={t("postDetail.files.attachmentAlt", {
              number: activeIndex + 1,
            })}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="viewer-nav viewer-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
          >
            →
          </button>
        </div>
      )}

      <PostFormModal
        onClose={() => {
          setPostOpen(false);
        }}
        onSaved={(savedPost) => {
          setPost(savedPost);
          setPostOpen(false);
        }}
        open={postOpen}
        projectId={post.projectInfo?.projectId}
        userId={user?.id}
        post={post}
        canManage={canManage}
      />
    </main>
  );
}
