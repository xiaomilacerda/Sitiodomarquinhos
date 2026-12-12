"use client";
import { useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Sun,
} from "lucide-react";
import Image from "next/image";
import { site } from "@/config/site";
import { useSwipe } from "@/hooks/useSwipe";
import MediaFrame from "../ui/MediaFrame";

function ripple(e: PointerEvent<HTMLElement>) {
  if (
    document.body.classList.contains("still") ||
    e.pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const target = e.currentTarget,
    rect = target.getBoundingClientRect();
  if (
    e.clientY - rect.top < rect.height * 0.59 ||
    (e.target instanceof Element && e.target.closest("button,a"))
  )
    return;
  const prev = target.lastElementChild;
  if (
    prev instanceof HTMLElement &&
    prev.classList.contains("ripple") &&
    Math.abs(e.clientX - prev.offsetLeft) < 85
  )
    return;
  if (target.querySelectorAll(".ripple").length >= 5) return;
  const circle = document.createElement("i");
  circle.className = "ripple";
  circle.style.left = e.clientX + "px";
  circle.style.top = e.clientY - rect.top + "px";
  circle.onanimationend = () => circle.remove();
  target.appendChild(circle);
}
const pad = (i: number) => String(i).padStart(2, "0");
export default function Hero() {
  const [index, setIndex] = useState(0);
  const length = site.hero.length;
  const change = (delta: number) =>
    setIndex((old) => (old + delta + length) % length);
  const swipe = useSwipe(change);
  const item = site.hero[index];
  return (
    <section
      id="inicio"
      aria-label="Verão no Sítio"
      {...swipe}
      onPointerMove={ripple}
    >
      <div className="poster" key={item.src}>
        <div className="scene">
          <MediaFrame item={item} sizes="100vw" hero priority />
          {item.src === "/images/hero/cartaz-0.webp" && (
            <div className="float-ring" aria-hidden>
              <Image
                src="/images/hero/boia.webp"
                fill
                sizes="(max-width: 640px) 73vw, 35vw"
                alt=""
                loading="eager"
                quality={90}
              />
            </div>
          )}
          {item.kind === "poster" && (
            <svg viewBox="0 0 710 196" className="ripples" aria-hidden>
              <g
                fill="none"
                stroke="#e3fff4"
                strokeWidth="2.3"
                strokeLinecap="round"
              >
                <path d="M91 85q65 7 122 0t71 0m252 86q31 3 69 -1t51 -1" />
                <path d="M396 180q34 3 72 0t73 -1m-428 -91q29 4 54 0M493 22q45 1 94 -3" />
                <path d="M0 39q41 3 68 0t98 -1m40 103q12 2 40 0t56 -1m281 -67q46 1 78 -2" />
              </g>
            </svg>
          )}
          {item.kind === "poster" && (
            <div className="gleam" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    top: ((i * 37) % 93) + "%",
                    left: ((i * 41) % 97) + "%",
                    animationDelay: -i * 0.53 + "s",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="tint" />
      <div className="wrap stage">
        <div className="opening">
          <div className="eyebrow intro">
            <Sun aria-hidden size={21} strokeWidth={2.5} /> Lazer <i /> Natureza{" "}
            <i /> Diversão
          </div>
          <h1>
            <span>Os melhores</span> <span>momentos são</span>{" "}
            <span>
              vividos{" "}
              <em>
                juntos.
                <svg
                  viewBox="0 0 320 27"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M3 18 Q126 -8 309 10 Q319 13 315 15 Q183 6 31 24 Q2 29 3 18Z"
                    fill="currentColor"
                  />
                </svg>
              </em>
            </span>
          </h1>
          <p>
            Descubra um lugar para aproveitar o dia, reunir quem você ama e
            criar novas memórias em Gravataí.
          </p>
          <div className="actions">
            <a className="pill sun" href="#visita">
              <CalendarDays size={19} aria-hidden />
              Planeje sua visita
            </a>
            <a className="pill outline-btn" href="#sitio">
              Conheça o parque <ArrowDown size={19} aria-hidden />
            </a>
          </div>
        </div>
        <div className="controls">
          <a href="#sitio" className="scroll">
            <span aria-hidden>
              <i />
            </span>{" "}
            Role para explorar
          </a>
          {length > 1 && (
            <div className="scenes">
              <div className="count" aria-live="polite" aria-atomic="true">
                <span className="sr-only">Cena </span>
                {pad(index + 1)}
                <span className="track">
                  <i
                    style={{
                      width: 100 / length + "%",
                      transform: "translateX(" + index * 100 + "%)",
                    }}
                  />
                </span>
                <span className="sr-only"> de </span>
                <span>{pad(length)}</span>
              </div>
              <button
                className="round"
                aria-label="Cena anterior"
                onClick={() => change(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                className="round"
                aria-label="Próxima cena"
                onClick={() => change(1)}
              >
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
