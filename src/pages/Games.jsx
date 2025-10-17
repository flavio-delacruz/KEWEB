import React from 'react';

const Games = () => {

  return (
    <div className="maintenance-container">
      <style>{`
        /* --- Estilos base y variables de color --- */
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap');
        
        :root {
          --color-primary: #8a2be2;    /* Morado Suave */
          --color-secondary: #ff69b4;  /* Rosa Vibrante */
          --color-accent: #ffcc00;     /* Oro Suave */
          --color-background: #1a0033; /* Morado Oscuro/Casi Negro */
          --color-text-main: #fff;
        }

        .maintenance-container {
          font-family: 'Poppins', sans-serif;
          background-color: var(--color-background);
          min-height: 100vh;
          padding: 30px 10px;
          color: var(--color-text-main);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center; /* Centrar verticalmente */
          text-align: center;
        }

        .error-code {
            font-family: 'Playfair Display', serif; 
            font-size: clamp(5rem, 15vw, 10rem);
            color: var(--color-accent);
            text-shadow: 0 0 30px rgba(255, 204, 0, 0.7);
            margin: 0;
            line-height: 1;
            font-weight: 700;
            opacity: 0.8;
        }

        .main-title { /* H1 - Título principal */
          font-family: 'Playfair Display', serif; 
          font-size: clamp(1.8rem, 4vw, 3rem);
          color: var(--color-secondary);
          text-shadow: 0 0 15px var(--color-secondary);
          margin-bottom: 10px;
          max-width: 600px;
        }
        
        .main-message { /* H3 - Mensaje divertido */
          color: rgba(255, 255, 255, 0.9);
          font-size: clamp(1.2rem, 2.5vw, 1.8rem);
          margin-bottom: 10px;
          max-width: 500px;
          line-height: 1.4;
          font-weight: 600;
        }

        .sub-message { /* H5 - Coqueteo y CTA */
          color: rgba(255, 255, 255, 0.7);
          font-size: clamp(0.9rem, 2vw, 1.1rem);
          margin-bottom: 40px;
          max-width: 500px;
          line-height: 1.6;
        }

        .sleep-icon {
            font-size: 4rem;
            color: var(--color-primary);
            margin-bottom: 25px;
            animation: float 2s infinite ease-in-out alternate; /* Animación de flotación */
        }

        .btn-home {
            background: linear-gradient(45deg, #ff007f, #ff69b4, #ffcc00);
            color: var(--color-background);
            padding: 15px 40px;
            border-radius: 50px;
            font-size: 1.1rem;
            font-weight: 700;
            text-decoration: none;
            transition: transform 0.3s, box-shadow 0.3s;
            box-shadow: 0 0 25px rgba(255, 105, 180, 0.8);
        }

        .btn-home:hover {
            transform: scale(1.05);
            box-shadow: 0 0 40px var(--color-secondary);
        }

        @keyframes float {
            0% { transform: translateY(0); }
            100% { transform: translateY(-15px); }
        }

      `}</style>
      
      <div className="error-code">ERROR 404</div>
      <div className="sleep-icon">🤭</div> 

      <h2 className="main-title">HTTP 203 OK: "Me Gustas"</h2>
      
      {/* Botón de ejemplo para volver al inicio, aunque no haya navegación */}
      <a href="/" className="btn-home">
        (Volver al Inicio)
      </a>
    </div>
  );
};

export default Games;
