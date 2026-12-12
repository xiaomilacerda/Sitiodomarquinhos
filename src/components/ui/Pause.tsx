"use client";
import { useState } from "react";

export default function Pause() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      className="pause"
      aria-pressed={paused}
      onClick={() => {
        setPaused(!paused);
        document.body.classList.toggle("still", !paused);
        window.dispatchEvent(new Event("sitio-motion"));
      }}
    >
      {paused ? "Retomar animações" : "Pausar animações"}
    </button>
  );
}
