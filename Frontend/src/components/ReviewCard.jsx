import RatingStars from "./RatingStars";
import { formatDate } from "../utils/formatDate";

export default function ReviewCard({ review }) {
  if (!review) return null;

  return (
    <article className="review-card">
      <h4>{review.author || "Usuario"}</h4>
      <RatingStars rating={review.rating || 0} />
      <p>{review.comment || "Sin comentario"}</p>
      <small>{formatDate(review.createdAt)}</small>
    </article>
  );
}
