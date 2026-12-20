import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin, Ticket } from "lucide-react";
import { guides, type Guide } from "@/config/guides";
import { site } from "@/config/site";
import { siteUrl } from "@/lib/seo";
import MediaFrame from "../ui/MediaFrame";
import Contact from "../ui/Contact";
import Brand from "../ui/Brand";
import { AnalyticsPreferences } from "../ui/Consent";

export default function VisitorGuide({ guide }: { guide: Guide }) {
  const breadcrumb = siteUrl && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteUrl + "/" },
      {
        "@type": "ListItem",
        position: 2,
        name: guide.label,
        item: siteUrl + guide.path,
      },
    ],
  };
  return (
    <>
      {breadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <div role="banner" className="guide-top">
        <div className="wrap guide-nav">
          <Brand />
          <Link href="/">
            <ArrowLeft size={18} /> Voltar ao início
          </Link>
          <Contact
            intent="tickets"
            source="guia-cabecalho"
            className="pill sun"
          >
            <Ticket size={18} /> Comprar ingresso
          </Contact>
        </div>
      </div>
      <main id="conteudo" className="guide-main">
        <div className="wrap">
          <nav aria-label="Caminho da página" className="guide-breadcrumb">
            <Link href="/">Início</Link>
            <span aria-hidden> / </span>
            <span aria-current="page">{guide.label}</span>
          </nav>
          <div className="guide-intro">
            <div>
              <div className="eyebrow">
                <MapPin size={18} /> Gravataí, RS
              </div>
              <h1>{guide.heading}</h1>
              <p>{guide.intro}</p>
              <Contact
                intent={guide.path === "/churrasqueiras" ? "barbecue" : "tickets"}
                source="guia-introducao"
                className="pill sun"
              >
                <Ticket size={18} aria-hidden /> {guide.path === "/churrasqueiras" ? "Consultar churrasqueiras" : "Comprar ingresso"}
              </Contact>
            </div>
            <div className="guide-cover">
              <MediaFrame
                item={guide.image}
                sizes="(max-width:760px) 90vw, 50vw"
                priority
              />
            </div>
          </div>
          <div className="guide-content">
            {guide.sections.map((section) => (
              <section className="guide-section" key={section.heading}>
                <div>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.directions && (
                    <a
                      className="text-link"
                      href={site.location.route}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Traçar rota no Google Maps <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
                {section.image && (
                  <div className="guide-photo">
                    <MediaFrame
                      item={section.image}
                      sizes="(max-width:760px) 90vw, 38vw"
                    />
                  </div>
                )}
              </section>
            ))}
          </div>
          <section className="guide-related">
            <h2>Planeje sua visita</h2>
            <div className="guide-links">
              {guides
                .filter((g) => g.path !== guide.path)
                .map((g) => (
                  <Link key={g.path} href={g.path}>
                    {g.label}
                    <ArrowUpRight size={18} />
                  </Link>
                ))}
              <Link href="/#galeria">
                Fotos do parque
                <ArrowUpRight size={18} />
              </Link>
            </div>
            <Contact intent="tickets" source="guia-final" className="pill sun">
              <Ticket size={18} /> Comprar ingresso
            </Contact>
          </section>
        </div>
      </main>
      <footer>
        <div className="wrap guide-footer">
          <Brand />
          <div>
            <strong>{site.name}</strong>
            <p>{site.location.address}</p>
            <a href="tel:+5551999668727">{site.phone}</a>
          </div>
          <div>
            <Link href="/">Página inicial</Link>
            <Link href="/privacidade">Política de privacidade</Link>
            <AnalyticsPreferences />
          </div>
        </div>
      </footer>
    </>
  );
}
