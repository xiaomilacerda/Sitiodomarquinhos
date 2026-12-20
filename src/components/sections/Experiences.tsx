import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Flame,
  MapPin,
  Waves,
  UsersRound,
  Goal,
} from "lucide-react";
import { site } from "@/config/site";
import MediaFrame from "../ui/MediaFrame";
import Contact from "../ui/Contact";

function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 160 160" aria-hidden>
      <circle cx="80" cy="80" r="79" fill="#ffcd38" />
      <defs>
        <path id="selo" d="M80 80m-57 0a57 57 0 1 1 114 0a57 57 0 1 1 -114 0" />
      </defs>
      <text fill="#082c35" fontSize="13" fontWeight="800" letterSpacing="2.2">
        <textPath href="#selo" textLength="355">
          GRAVATAÍ • RIO GRANDE DO SUL •{" "}
        </textPath>
      </text>
      <g fill="none" stroke="#082c35" strokeWidth="4" strokeLinecap="round">
        <path d="M60 85a20 20 0 0 1 40 0M46 96q9-7 23 0t22 0t23 0M55 107q7-5 18 0t18 0t15 0" />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d="M80 46V55"
            transform={`rotate(${(i - 4) * 22.5} 80 84)`}
          />
        ))}
      </g>
    </svg>
  );
}
function Wave() {
  return (
    <svg
      className="wave"
      preserveAspectRatio="none"
      viewBox="0 0 1440 120"
      aria-hidden
    >
      <path fill="#62e1d4" d="M0 90Q298 -30 731 51T1440 20V120H0Z" />
      <path fill="#075744" d="M0 55Q296 141 735 52T1440 63V121H0Z" />
    </svg>
  );
}
export default function Experiences() {
  return (
    <>
      <section className="wrap split space" id="sitio">
        <div className="art">
          <div className="crop">
            <MediaFrame
              item={site.welcome}
              sizes="(max-width: 760px) 90vw, 46vw"
            />
          </div>
          <Stamp />
        </div>
        <div className="copy">
          <div className="eyebrow">
            <MapPin size={19} />
            Gravataí, RS
          </div>
          <h2>
            Bem-vindo ao <span>Sítio do Marquinhos.</span>
          </h2>
          <p>
            O Sítio do Marquinhos é um parque aquático no bairro Neópolis, em
            Gravataí, na região metropolitana de Porto Alegre. Reúna a família
            para um dia de piscinas, churrasco, esporte e descanso em meio à
            natureza. Tem espaço para quem prefere brincar na água, ficar à
            sombra ou aproveitar um almoço com os amigos.
          </p>
          <a className="text-link" href="#experiencias">
            Explore o Sítio <ArrowDown size={19} />
          </a>
        </div>
      </section>
      <section id="experiencias" className="dive">
        <div className="panorama">
          <div className="water">
            <MediaFrame item={site.dive} sizes="100vw" />
          </div>
          <div className="wrap copy">
            <div className="eyebrow">
              <Waves /> Piscinas
            </div>
            <h2>Mergulhe nessa experiência.</h2>
            <p>
              {site.pools} em Gravataí. Entre um mergulho e outro, sempre cabe
              mais uma brincadeira. {site.slides}
            </p>
            <Link className="pill sun" href="/parque-aquatico" prefetch={false}>
              Conheça as piscinas <ArrowUpRight size={18} />
            </Link>
          </div>
          <Wave />
        </div>
      </section>
      <section className="forest" id="churrasqueiras">
        <div className="wrap split space">
          <div className="copy">
            <div className="eyebrow">
              <Flame size={20} />
              {site.barbecue}
            </div>
            <h2>
              Todo mundo <span>à mesa.</span>
            </h2>
            <p>
              Enquanto a brasa esquenta, a conversa corre solta. O parque tem
              churrasqueiras com mesas e bancos, espaços cobertos e áreas
              arborizadas. É uma opção para quem busca um lugar para churrasco
              em Gravataí e quer aproveitar as piscinas no mesmo passeio.
              Consulte a equipe sobre disponibilidade e o que levar.
            </p>
            <Contact
              intent="groups"
              source="churrasqueiras"
              className="text-link"
              fallback={
                <>
                  Perguntar no Instagram <ArrowUpRight />
                </>
              }
            >
              Planejar um encontro <ArrowUpRight />
            </Contact>
            <Link className="text-link" href="/churrasqueiras" prefetch={false}>
              Conheça os espaços de churrasco <ArrowUpRight />
            </Link>
          </div>
          <div className="crop">
            <MediaFrame
              item={site.lunch}
              sizes="(max-width: 760px) 90vw, 42vw"
            />
          </div>
        </div>
      </section>
      {[site.nature, site.sports].map(
        (feature, idx) =>
          feature && (
            <section
              key={feature.title}
              className={
                idx ? "wrap split space sports-feature" : "wrap split space"
              }
              id={idx ? "esportes" : "natureza"}
            >
              <div className="crop">
                <MediaFrame
                  item={feature.image}
                  sizes="(max-width:760px) 90vw,45vw"
                />
              </div>
              <div className="copy">
                {idx === 1 && (
                  <div className="eyebrow">
                    <Goal size={20} /> Campo de futebol gramado
                  </div>
                )}
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </div>
            </section>
          ),
      )}
      <section
        id="mais-lazer"
        className="leisure-section"
        aria-labelledby="lazer-heading"
      >
        <div className="wrap">
          <div className="copy">
            <h2 id="lazer-heading">Muito além das piscinas.</h2>
            <p>
              Escolha como aproveitar cada momento do dia em família. Além das
              piscinas, o Sítio oferece futebol no gramado, vôlei, espaço
              infantil, sinuca e um espaço de convivência com palco para shows
              ao vivo.
            </p>
          </div>
          <div className="leisure-grid">
            {site.leisure.map((activity) => (
              <article key={activity.title} className="leisure-card">
                <div className="leisure-photo">
                  <MediaFrame
                    item={activity.image}
                    sizes="(max-width: 760px) 44vw, (max-width: 1100px) 44vw, 22vw"
                  />
                </div>
                <div className="leisure-copy">
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="eventos" className="bg-sun">
        <div className="wrap">
          <div>
            <div className="eyebrow">
              <UsersRound size={20} />
              Eventos e confraternizações
            </div>
            <h2>Vai reunir a turma?</h2>
            <p>
              {site.events.details ??
                "Conte a data e o número de pessoas para consultar disponibilidade e pedir um orçamento."}
            </p>
          </div>
          <Contact
            source="eventos"
            intent="events"
            className="pill ink-btn"
            fallback={
              <>
                Consultar pelo Instagram
                <ArrowUpRight size={19} />
              </>
            }
          >
            Pedir orçamento
            <ArrowUpRight size={19} />
          </Contact>
        </div>
      </section>
    </>
  );
}
