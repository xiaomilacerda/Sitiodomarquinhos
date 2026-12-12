import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ["/", "/privacidade"].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
