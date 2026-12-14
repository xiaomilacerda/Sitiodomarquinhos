"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Ticket } from "lucide-react";
import { navigation } from "@/config/site";
import Contact from "@/components/ui/Contact";
import Brand from "@/components/ui/Brand";

export default function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    function track() {
      setScrolled(window.scrollY > 32);
      const current = sections
        .filter((s) => s && s.getBoundingClientRect().top < innerHeight * 0.35)
        .at(-1);
      setActive(current?.id || "inicio");
    }
    const query = matchMedia("(min-width:1024px)");
    function reset() {
      if (query.matches) menu.current?.close();
    }
    track();
    query.addEventListener("change", reset);
    window.addEventListener("scroll", track, { passive: true });
    return () => {
      window.removeEventListener("scroll", track);
      query.removeEventListener("change", reset);
    };
  }, []);
  const links = navigation.map(([id, label]) => (
    <a
      href={"#" + id}
      key={id}
      aria-current={id === active ? "location" : undefined}
      onClick={() => menu.current?.close()}
    >
      {label}
    </a>
  ));
  const contact = (
    <Contact
      intent="tickets"
      source="cabecalho"
      className="pill sun header-cta ticket-cta"
      fallback={
        <>
          Comprar ingresso
          <ArrowUpRight size={19} />
        </>
      }
    >
      <Ticket size={19} />
      Comprar ingresso
    </Contact>
  );
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap topbar">
        <Brand />
        <nav aria-label="Principal" className="desktop-nav">
          {links}
        </nav>
        {contact}
        <button
          type="button"
          className="mobile-toggle round"
          aria-label="Abrir menu"
          aria-controls="menu"
          aria-expanded={expanded}
          onClick={() => {
            menu.current?.showModal();
            setExpanded(true);
          }}
        >
          <Menu />
        </button>
      </div>
      <dialog
        ref={menu}
        id="menu"
        aria-label="Menu principal"
        onClose={() => setExpanded(false)}
      >
        <div className="wrap">
          <div className="topbar">
            <Brand onClick={() => menu.current?.close()} />
            <button
              type="button"
              className="round"
              aria-label="Fechar menu"
              onClick={() => menu.current?.close()}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Navegação móvel">
            {links}
            <a href="#eventos" onClick={() => menu.current?.close()}>
              Eventos
            </a>
          </nav>
          {contact}
        </div>
      </dialog>
    </header>
  );
}
