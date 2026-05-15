import { Link } from "react-router-dom";
import { getProjectById } from "../data/mockProjects";
import { formatDate } from "../utils/formatDate";

export default function CollabRequestItem({ request, showProject = true }) {
  if (!request) return null;
  const project = getProjectById(request.projectId);

  return (
    <article className="collab-item">
      <div className="collab-item-head">
        <span className="collab-role">{request.role}</span>
        {showProject && project && (
          <Link to={`/projects/${project.id}`} className="collab-project">
            {project.title}
          </Link>
        )}
      </div>
      <p className="collab-summary">{request.summary}</p>
      <div className="collab-meta">
        <span className="collab-meta-pixel">{request.applicants} postulaciones</span>
        <span className="collab-meta-dim">cierra {formatDate(request.deadline)}</span>
        <button className="collab-apply" type="button">
          Postular →
        </button>
      </div>
    </article>
  );
}
