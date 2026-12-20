import type { MetadataRoute } from "next";
import { indexable, publicPaths, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || !indexable) return [];
  return publicPaths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
