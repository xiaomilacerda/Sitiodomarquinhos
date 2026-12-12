"use client";

import { useEffect, useRef } from "react";

// Faixas de luz em perspectiva. O canvas ocupa só a água e não repinta a paisagem.
export default function Surface({ running }: { running: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !running) return;
    let frame = 0,
      last = -100;
    const { width, height } = canvas;
    function render(now: number) {
      frame = requestAnimationFrame(render);
      if (!ctx || now - last < 32) return;
      last = now;
      const t = now / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      for (let i = 0; i < 120; i++) {
        const z = (i + 0.5) / 120;
        const seed = i * 29.6;
        const y = height * z + Math.sin(t * 2.6 + seed) * (2 + z * 4);
        const x = ((i * 197) % width) + Math.sin(t * 0.8 + i) * 24;
        const glint = Math.sin(t * 2 + seed);
        const length = (z * 78 + 14) * (1.36 + glint * 0.45);
        ctx.strokeStyle = i % 3 === 0 ? "#075778" : "#e2fffc";
        ctx.globalAlpha = (0.19 + 0.16 * glint) * (1 - 0.34 * z);
        ctx.lineWidth = 1 + z * 3.2;
        ctx.beginPath();
        for (let j = 0; j <= 12; j++) {
          const dx = length * (j / 12 - 0.5);
          const dy = Math.sin(dx * 0.063 + t * 2.1 + seed) * (1 + z * 2);
          ctx.lineTo(x + dx, y + dy);
        }
        ctx.stroke();
      }
      // O reflexo do sol se alarga em direção ao observador.
      ctx.fillStyle = "#fff9c7";
      for (let i = 0; i < 72; i++) {
        const z = (i * 0.618 + t * 0.07) % 1;
        const flash = Math.sin(t * 3 + i * 15);
        ctx.globalAlpha = (0.36 + 0.34 * flash) * (1 - z);
        ctx.beginPath();
        ctx.ellipse(
          width * 0.6 + Math.sin(i * 103 + t * 0.8) * (34 + z * 155),
          height * z,
          15 + flash * 13,
          1.5 + z,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    }
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
    };
  }, [running]);
  return (
    <canvas
      ref={ref}
      className="sunlight"
      width={880}
      height={326}
      aria-hidden
    />
  );
}
