import { Link } from "react-router-dom";
import StatusChip from "./StatusChip";

export default function ProjectCard({ project, variant = "grid" }) {
  if (!project) return null;

  return (
    <Link to={`/projects/${project.id}`} className={`project-card project-card--${variant}`}>
      <div className="project-card-cover">
        <img src={project.cover} alt={project.title} loading="lazy" />
        <div className="project-card-cover-shade" />
        <StatusChip statusId={project.status} size="sm" />
      </div>
      <div className="project-card-body">
        <p className="project-card-tags">{project.tags.slice(0, 2).join(" · ")}</p>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-tagline">{project.tagline}</p>
        <div className="project-card-meta">
          <span className="pc-meta-pixel">★ {project.weeklyVotes}</span>
          <span className="pc-meta-dim">{project.followers} seguidores</span>
        </div>
      </div>
    </Link>
  );
}
