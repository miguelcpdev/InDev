export default function RatingStars({ rating = 0, max = 5 }) {
  return (
    <div className="rating-stars" aria-label={`Calificacion ${rating} de ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i}>{i < rating ? "★" : "☆"}</span>
      ))}
    </div>
  );
}
