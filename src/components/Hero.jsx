import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const Hero = ({ name }) => {
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 2, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="hero">
      <h1 ref={titleRef} className="futuristic">
        Feliz cumpleaños {name} 💫
      </h1>
      <p className="subtext">
        Este pequeño espacio fue creado solo para ti.
      </p>
    </div>
  );
};

export default Hero;
