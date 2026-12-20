"use client";
import {
  useState,
  useRef,
  useEffect,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Ticket, Sun } from "lucide-react";
import Image from "next/image";
import { site } from "@/config/site";
import { useSwipe } from "@/hooks/useSwipe";
import Surface from "../animations/Surface";
import Pause from "../ui/Pause";
import Contact from "../ui/Contact";
import { useMotion } from "@/hooks/useMotion";
import MediaFrame from "../ui/MediaFrame";

const sceneDuration = 7000;

function ripple(e: PointerEvent<HTMLElement>) {
  if (
    document.body.classList.contains("still") ||
    (e.pointerType !== "mouse" && e.type !== "pointerdown") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const target = e.currentTarget,
    rect = target.getBoundingClientRect();
  if (
    e.clientY <
      (target.querySelector(".poster.active .sunlight")?.getBoundingClientRect()
        .top ?? Infinity) ||
    (e.target instanceof Element && e.target.closest("button,a"))
  )
    return;
  const prev = target.lastElementChild;
  if (
    e.type !== "pointerdown" &&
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
  circle.onanimationend = circle.onanimationcancel = () => circle.remove();
  if (e.type === "pointerdown") {
    for (let i = 0; i < 10; i++) {
      const drop = document.createElement("b");
      drop.style.setProperty("--x", (Math.random() - 0.5) * 156 + "px");
      drop.style.setProperty("--y", -Math.random() * 58 - 15 + "px");
      circle.appendChild(drop);
    }
  }
  target.appendChild(circle);
}
const pad = (i: number) => String(i).padStart(2, "0");
export default function Hero() {
  const [index, setIndex] = useState(0);
  const length = site.hero.length;
  const [prepared, setPrepared] = useState<number[]>([0]);
  const [shown, setShown] = useState(0);
  const prepare = (i: number) =>
    setPrepared(previous => previous.includes(i) ? previous : [...previous, i]);
  const change = (delta: number) =>
    setIndex((old) => (old + delta + length) % length);
  const swipe = useSwipe(change);
  const root = useRef<HTMLElement>(null);
  const motion = useMotion();
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);
  const playing = motion === "playing" && visible;
  const auto = playing && !manual && length > 1;
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    let intersects = false;
    const report = () => setVisible(intersects && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersects = entry.intersectionRatio >= 0.24;
        report();
      },
      { threshold: [0, 0.24] },
    );
    observer.observe(node);
    document.addEventListener("visibilitychange", report);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", report);
    };
  }, []);
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(
      () => setIndex((v) => (v + 1) % length),
      sceneDuration,
    );
    return () => clearTimeout(timer);
  }, [auto, length, index]);
  // Give the first image a head start. Keep the current photo visible until
  // the requested one is decoded, even on slow connections or rapid swipes.
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => prepare((index + 1) % length), sceneDuration / 2);
    return () => clearTimeout(timer);
  }, [auto, index, length]);
  useEffect(() => {
    const img = root.current?.querySelector<HTMLImageElement>(`[data-slide="${index}"] img`);
    if (!img) return;
    let current = true;
    img.decode().then(() => {
      if (current) {
        prepare(index);
        setShown(index);
      }
    }).catch(() => {
      if (current && img.naturalWidth) setShown(index);
    });
    return () => {current = false};
  }, [index]);
  function parallax(e: PointerEvent<HTMLElement>) {
    if (!playing || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    el.style.setProperty("--lean", (e.clientX / innerWidth - 0.5) * -27 + "px");
    el.style.setProperty(
      "--tilt",
      (e.clientY / innerHeight - 0.5) * -14 + "px",
    );
    ripple(e);
  }
  return (
    <section
      id="inicio"
      aria-label="Parque aquático Sítio do Marquinhos em Gravataí"
      {...swipe}
      ref={root}
      data-scene={index + 1}
      data-sleeping={(motion !== "initial" && !visible) || undefined}
      style={{ "--scene-duration": sceneDuration + "ms" } as CSSProperties}
      onPointerMove={parallax}
      onPointerDown={ripple}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--lean");
        e.currentTarget.style.removeProperty("--tilt");
      }}
    >
      {site.hero.map((item, i) => (
        <div
          data-slide={i} className={i === shown ? "poster active" : "poster"}
          key={item.src}
          aria-hidden={i !== shown}
          data-toucan={item.src === "/images/hero/cartaz-1.webp" || undefined}
        >
          <div className="scene">
            {(prepared.includes(i) || i === index) && <MediaFrame item={item} sizes="100vw" hero priority={i === 0} />}
            {item.kind === "poster" && (
              <>
                <Surface running={playing && i === index} />
                <div className="flock" aria-hidden>
                  {[0, 1, 2].map((n) => (
                    <svg key={n} viewBox="0 0 52 18">
                      <path
                        d="M0 2Q12 -2 26 10Q39 -2 52 2Q35 4 26 15Q12 3 0 2Z"
                        fill="currentColor"
                      />
                    </svg>
                  ))}
                </div>
              </>
            )}
            {item.src === "/images/hero/cartaz-0.webp" && (
              <div className="float-ring" aria-hidden>
                <i className="wake" />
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
      ))}
      <div className="tint" />
      <div className="wrap stage">
        <div className="opening">
          <div className="eyebrow intro">
            <Sun aria-hidden size={21} strokeWidth={2.5} /> Parque aquático{" "}
            <i /> Gravataí, RS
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
            Piscinas, tobogãs e churrasqueiras em Gravataí. Consulte valores e compre seu ingresso pelo WhatsApp.
          </p>
          <div className="actions">
            <Contact
              intent="tickets"
              source="hero"
              className="pill sun ticket-cta"
            >
              <Ticket size={19} aria-hidden />
              Comprar ingresso
            </Contact>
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
            <div
              className="scenes"
              onFocus={(e) => {
                if (
                  e.target.matches(":focus-visible") &&
                  !e.target.closest(".pause")
                )
                  setManual(true);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                  setManual(false);
              }}
            >
              <div
                className="count"
                aria-live={auto ? "off" : "polite"}
                aria-atomic="true"
              >
                <span className="sr-only">Cena </span>
                {pad(index + 1)}
                <span key={index} className={auto ? "track auto" : "track"}>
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
              <Pause compact />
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
