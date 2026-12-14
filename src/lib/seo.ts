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
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = publicOrigin(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_ENV === "production" && productionHost
      ? `https://${productionHost}`
      : undefined),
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
const title = `${site.name} | Lazer em ${site.city}, ${site.state}`;
const images = [{ url: new URL("/social.png", base), alt: site.name }];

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
  icons: { icon: "/file_00000000c81c820e99d8f509331ab1d7.png", apple: "/file_00000000c81c820e99d8f509331ab1d7.png" },
  ...pageMetadata(title, site.description, "/"),
  robots: { index: indexable, follow: indexable },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  logo: siteUrl && `${siteUrl}/file_00000000c81c820e99d8f509331ab1d7.png`,
  description: site.description,
  url: siteUrl,
  image: siteUrl && `${siteUrl}/social.png`,
  sameAs: [site.instagram, site.facebook],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.state,
    addressCountry: "BR",
  },
};
