import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  CarFront,
  Ticket,
  MapPin,
  Navigation,
  Users,
  ChevronDown,
} from "lucide-react";
import { site } from "@/config/site";
import MediaFrame from "../ui/MediaFrame";
import Contact from "../ui/Contact";

export default function Visit() {
  const location = site.location;
  return (
    <>
      <section id="visita" className="visit">
        <div className="wrap split space">
          <div className="copy">
            <div className="eyebrow">
              <CalendarDays size={20} />
              Ingressos e informações
            </div>
            <h2>
              Garanta <span>seu ingresso.</span>
            </h2>
            <Contact
              intent="tickets"
              source="ingressos"
              className="pill sun ticket-cta"
              fallback={
                <>
                  Comprar ingresso <ArrowUpRight size={19} />
                </>
              }
            >
              Comprar ingresso <ArrowUpRight size={19} />
            </Contact>
            <Link href="/ingressos" className="text-link" prefetch={false}>
              Horários, endereço e orientações <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="faq">
            <details open>
              <summary>
                <Clock />
                Funcionamento
                <ChevronDown />
              </summary>
              <p>
                {site.hours}, segundo o{" "}
                <a href={site.instagram}>Instagram do Sítio</a>. Confirme a
                abertura na data da visita antes de sair.
              </p>
            </details>
            <details>
              <summary>
                <Ticket />
                Ingressos e pagamento
                <ChevronDown />
              </summary>
              <p>
                {site.tickets ??
                  "Consulte os valores para adultos e crianças diretamente com a equipe."}{" "}
                {site.payment ??
                  "Informe a data da visita e a idade das crianças."}
                {" "}<Contact intent="tickets" source="faq-ingressos" className="text-link">Consultar ingressos pelo WhatsApp</Contact>
              </p>
            </details>
            <details>
              <summary>
                <CarFront />
                Estacionamento
                <ChevronDown />
              </summary>
              <p>{site.parking}, conforme divulgado pelo Sítio.</p>
            </details>
            <details>
              <summary>
                <Users />
                Grupos e confraternizações
                <ChevronDown />
              </summary>
              <p>
                Informe a data, o tamanho do grupo e se pretendem usar as
                churrasqueiras.{" "}
                <Contact
                  intent="groups"
                  source="informacoes"
                  fallback="Consultar a equipe pelo Instagram"
                >
                  Consultar a equipe
                </Contact>
                .
              </p>
            </details>
          </div>
        </div>
      </section>
      {site.reviews.length > 0 && (
        <section className="wrap space">
          <h2>Quem já veio</h2>
          {site.reviews.map((r) => (
            <figure className="my-10 text-xl" key={r.source}>
              <blockquote>“{r.text}”</blockquote>
              <figcaption className="mt-3">
                <a className="underline" href={r.source}>
                  {r.author} · {r.date}
                </a>
              </figcaption>
            </figure>
          ))}
        </section>
      )}
      <section id="localizacao" className="wrap space split">
        <div className="copy">
          <div className="eyebrow">
            <MapPin size={20} />
            Como chegar
          </div>
          <h2>
            Nosso canto em <span>Gravataí.</span>
          </h2>
          <p>
            {location?.address ??
              "O Sítio fica em Gravataí, na região metropolitana de Porto Alegre. Antes de pegar a estrada, confirme com a equipe o endereço e a melhor entrada."}
          </p>
          <p>
            <a className="text-link" href="tel:+5551999668727">
              Telefone: {site.phone}
            </a>
          </p>
          <Contact
            intent="visit"
            source="localizacao"
            className="text-link"
            fallback={
              <>
                Confirmar pelo Instagram <ArrowUpRight />
              </>
            }
          >
            Pedir localização <ArrowUpRight />
          </Contact>
        </div>
        <div className="map">
          {location?.embed ? (
            <iframe
              title="Localização do Sítio do Marquinhos"
              loading="lazy"
              src={location.embed}
              referrerPolicy="no-referrer"
            />
          ) : (
            <div aria-hidden className="pin">
              <MapPin size={70} strokeWidth={1.7} />
            </div>
          )}
          <a
            href={location?.route ?? site.mapsSearch}
            target="_blank"
            rel="noreferrer"
            className="pill ink-btn"
          >
            <Navigation size={18} />
            {location ? "Traçar rota" : "Buscar no Google Maps"}
          </a>
        </div>
      </section>
      <section className="invitation">
        <MediaFrame item={site.invitation} sizes="100vw" />
        <div className="wrap copy">
          <h2>
            Vamos passar <br />o dia juntos?
          </h2>
          <Contact
            intent="tickets"
            source="convite"
            className="pill sun ticket-cta"
            fallback={
              <>
                Comprar ingresso <ArrowUpRight size={19} />
              </>
            }
          >
            Comprar ingresso <ArrowUpRight size={19} />
          </Contact>
        </div>
      </section>
    </>
  );
}
