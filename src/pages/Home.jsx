import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import "@fontsource/monoton";
import "animate.css";
import "./Home.css";

// --- Configuración de Partículas ---
const NUM_PARTICLES = 40; // Aumentamos la cantidad de partículas para un efecto más denso

const Home = () => {
  const [loaded, setLoaded] = useState(false);
  const [word] = useState("Kelly");
  const [showButton, setShowButton] = useState(false);
  const lettersRef = useRef([]);
  const particlesContainerRef = useRef(null); // Renombrado a particlesContainerRef
  const navigate = useNavigate();

  // Carga inicial
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Animación secuencial de letras
  useEffect(() => {
    if (loaded && lettersRef.current.length > 0) {
      const tl = gsap.timeline();
      gsap.set(lettersRef.current, { opacity: 0, y: -30, scale: 0.8 });

      // Animación de entrada de 'BIENVENIDA'
      lettersRef.current.forEach((el, i) => {
        tl.fromTo(
          el,
          { opacity: 0, y: -30, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
            delay: i * 0.15,
          },
          i * 0.15
        );
      });
    }
  }, [loaded]);

  // Mostrar el botón después de 5s
  useEffect(() => {
    if (loaded) {
      // El delay se reduce un poco para que el botón aparezca justo después de la animación del texto
      const buttonTimer = setTimeout(() => setShowButton(true), 4000); 
      return () => clearTimeout(buttonTimer);
    }
  }, [loaded]);

  // Generar y animar partículas (más profesional con GSAP)
  useEffect(() => {
    const container = particlesContainerRef.current;
    if (!container) return;

    for (let i = 0; i < NUM_PARTICLES; i++) {
      const particle = document.createElement("div");
      particle.className = "particle";
      container.appendChild(particle);

      // Valores de tamaño y posición inicial
      const size = Math.random() * 4 + 1; // 1px a 5px
      const x = Math.random() * 100;
      const y = Math.random() * 100;

      gsap.set(particle, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0,
        scale: 0,
        borderRadius: "50%",
        backgroundColor: "rgba(255, 255, 255, 0.8)", // Partículas blancas/brillantes
      });

      // Animación de las partículas: un ciclo infinito de brillo y movimiento lento
      const duration = Math.random() * 10 + 10; // 10s a 20s de ciclo
      const delay = Math.random() * 5; // Retraso de hasta 5s para que no empiecen todas a la vez

      gsap.to(particle, {
        opacity: Math.random() * 0.8 + 0.2, // Opacidad variable
        scale: 1,
        duration: 1.5,
        delay: delay,
        ease: "power2.out",
        onComplete: () => {
          // Animación de movimiento infinito después de la aparición inicial
          gsap.to(particle, {
            x: `random(-200, 200)`, // Movimiento horizontal aleatorio
            y: `random(-200, 200)`, // Movimiento vertical aleatorio
            scale: `random(0.5, 1.2)`, // Cambio de tamaño sutil
            opacity: `random(0.3, 0.9)`, // Cambio de opacidad sutil
            duration: duration,
            ease: "sine.inOut",
            repeat: -1, // Infinito
            yoyo: true, // Va y viene
          });
        },
      });
    }
  }, []);

  const title = "BIENVENIDA".split("");

  return (
    <div className="home-container">
      {/* Nuevo contenedor para las partículas */}
      <div ref={particlesContainerRef} className="particles-container" /> 
      
      <div className="content">
        <h1 className="title">
          {loaded &&
            title.map((letter, index) => (
              <span
                key={index}
                ref={(el) => (lettersRef.current[index] = el)}
                className="letter"
              >
                {letter}
              </span>
            ))}
        </h1>

        {loaded && (
          <>
            <p className="text animate__animated animate__fadeInUp animate__delay-3s">
              <span className="subtitle">
                <span className="name">💕 {word} 💕</span>
                <br />
                Qué lindo tenerte aquí.
              </span>
            </p>

            {showButton && (
              <button
                className="btn-birthday animate__animated animate__backInUp"
                onClick={() => navigate("/felizcumple")}
              >
                Continuar 🎁
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;








