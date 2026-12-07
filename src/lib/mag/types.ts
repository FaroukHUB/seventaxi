export type MagLink = { label: string; href: string; note?: string };
export type MagTable = { caption?: string; head: string[]; rows: string[][] };
export type MagSection = {
  title: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: MagTable;
  tips?: string[]; // encadré « Bon à savoir »
  image?: { src: string; alt: string; caption: string };
  links?: MagLink[];
};
export type MagArticle = {
  slug: string;
  category: "Sortir" | "Aéroports" | "Excursions" | "Pratique";
  title: string;
  description: string; // meta description (≈ 150 caractères)
  intro: string;
  image: string;
  imageAlt: string;
  readingMinutes: number;
  publishedAt: string; // AAAA-MM-JJ
  keywords: string[];
  essentials: string[]; // « L'essentiel » en tête d'article
  sections: MagSection[];
  faq: [string, string][];
  sources: MagLink[];
};
