import React, { useState } from "react";
import GameCard from "../components/GameCard";
import "./Games.css";

const Games = () => {
  const [question, setQuestion] = useState(0);

  const questions = [
    { q: "¿Quién de los dos se tarda más en responder mensajes?", a: "Tú 😅" },
    { q: "Si tuvieras que describirme con una palabra, ¿cuál sería?", a: "Encantadora 💖" },
    { q: "¿Saldrías conmigo si te invito a algo divertido?", a: "Depende... ¿qué tan divertido? 😉" },
    { q: "¿Cuál sería nuestro plan ideal?", a: "Cenar, reír y perdernos por la ciudad 🌃" },
  ];

  return (
    <div className="games-container">
      <h2 className="futuristic">🎮 Juegos para dos</h2>
      <GameCard question={questions[question].q} answer={questions[question].a} />
      <button onClick={() => setQuestion((question + 1) % questions.length)}>
        Siguiente
      </button>
    </div>
  );
};

export default Games;
