import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { MAG } from "@/lib/mag";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/vehicule", "/tarifs", "/contact", "/mag", "/cgv", "/mentions-legales", "/confidentialite"];
  return [
    ...pages.map((p) => ({
      url: `${SITE.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p.length < 12 ? 0.8 : 0.3,
    })),
    ...MAG.map((a) => ({
      url: `${SITE.url}/mag/${a.slug}`,
      lastModified: a.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
