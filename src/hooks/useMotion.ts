import { useSyncExternalStore } from "react";

const signal = "sitio-motion";
const reduced = "(prefers-reduced-motion: reduce)";
function subscribe(notify: () => void) {
  const media = matchMedia(reduced);
  media.addEventListener("change", notify);
  window.addEventListener(signal, notify);
  return () => {
    media.removeEventListener("change", notify);
    window.removeEventListener(signal, notify);
  };
}
function getState() {
  if (matchMedia(reduced).matches) return "reduced";
  return document.body.classList.contains("still") ? "paused" : "playing";
}
export function useMotion() {
  return useSyncExternalStore(subscribe, getState, () => "initial");
}
export function toggleMotion() {
  document.body.classList.toggle("still");
  window.dispatchEvent(new Event(signal));
}
