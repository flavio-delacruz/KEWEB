import React from "react";
import MessageCard from "../components/MessageCard";
import { TARGET_NAME } from "../App";

const letters = [
  "Desde que te conozco, las cosas pequeñas cobran más brillo.",
  "Hay una calma rara cuando pienso en ti; como si el mundo hiciera pausa.",
  "Si te escribiera cartas reales, todas tendrían el mismo final: gracias por ser tú.",
  "No pretendo ser perfecto, solo quiero regalarte momentos que te arranquen sonrisas."
];

export default function Letters() {
  return (
    <main className="route-page container" style={{paddingTop:6}}>
      <h2 className="title" style={{fontSize:28, marginBottom:8}}>Cartas para {TARGET_NAME}</h2>
      <p className="subtitle">Pequeños fragmentos que quería decirte en voz baja.</p>

      <div style={{marginTop:18}} className="grid">
        {letters.map((t, i) => (
          <MessageCard key={i} title={`Carta #${i+1}`} text={t} delay={0.4 + i*0.18} />
        ))}
      </div>
    </main>
  );
}
