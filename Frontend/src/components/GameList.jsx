import GameCard from "./GameCard";

export default function GameList({ games = [], onSelectGame }) {
  return (
    <section className="game-list">
      {games.map((game) => (
        <GameCard key={game.id} game={game} onSelect={onSelectGame} />
      ))}
    </section>
  );
}
