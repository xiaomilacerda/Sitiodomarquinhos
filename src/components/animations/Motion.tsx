"use client";
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    let disposed = false;
    let clear: (() => void) | undefined;
    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      function update() {
        mm.revert();
        if (document.body.classList.contains("still")) return;
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const mobile = window.matchMedia("(max-width:760px)").matches;
          gsap.fromTo(
            ".panorama",
            {
              clipPath: mobile
                ? "inset(0 5% 0 5% round 6vw)"
                : "inset(0 13% 0 13% round 12vw)",
            },
            {
              clipPath: "inset(0 0% 0 0% round 0vw)",
              ease: "none",
              scrollTrigger: {
                trigger: ".dive",
                start: "top bottom",
                end: "top 21%",
                scrub: 0.45,
              },
            },
          );
          gsap.utils
            .toArray<HTMLElement>(
              "#sitio .copy, .forest .copy, #eventos .wrap, #galeria .wrap, .visit .copy, #localizacao .copy, .invitation .copy",
            )
            .forEach((section) => {
              gsap.from(section.children, {
                y: mobile ? 18 : 34,
                opacity: 0,
                duration: 0.73,
                stagger: 0.09,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 92%",
                  once: true,
                },
              });
            });
          gsap.from("#sitio .crop", {
            scale: 0.91,
            rotation: -4,
            scrollTrigger: {
              trigger: "#sitio .art",
              start: "top bottom",
              end: "center 60%",
              scrub: 0.5,
            },
          });
          gsap.from(".tile", {
            y: mobile ? 20 : 52,
            rotation: mobile ? 0 : 2,
            opacity: 0,
            duration: 0.76,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".rail", start: "top 92%", once: true },
          });
          if (!mobile) {
            gsap.fromTo(
              ".water",
              { yPercent: -5, scale: 1.12 },
              {
                yPercent: 5,
                scale: 1.12,
                ease: "none",
                scrollTrigger: {
                  trigger: ".dive",
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
            gsap.fromTo(
              ".forest .crop",
              { y: 62, rotation: 4 },
              {
                y: -32,
                rotation: -2,
                ease: "none",
                scrollTrigger: {
                  trigger: ".forest",
                  start: "top bottom",
                  end: "bottom 35%",
                  scrub: 0.5,
                },
              },
            );
            gsap.to(".stamp", {
              rotation: 48,
              scrollTrigger: {
                trigger: ".stamp",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          }
        });
      }
      update();
      window.addEventListener("sitio-motion", update);
      clear = () => {
        mm.revert();
        window.removeEventListener("sitio-motion", update);
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void setup();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const sitio = document.getElementById("sitio");
    if (sitio) observer.observe(sitio);
    return () => {
      disposed = true;
      observer.disconnect();
      clear?.();
    };
  }, []);
  return null;
}
