"use client";
import { Play, Pause as PauseIcon } from "lucide-react";
import { toggleMotion, useMotion } from "@/hooks/useMotion";

export default function Pause({ compact = false }: { compact?: boolean }) {
  const paused = useMotion() === "paused";
  const label = paused ? "Retomar animações" : "Pausar animações";
  return (
    <button
      type="button"
      className={compact ? "pause round" : "pause"}
      aria-label={label}
      title={label}
      onClick={toggleMotion}
    >
      {compact ? (
        paused ? (
          <Play fill="currentColor" size={16} />
        ) : (
          <PauseIcon fill="currentColor" size={16} />
        )
      ) : (
        label
      )}
    </button>
  );
}
