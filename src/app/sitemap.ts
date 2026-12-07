import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/vehicule", "/tarifs", "/contact", "/cgv", "/mentions-legales", "/confidentialite"];
  return pages.map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.length < 12 ? 0.8 : 0.3,
  }));
}
