import { Link } from "react-router-dom";
import StatusChip from "./StatusChip";

const COVERS = [
  "/projectPlaceHolder1.webp",
  "/projectPlaceHolder2.webp",
  "/projectPlaceHolder3.webp",
  "/projectPlaceHolder4.webp",
  "/projectPlaceHolder5.webp",
];
const COVERS_SMALL = [
  "/projectPlaceHolder1-small.webp",
  "/projectPlaceHolder2-small.webp",
  "/projectPlaceHolder3-small.webp",
  "/projectPlaceHolder4-small.webp",
  "/projectPlaceHolder5-small.webp",
];

const getStableCover = () => {
  return COVERS[Math.floor(Math.random() * COVERS.length)];
};
const getStableCoverSmall = () => {
  return COVERS_SMALL[Math.floor(Math.random() * COVERS_SMALL.length)];
};
export default function ProjectCard({ project, variant = "grid" }) {
  if (!project) return null;
  const PLACEHOLDER_COVER = getStableCover();
  const PLACEHOLDER_COVER_SMALL = getStableCoverSmall();

  const cover = project.projectImageUrl || PLACEHOLDER_COVER;
  const coverSmall = project.projectImageUrl || PLACEHOLDER_COVER_SMALL;
  const memberCount = project.members?.length ?? 0;

  return (
    <Link
      to={`/projects/${project.id}`}
      state={{ project }}
      className={`project-card project-card--${variant}`}
    >
      <div className="project-card-cover">
        <picture>
          <source media="(max-width: 768px)" srcSet={coverSmall} />
          <img src={cover} alt={project.projectName} loading="lazy" />
        </picture>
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
