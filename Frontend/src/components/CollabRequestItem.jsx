import { getPostTypeMeta } from "../data/constants";
import { formatDate } from "../utils/formatDate";
import { Link } from "react-router-dom";
// request = PostResponse de tipo SEARCHING_* (una "llamada abierta").
export default function CollabRequestItem({ request, showProject = true }) {
  if (!request) return null;
  const type = getPostTypeMeta(request.postType);
  const summary = request.description || request.textContent;

  return (
    <Link
      to={`/posts/${request.id}`}
      className="collab-item"
      state={{ post: request }}
    >
      <div className="collab-item-head">
        <span className="collab-role">{type.label}</span>
        {showProject && request.project && (
          <span className="collab-project">{request.project}</span>
        )}
      </div>
      <h4 className="pub-title">{request.subject}</h4>
      {summary && <p className="collab-summary">{summary}</p>}
      <div className="collab-meta">
        {request.userInfo?.name && (
          <span className="collab-meta-pixel">{request.userInfo.name}</span>
        )}
        {request.createdAt && (
          <span className="collab-meta-dim">
            {formatDate(request.createdAt)}
          </span>
        )}
      </div>
    </Link>
  );
}
