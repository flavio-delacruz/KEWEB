import React from "react";

const Card = ({ text }) => {
  return (
    <div
      className="card backdrop-blur-md bg-white/10 border border-white/20 text-pink-100 
                 rounded-2xl shadow-[0_0_20px_rgba(255,192,203,0.15)] p-6 text-lg 
                 opacity-0 translate-y-8 transition-all duration-700 hover:bg-white/15"
    >
      {text}
    </div>
  );
};

export default Card;
