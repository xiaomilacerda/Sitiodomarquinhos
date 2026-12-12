import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnalyticsPreferences } from "@/components/ui/Consent";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  `Política de privacidade | ${site.name}`,
  "Entenda como o site do Sítio do Marquinhos trata seus dados de navegação e como escolher suas preferências de cookies.",
  "/privacidade",
);

export default function Privacy() {
  return (
    <main id="conteudo" className="min-h-screen bg-[#F7F9F5] text-[#082C35]">
      <article className="mx-auto max-w-3xl px-6 py-12 leading-relaxed sm:px-10 sm:py-20 sm:text-lg [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:mb-4">
        <Link
          className="inline-flex min-h-11 items-center gap-3 font-bold hover:underline"
          href="/"
        >
          <ArrowLeft aria-hidden size={20} />
          {site.name}
        </Link>
        <h1 className="my-10 text-[clamp(2rem,7vw,4rem)] leading-[1.08] font-extrabold tracking-tight">
          Política de privacidade
        </h1>
        <h2>Quando você visita o site</h2>
        <p>
          Para carregar as páginas e proteger o serviço, o provedor de
          hospedagem pode registrar dados técnicos, como endereço IP, horário,
          navegador e página solicitada. Você pode navegar sem cadastro e sem
          aceitar cookies de análise.
        </p>
        <h2>Cookies e preferências</h2>
        <p>
          Quando a análise de visitas está disponível, pedimos sua permissão
          antes de carregar o Google Analytics. Guardamos a sua escolha neste
          navegador até você alterá-la ou limpar os dados do site. Se o
          navegador bloquear o armazenamento, a escolha pode valer apenas
          durante a visita.
        </p>
        <p>
          Com a sua autorização, o Google Analytics pode usar cookies e
          identificadores de dispositivo para medir visitas e entender quais
          seções geram cliques no WhatsApp. Registramos a seção de origem e o
          assunto do botão, sem enviar o conteúdo das conversas. O Google pode
          processar dados fora do Brasil, conforme a{" "}
          <a
            className="underline"
            href="https://policies.google.com/privacy?hl=pt-BR"
            rel="noreferrer"
          >
            política de privacidade do Google
          </a>
          .
        </p>
        <p>
          Para retirar a permissão, abra as preferências e selecione “Recusar”.
          Se a opção não aparecer, a análise está desativada.
        </p>
        <AnalyticsPreferences />
        <h2>Ao sair do site</h2>
        <p>
          Serviços externos, como mapas, redes sociais e WhatsApp, seguem suas
          próprias políticas. Ao abrir um link de conversa, você pode revisar o
          texto sugerido antes de enviá-lo. Evite compartilhar dados sensíveis.
        </p>
        <h2>Seus direitos e contato</h2>
        <p>
          Para tirar dúvidas ou pedir acesso, correção ou exclusão de dados
          pessoais, fale com a equipe do {site.name} pelo{" "}
          <a className="underline" href={site.instagram} rel="noreferrer">
            Instagram do Sítio
          </a>
          .
        </p>
      </article>
    </main>
  );
}
