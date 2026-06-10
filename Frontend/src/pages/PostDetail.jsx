import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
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
  const { id } = useParams();
  const location = useLocation();
  const statePost = location.state?.post ?? null;
  const [fetched, setFetched] = useState(null);
  const [loading, setLoading] = useState(!statePost);
  const [post, setPost] = useState(statePost ?? fetched);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [postOpen, setPostOpen] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  const openViewer = (index) => {
    setActiveIndex(index);
    setViewerOpen(true);
  };
  const { pathname } = useLocation();
  const { user } = useAuth();
  const canManage = post?.projectInfo?.members?.includes(user?.id) ?? false;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const closeViewer = () => setViewerOpen(false);

  const next = () => setActiveIndex((i) => (i + 1) % files.length);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + files.length) % files.length);

  useEffect(() => {
    if (statePost) return; // el post llegó por navegación; no hace falta buscarlo
    let alive = true;
    (async () => {
      setLoading(true);
      const found = await findPostById(id);
      if (alive) {
        setFetched(found);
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
          <p className="empty-state-title">Cargando publicación…</p>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="post-detail">
        <div className="empty-state empty-state--page">
          <p className="empty-state-title">Publicación no encontrada</p>
          <Link to="/projects" className="text-link">
            Volver al descubrimiento →
          </Link>
        </div>
      </main>
    );
  }

  const type = getPostTypeMeta(post.postType);
  const files = post.attachedFiles ?? [];
  const handleDelete = (postId) => {
    try {
      deletePost(user?.id, postId);
      toast.success("Publicacion eliminada.");
    } catch {
      toast.error("Error al borrar la publicación.");
    }
  };
  return (
    <main className="post-detail">
      <article className="post-article">
        <div className="pub-header">
          <span className={`pub-type pub-type--${type.tone}`}>
            {type.label}
          </span>
          {canManage && (
            <div className="pub-actions">
              <button
                type="button"
                className="modal-btn-cancel"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setPostOpen(true);
                }}
              ></button>
              <button
                type="button"
                className=" modal-btn-cancel"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDelete(post.id);
                  navigate(-1);
                }}
              ></button>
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
                key={i}
                className={`post-file-stack post-file-stack--${i}`}
                onClick={() => openViewer(i)}
              >
                <img src={url} alt={`Adjunto ${i + 1}`} />
              </div>
            ))}

            {files.length > 3 && (
              <div className="post-file-more">+{files.length - 3}</div>
            )}
          </div>
        )}

        <Link to={-1} className="text-link">
          ← Volver
        </Link>
      </article>

      {viewerOpen && (
        <div className="viewer-overlay" onClick={closeViewer}>
          <button
            className="viewer-nav viewer-prev"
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
            alt=""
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
