import Motion from "@/components/animations/Motion";
import Experiences from "@/components/sections/Experiences";
import Gallery from "@/components/sections/Gallery";
import Visit from "@/components/sections/Visit";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import { jsonLd, websiteJsonLd } from "@/lib/seo";
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="conteudo">
        <Hero />
        <Experiences />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
