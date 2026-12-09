import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { MAG } from "@/lib/mag";
import { LANDING } from "@/lib/landing";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/vehicule", "/tarifs", "/simulateur-prix-taxi", "/contact", "/mag", "/cgv", "/mentions-legales", "/confidentialite"];
  return [
    ...pages.map((p) => ({
      url: `${SITE.url}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : p === "/simulateur-prix-taxi" ? 0.9 : ["/mentions-legales", "/confidentialite", "/cgv"].includes(p) ? 0.3 : 0.8,
    })),
    ...LANDING.map((p) => ({
      url: `${SITE.url}/taxi/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...MAG.map((a) => ({
      url: `${SITE.url}/mag/${a.slug}`,
      lastModified: a.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
