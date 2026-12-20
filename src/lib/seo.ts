import type { Metadata } from "next";
import { site } from "@/config/site";

function publicOrigin(value?: string) {
  if (!value || !URL.canParse(value)) return;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    !url.hostname.includes(".") ||
    url.hostname === "127.0.0.1"
  )
    return;
  return url.origin;
}

// A Vercel fornece o domínio estável separadamente da URL efêmera do deploy.
const officialOrigin = "https://www.sitiodomarquinhos.com.br";
export const siteUrl = publicOrigin(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV === "production" ? officialOrigin : undefined),
);
export const indexable =
  !!siteUrl &&
  process.env.NODE_ENV === "production" &&
  (process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : process.env.ALLOW_INDEXING === "true");

const base = new URL(
  siteUrl ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000"),
);
const title = `${site.name} | Parque aquático em ${site.city}, ${site.state}`;
const images = [
  {
    url: new URL("/social-parque-aquatico.jpg", base),
    alt: "Vista aérea das piscinas e tobogãs do Sítio do Marquinhos em Gravataí",
    width: 1200,
    height: 630,
  },
];

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = siteUrl ? new URL(path, siteUrl) : undefined;
  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      title,
      description,
      images,
      url,
      type: "website",
      siteName: site.name,
      locale: "pt_BR",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const metadata: Metadata = {
  metadataBase: base,
  icons: {
    icon: [{ url: "/favicon-48.png", sizes: "48x48", type: "image/png" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "192x192", type: "image/png" },
    ],
  },
  ...pageMetadata(title, site.description, "/"),
  robots: {
    index: indexable,
    follow: indexable,
    ...(indexable && {
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    }),
  },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AmusementPark"],
  "@id": siteUrl && `${siteUrl}/#parque`,
  name: site.name,
  logo: siteUrl && `${siteUrl}/apple-touch-icon.png`,
  description: site.description,
  url: siteUrl,
  telephone: site.phone,
  hasMap: site.mapsSearch,
  image: siteUrl && [
    `${siteUrl}/social-parque-aquatico.jpg`,
    `${siteUrl}/images/acervo/aerea-01-tres-piscinas-vista-superior.webp`,
    `${siteUrl}/images/acervo/churrasqueiras-01-espaco-coberto-mesas-e-bancos.webp`,
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "19:00",
  },
  sameAs: [site.instagram, site.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.streetAddress,
    addressLocality: site.city,
    addressRegion: site.state,
    postalCode: site.postalCode,
    addressCountry: "BR",
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteUrl && `${siteUrl}/#website`,
  name: site.name,
  alternateName: "Sítio do Marquinhos Parque Aquático",
  url: siteUrl,
  inLanguage: "pt-BR",
  publisher: siteUrl && { "@id": `${siteUrl}/#parque` },
};

export const publicPaths = [
  "/",
  "/parque-aquatico",
  "/churrasqueiras",
  "/ingressos",
  "/privacidade",
] as const;
