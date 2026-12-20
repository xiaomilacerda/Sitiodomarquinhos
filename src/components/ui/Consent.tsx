"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const ga = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
const enabled = /^G-[A-Z0-9]{4,16}$/.test(ga);
const key = "sitio-analytics-v1";
const settings = "sitio-open-preferences";
type Choice = "granted" | "denied";
let inMemory: Choice | null = null;

function readChoice() {
  if (!enabled) return null;
  if (inMemory) return inMemory;
  try {
    const value = localStorage.getItem(key);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return inMemory;
  }
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(key, choice);
    inMemory = null;
  } catch {
    inMemory = choice;
  }
  window.dispatchEvent(new Event(key));
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

function gtag(...args: unknown[]) {
  if (!args.length) return;
  // O protocolo do gtag.js usa o objeto Arguments na fila.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function loadAnalytics() {
  gtag("js", new Date());
  gtag("config", ga, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
    page_referrer: "",
    cookie_domain: "none",
    cookie_prefix: "sitio",
  });
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
  script.async = true;
  script.referrerPolicy = "no-referrer";
  document.head.append(script);
}

function handleContact(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const anchor = event.target.closest<HTMLAnchorElement>(
    "a[data-whatsapp-source]",
  );
  if (!anchor || event.defaultPrevented) return;
  // Só rótulos internos. Não enviar href, telefone ou texto da conversa.
  gtag("event", "whatsapp_click", {
    source_section: anchor.dataset.whatsappSource,
    contact_intent: anchor.dataset.contactIntent,
  });
}

export function AnalyticsPreferences() {
  if (!enabled) return null;
  return (
    <button
      type="button"
      className="min-h-11 cursor-pointer underline underline-offset-4"
      onClick={() => window.dispatchEvent(new Event(settings))}
    >
      Preferências de cookies
    </button>
  );
}

export default function Consent() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const pathname = usePathname();
  const lastPage = useRef<string | null>(null);
  const [reopen, setReopen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!enabled) return;
    function open() {
      if (document.activeElement instanceof HTMLElement)
        opener.current = document.activeElement;
      setReopen(true);
    }
    window.addEventListener(settings, open);
    return () => window.removeEventListener(settings, open);
  }, []);

  useEffect(() => {
    if (reopen) panel.current?.focus();
  }, [reopen]);

  useEffect(() => {
    if (!enabled) return;
    if (choice !== "granted") {
      if (lastPage.current) {
        // Descarregar a biblioteca já autorizada após a revogação.
        Object.assign(window, { [`ga-disable-${ga}`]: true });
        for (const cookie of document.cookie.split(";")) {
          const name = cookie.split("=")[0].trim();
          if (/^sitio_{1,2}ga(?:_|$)/.test(name))
            document.cookie = `${name}=; Max-Age=0; Path=/`;
        }
        location.reload();
      }
      return;
    }
    if (
      ![
        "/",
        "/privacidade",
        "/parque-aquatico",
        "/churrasqueiras",
        "/ingressos",
      ].includes(pathname)
    )
      return;
    if (!lastPage.current) loadAnalytics();
    if (lastPage.current !== pathname) {
      gtag("event", "page_view", {
        page_location: location.origin + pathname,
        page_referrer: "",
      });
      lastPage.current = pathname;
    }
    document.addEventListener("click", handleContact);
    return () => document.removeEventListener("click", handleContact);
  }, [choice, pathname]);

  function choose(value: Choice) {
    saveChoice(value);
    setReopen(false);
    opener.current?.focus();
    opener.current = null;
  }

  // Na página de privacidade, deixe a leitura livre até abrirem as preferências.
  if (
    !enabled ||
    (!reopen && (choice !== null || pathname === "/privacidade"))
  ) {
    return null;
  }

  return (
    <aside
      ref={panel}
      tabIndex={-1}
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-[150] max-h-[80svh] max-w-sm overflow-auto rounded-3xl bg-white p-6 text-left text-sm leading-relaxed text-[#082C35] shadow-xl sm:inset-x-auto sm:left-6 sm:bottom-6"
    >
      <strong className="block text-lg">Cookies de análise</strong>
      <p className="my-3">
        Com sua permissão, usamos o Google Analytics para medir visitas e
        cliques no WhatsApp. Você pode mudar sua escolha na{" "}
        <Link
          href="/privacidade"
          className="underline underline-offset-2"
          onClick={() => setReopen(false)}
        >
          política de privacidade
        </Link>
        .
      </p>
      <div className="flex gap-3 font-bold">
        <button
          type="button"
          className="min-h-11 flex-1 cursor-pointer rounded-full border"
          onClick={() => choose("denied")}
        >
          Recusar
        </button>
        <button
          type="button"
          className="min-h-11 flex-1 cursor-pointer rounded-full bg-[#FFCD38]"
          onClick={() => choose("granted")}
        >
          Aceitar
        </button>
      </div>
    </aside>
  );
}
