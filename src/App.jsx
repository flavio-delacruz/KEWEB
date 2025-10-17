import React, { useLayoutEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";

// Fuentes
import "@fontsource/monoton";
import "@fontsource/bbh-sans-bartle"; // Asegúrate que existe o usa otra disponible
import "@fontsource/dancing-script";
import "@fontsource/caprasimo";
import "@fontsource/frijole"; // peso por defecto 400


// Componentes
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Letters from "./pages/Letters";
import Moments from "./pages/Moments";
import Games from "./pages/Games";
import FelizCumple from "./pages/FelizCumple";
import Surprise from "./pages/Surprise"; // <- esta es tu página de “feliz cumpleaños”

// Nombre de la cumpleañera
export const TARGET_NAME = "Kelly Chávez"; // <- cámbialo libremente

function RouteAnimator({ children }) {
  const location = useLocation();

  useLayoutEffect(() => {
    gsap.fromTo(
      ".route-page",
      { opacity: 0, y: 20, filter: "blur(6px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(
      ".logo-neon",
      { textShadow: "0 0 0px rgba(110,0,255,0.0)" },
      { textShadow: "0 0 18px rgba(110,0,255,0.18)", duration: 1.2, yoyo: true, repeat: 1 }
    );
  }, [location]);

  return children;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <RouteAnimator>
        <div className="app-shell">
          <Routes>
            <Route path="/" element={<Home name={TARGET_NAME} />} />
            <Route path="/letters" element={<Letters name={TARGET_NAME} />} />
            <Route path="/moments" element={<Moments name={TARGET_NAME} />} />
            <Route path="/games" element={<Games name={TARGET_NAME} />} />
            <Route path="/felizcumple" element={<FelizCumple />} />
            <Route path="/surprise" element={<Surprise />} />
            {/* 👆 Aquí debe apuntar tu botón */}
          </Routes>
        </div>
      </RouteAnimator>
    </Router>
  );
}
