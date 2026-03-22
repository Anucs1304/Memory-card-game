import "../styles/Scoreboard.css";

export default function Scoreboard({ score, bestScore }) {
  return (
    <div className="scoreboard">
      <h1>Memory Game</h1>
      <div className="scores">
        <p>Score: {score}</p>
        <p>Best Score: {bestScore}</p>
      </div>
    </div>
  );
}
