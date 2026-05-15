export default function PointsBadge({ value = 0, max = 10, label = "Puntos semanales" }) {
  return (
    <div className="points-badge" title={`${value} de ${max} puntos disponibles`}>
      <span className="points-badge-value">
        {value}
        <span className="points-badge-max">/{max}</span>
      </span>
      <span className="points-badge-label">{label}</span>
    </div>
  );
}
