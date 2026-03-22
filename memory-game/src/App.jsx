import { useEffect, useState } from "react";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import fetchPokemon from "./api/fetchPokemon";
import "./styles/App.css";

export default function App() {
  const [cards, setCards] = useState([]);
  const [clicked, setClicked] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function handleCardClick(id) {
    if (clicked.includes(id)) {
      setScore(0);
      setClicked([]);
    } else {
      const newScore = score + 1;
      setScore(newScore);
      setClicked([...clicked, id]);

      if (newScore > bestScore) setBestScore(newScore);
    }

    setCards(shuffle(cards));
  }

  useEffect(() => {
    async function load() {
      const data = await fetchPokemon(12);
      setCards(shuffle(data));
    }
    load();
  }, []);

  return (
    <div className="app">
      <Scoreboard score={score} bestScore={bestScore} />
      <CardGrid cards={cards} onCardClick={handleCardClick} />
    </div>
  );
}
