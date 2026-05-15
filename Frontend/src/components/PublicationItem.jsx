import { Link } from "react-router-dom";
import { getProjectById, getPublicationTypeMeta } from "../data/mockProjects";
import { formatDate } from "../utils/formatDate";

export default function PublicationItem({ publication, showProject = true }) {
  if (!publication) return null;
  const project = getProjectById(publication.projectId);
  const type = getPublicationTypeMeta(publication.type);

  return (
    <article className="pub-item">
      <span className={`pub-type pub-type--${publication.type}`}>{type.label}</span>
      <div className="pub-body">
        <h4 className="pub-title">{publication.title}</h4>
        <p className="pub-excerpt">{publication.excerpt}</p>
        <div className="pub-meta">
          {showProject && project && (
            <Link to={`/projects/${project.id}`} className="pub-meta-link">
              {project.title}
            </Link>
          )}
          <span className="pub-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="pub-meta-dim">{publication.author}</span>
          <span className="pub-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="pub-meta-dim">{formatDate(publication.publishedAt)}</span>
        </div>
      </div>
    </article>
  );
}
