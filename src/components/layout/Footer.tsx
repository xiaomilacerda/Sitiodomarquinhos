import Pause from "../ui/Pause";
import { ArrowUp, ArrowUpRight, Ticket } from "lucide-react";
import Link from "next/link";
import { site, navigation } from "@/config/site";
import { whatsappAvailable } from "@/lib/contact";
import Brand from "../ui/Brand";
import { AnalyticsPreferences } from "../ui/Consent";
import Contact from "../ui/Contact";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <Brand />
          <nav aria-label="Rodapé">
            {navigation.slice(1).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
            <a href="#eventos">Eventos</a>
            <Link href="/parque-aquatico" prefetch={false}>
              Piscinas e tobogãs
            </Link>
            <Link href="/churrasqueiras" prefetch={false}>
              Churrasqueiras e lazer
            </Link>
            <Link href="/ingressos" prefetch={false}>
              Ingressos e como chegar
            </Link>
          </nav>
          <div className="socials">
            <a href={site.instagram}>
              Instagram <ArrowUpRight size={16} />
            </a>
            <a href={site.facebook}>
              Facebook <ArrowUpRight size={16} />
            </a>
            {whatsappAvailable && (
              <Contact source="rodape" intent="general">
                WhatsApp <ArrowUpRight size={16} />
              </Contact>
            )}
          </div>
          <a className="round" href="#inicio" aria-label="Voltar ao início">
            <ArrowUp />
          </a>
        </div>
        <div className="foot-base">
          <span>
            © {site.name} · {site.streetAddress}, Gravataí, RS ·{" "}
            <a href="tel:+5551999668727">{site.phone}</a>
          </span>
          <Pause />
          <Link href="/privacidade">Política de privacidade</Link>
          <AnalyticsPreferences />
        </div>
      </div>
      {whatsappAvailable && (
        <Contact
          source="flutuante"
          intent="tickets"
          className="floating ticket-floating ticket-cta"
          aria-label="Comprar ingresso pelo WhatsApp"
        >
          <Ticket size={22} /> <span>Comprar ingresso</span>
        </Contact>
      )}
    </footer>
  );
}
