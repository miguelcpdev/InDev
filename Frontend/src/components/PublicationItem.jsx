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
}) {
  if (!publication) return null;
  const type = getPostTypeMeta(publication.postType);
  const excerpt = publication.description || publication.textContent;
  const projectName = publication.project;

  return (
    <article className="pub-item">
      <span className={`pub-type pub-type--${type.tone}`}>{type.label}</span>
      <div className="pub-body">
        <h4 className="pub-title">
          <Link
            to={`/posts/${publication.id}`}
            state={{ post: publication }}
            className="pub-title-link"
          >
            {publication.subject}
          </Link>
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
              className="pub-action"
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
              className="pub-action pub-action--danger"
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
    </article>
  );
}
