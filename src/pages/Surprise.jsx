import React, { useEffect } from "react";
import gsap from "gsap";
import { TARGET_NAME } from "../App";

export default function Surprise() {
  useEffect(() => {
    // animation: launching many small glowing orbs
    const root = document.createElement("div");
    root.className = "surprise-root";
    document.body.appendChild(root);

    const orbs = [];
    for (let i = 0; i < 28; i++) {
      const o = document.createElement("div");
      o.style.position = "fixed";
      o.style.width = `${8 + Math.random()*12}px`;
      o.style.height = o.style.width;
      o.style.left = `${20 + Math.random()*60}vw`;
      o.style.top = `-10vh`;
      o.style.zIndex = 60;
      o.style.borderRadius = "50%";
      o.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(138,43,226,0.9))`;
      o.style.opacity = 0.9;
      root.appendChild(o);
      orbs.push(o);
    }

    orbs.forEach((el, idx) => {
      gsap.to(el, {
        y: window.innerHeight + 200,
        x: (Math.random()-0.5) * 400,
        rotation: Math.random()*360,
        duration: 2.2 + Math.random()*1.2,
        delay: idx * 0.03,
        ease: "power2.in"
      });
      gsap.to(el, { opacity: 0, duration: .6, delay: 2 + Math.random()*.5 });
    });

    // headline pulse
    gsap.fromTo(".surprise-head", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: "elastic.out(1,0.6)" });

    return () => {
      root.remove();
    };
  }, []);

  return (
    <main className="route-page container" style={{textAlign:"center", paddingTop:20}}>
      <h2 className="title surprise-head" style={{fontSize:36}}>Sorpresa, {TARGET_NAME} ✨</h2>
      <p className="subtitle" style={{marginTop:12}}>
        A veces las palabras no bastan; por eso aquí hay luces y ganas de estar contigo.
      </p>

      <div style={{marginTop:22}} className="card">
        <h3>Un deseo</h3>
        <p>Que este año te traiga más motivos para sonreír. Me encantaría ser uno de ellos.</p>
      </div>

      <div style={{marginTop:18}} className="footer">
        Si te gustó, puedo empaquetarlo en una URL para que se la envíes. ✨
      </div>
    </main>
  );
}
