import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const MessageCard = ({ title, text, delay = 0 }) => {
  const ref = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 18, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, delay: delay, ease: "power3.out" }
    );
  }, [delay]);

  return (
    <article ref={ref} className="card">
      {title && <h3>{title}</h3>}
      <p>{text}</p>
    </article>
  );
};

export default MessageCard;
