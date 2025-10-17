import React from "react";
import MessageCard from "../components/MessageCard";
import { TARGET_NAME } from "../App";

export default function Moments() {
  const moments = [
    "Imaginar un plan contigo y que todo se vuelva una aventura simple.",
    "Contar un chiste malo y ver cómo tu risa lo convierte en lo mejor del día.",
    "Caminar sin prisas por la ciudad y sentir que el tiempo es todo nuestro."
  ];

  return (
    <main className="route-page container">
      <h2 className="title" style={{fontSize:28}}>Momentos</h2>
      <p className="subtitle">Pequeños planes que quiero compartir contigo, {TARGET_NAME}.</p>

      <div style={{marginTop:18}} className="grid">
        {moments.map((m, i) => (
          <MessageCard key={i} title={`Idea ${i+1}`} text={m} delay={0.3 + i*0.15} />
        ))}
      </div>
    </main>
  );
}
