import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "animate.css";
import "./FelizCumple.css";

const FelizCumple = () => {
  const cardRefs = useRef([]);
  const heartsRef = useRef([]);

  const cards = [
    <>
      Hoy es tu <span className="highlight-key">cumpleaños</span> y deseo que tu día esté lleno de <span className="highlight-key">alegría</span> y sonrisas ✨
    </>,
    <>
      Que cada momento esté lleno de <span className="highlight-key">diversión</span> y <span className="highlight-key">buenas vibras</span> 🌸
    </>,
    <>
      Espero que disfrutes cada instante y que no falte la <span className="highlight-key">magia</span> y la <span className="highlight-key">sorpresa</span> 💫
    </>,
    <>
      Que este día te traiga <span className="highlight-key">momentos felices</span> y muchas razones para sonreír 🎁
    </>,
    <>
      Que todo lo que hagas hoy te llene de <span className="highlight-key">energía positiva</span> y entusiasmo 🌙
    </>,
    <>
      Que este año nuevo de vida esté lleno de <span className="highlight-key">aventuras</span>, <span className="highlight-key">risas</span> y recuerdos inolvidables 💖
    </>,
  ];

  // Animaciones
  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "back.out(1.7)", delay: i * 1.5 }
      );
    });

    heartsRef.current.forEach((heart, i) => {
      const x = Math.random() * window.innerWidth;
      const duration = 5 + Math.random() * 3;
      const delay = Math.random() * 2;
      gsap.fromTo(
        heart,
        { y: window.innerHeight + 50, x, opacity: 0 },
        {
          y: -100,
          opacity: 1,
          duration,
          ease: "power1.out",
          repeat: -1,
          delay,
        }
      );
    });
  }, []);

  return (
    <div className="felizcumple-container">
      <h1 className="title animate__animated animate__pulse animate__infinite">
        🎂 ¡Feliz Cumpleaños Kelly! 💜
      </h1>

      {/* --- Fecha de nacimiento --- */}
      <p className="birthdate animate__animated animate__fadeInDown animate__delay-1s">
         🎉 17 de octubre 🎉
      </p>

      <h2 className="subtitle animate__animated animate__fadeInDown animate__delay-1s">
        Hoy el universo celebra a alguien increíble ✨
      </h2>

      <div className="cards-grid">
        {cards.map((text, i) => (
          <div
            className="card-message"
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
          >
            {text}
            <div className="card-icons">
              <span className="icon">❤️</span>
              <span className="icon">💬</span>
              <span className="icon">🔗</span>
            </div>
          </div>
        ))}
      </div>

      <p className="final-message">
        Quiero que disfrutes mucho este día, que cada instante esté lleno de sonrisas y momentos felices.  
        💕 Me hace muy feliz poder celebrar contigo, aunque sea desde aquí, y espero que siempre tengas días tan lindos como hoy.
      </p>

      {/* Corazones flotando */}
      <div className="hearts">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="heart" ref={(el) => (heartsRef.current[i] = el)}></div>
        ))}
      </div>
      <div className="hearts-container">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="heart"></div>
        ))}
      </div>
    </div>
  );
};

export default FelizCumple;







