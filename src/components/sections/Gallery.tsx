"use client";
import { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X, Images } from "lucide-react";
import { site } from "@/config/site";
import { useSwipe } from "@/hooks/useSwipe";
import MediaFrame from "../ui/MediaFrame";

const categories = [
  "Todas",
  ...new Set(site.gallery.map((item) => item.category)),
];
const hasPosters = site.gallery.some((m) => m.kind === "poster");

function Arrows({ navigate }: { navigate: (n: number) => void }) {
  return (
    <>
      <button
        className="round"
        aria-label="Imagem anterior"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        className="round"
        aria-label="Próxima imagem"
        onClick={() => navigate(1)}
      >
        <ArrowRight />
      </button>
    </>
  );
}
export default function Gallery() {
  const [filter, setFilter] = useState("Todas");
  const [index, setIndex] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = site.gallery.filter(
    (m) => filter === "Todas" || m.category === filter,
  );
  const current = items[index];
  const change = (step: number) =>
    setIndex((old) => (old + step + items.length) % items.length);
  const swipe = useSwipe(change);
  function slide(step: number) {
    const rail = strip.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const pos = rail.scrollLeft;
    const first = rail.children[0] as HTMLElement | undefined;
    const origin = first?.offsetLeft ?? 0;
    const points = [...rail.children].map(
      (child) => (child as HTMLElement).offsetLeft - origin,
    );
    const next =
      step === 1
        ? (points.find((point) => point > pos + 3) ?? max)
        : ([...points].reverse().find((point) => point < pos - 3) ?? 0);
    rail.scrollTo({
      left:
        step === 1 && pos >= max - 3 ? 0 : step === -1 && pos < 3 ? max : next,
    });
  }
  if (!current) return null;
  return (
    <section id="galeria" className="space">
      <div className="wrap">
        <div className="eyebrow">
          <Images size={20} />
          {hasPosters ? "Galeria de ilustrações" : "Galeria de fotos"}
        </div>
        <h2>Momentos que ficam.</h2>
        <div className="gallery-bar">
          <div className="filters">
            {categories.map((cat) => (
              <button
                key={cat}
                aria-pressed={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  setIndex(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          {items.length > 1 && (
            <div className="arrow-set">
              <Arrows navigate={slide} />
            </div>
          )}
        </div>
      </div>
      <div className="rail" ref={strip} key={filter}>
        {items.map((m, i) => (
          <button
            key={m.src}
            className="tile"
            data-orientation={m.orientation}
            aria-label={"Ampliar " + m.title}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <MediaFrame item={m} sizes="(max-width:760px) 100vw, 40vw" />
            <span>
              {m.title}
              <Maximize2 size={20} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Galeria ampliada"
        {...swipe}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
        }}
      >
        <div className="light-top">
          <p aria-live="polite">
            {index + 1} / {items.length} · {current.title}
          </p>
          <button
            className="round"
            aria-label="Fechar galeria"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="big-image">
          <MediaFrame
            item={{ ...current, position: "center" }}
            fit="contain"
            sizes="95vw"
          />
        </div>
        {items.length > 1 && (
          <div className="light-nav">
            <Arrows navigate={change} />
          </div>
        )}
      </dialog>
    </section>
  );
}
