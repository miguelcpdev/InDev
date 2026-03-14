export default function GameCard({ game, onSelect }) {
  if (!game) return null;

  return (
    <article className="game-card" onClick={() => onSelect?.(game)}>
      <h3>{game.title}</h3>
      <p>{game.genre || "Sin genero"}</p>
    </article>
  );
}
