export default function PointsBadge({ value = 0, label = "Puntos semanales" }) {
  return (
    <div className="points-badge" title={`${value} puntos disponibles`}>
      <span className="points-badge-value">
        {value}
      </span>
      <span className="points-badge-label">{label}</span>
    </div>
  );
}
