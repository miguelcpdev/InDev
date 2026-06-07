import { Link } from "react-router-dom";
import { getPostTypeMeta } from "../data/constants";
import { formatDate } from "../utils/formatDate";

// publication = PostResponse del backend.
export default function PublicationItem({
  publication,
  showProject = true,
  projectId,
  canManage = false,
  onEdit,
  onDelete,
  className = "",
}) {
  if (!publication) return null;
  const type = getPostTypeMeta(publication.postType);
  const excerpt = publication.description || publication.textContent;
  const projectName = publication.project;

  return (
    <Link
      className={`pub-item ${className}`}
      to={`/posts/${publication.id}`}
      state={{ post: publication }}
    >
      <span className={`pub-type pub-type--${type.tone}`}>{type.label}</span>
      <div className="pub-body">
        <h4 className="pub-title">
          <p className="pub-title-link">{publication.subject}</p>
        </h4>
        {excerpt && <p className="pub-excerpt">{excerpt}</p>}
        <div className="pub-meta">
          {showProject &&
            projectName &&
            (projectId ? (
              <Link to={`/projects/${projectId}`} className="pub-meta-link">
                {projectName}
              </Link>
            ) : (
              <span className="pub-meta-link">{projectName}</span>
            ))}
          {publication.userInfo?.name && (
            <>
              <span className="pub-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="pub-meta-dim">{publication.userInfo.name}</span>
            </>
          )}
          {publication.createdAt && (
            <>
              <span className="pub-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="pub-meta-dim">
                {formatDate(publication.createdAt)}
              </span>
            </>
          )}
        </div>
        {canManage && (
          <div className="pub-actions">
            <button
              type="button"
              className="modal-btn-cancel"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onEdit?.();
              }}
            >
              Editar
            </button>
            <button
              type="button"
              className=" modal-btn-cancel"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete?.();
              }}
            >
              Eliminar
            </button>
          </div>
        )}
      </div>
    </Link>
  );
}
