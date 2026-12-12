import localFont from "next/font/local";
import Consent from "@/components/ui/Consent";
import "@/styles/globals.css";
export { metadata } from "@/lib/seo";
export const viewport = { themeColor: "#003e55", viewportFit: "cover" };

const jakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  display: "swap",
  weight: "200 800",
});
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={jakarta.className}>
        <a href="#conteudo" className="skip">
          Ir para o conteúdo
        </a>
        {children}
        <Consent />
      </body>
    </html>
  );
}
