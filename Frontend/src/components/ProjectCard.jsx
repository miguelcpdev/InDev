import { Link } from "react-router-dom";
import StatusChip from "./StatusChip";

const PLACEHOLDER_COVER = "/homeBackground.webp";

export default function ProjectCard({ project, variant = "grid" }) {
  if (!project) return null;

  const cover = project.projectImageUrl || PLACEHOLDER_COVER;
  const memberCount = project.members?.length ?? 0;

  return (
    <Link
      to={`/projects/${project.id}`}
      state={{ project }}
      className={`project-card project-card--${variant}`}>
      <div className="project-card-cover">
        <img src={cover} alt={project.projectName} loading="lazy" />
        <div className="project-card-cover-shade" />
        <StatusChip statusId={project.projectStatus} size="sm" />
      </div>
      <div className="project-card-body">
        <p className="project-card-tags">{project.owner}</p>
        <h3 className="project-card-title">{project.projectName}</h3>
        <p className="project-card-tagline">{project.projectDescription}</p>
        <div className="project-card-meta">
          <span className="pc-meta-pixel">★ {project.points ?? 0}</span>
          <span className="pc-meta-dim">
            {memberCount} {memberCount === 1 ? "miembro" : "miembros"}
          </span>
        </div>
      </div>
    </Link>
  );
}
