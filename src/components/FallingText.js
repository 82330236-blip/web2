import React, { useEffect, useRef } from "react";
import "./FallingText.css";

export default function FallingText({ text = "", fontSize = "1.5rem" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const words = text.split(" ");
    words.forEach((word, index) => {
      const span = document.createElement("span");
      span.className = "falling-word";
      span.style.animationDelay = `${index * 0.25}s`;
      span.textContent = word;
      container.appendChild(span);
    });
  }, [text]);

  return (
    <div
      ref={containerRef}
      className="falling-text"
      style={{ fontSize, marginTop: "20px" }}
    ></div>
  );
}
