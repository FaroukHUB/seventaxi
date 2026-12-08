/**
 * Pages « trajet / service » (modèle G7 : une page par besoin).
 * Les jetons {{cdgRiveDroite}}, {{extraPassenger}}… sont remplacés par les tarifs de l'admin.
 */
export type LandingPage = {
  slug: string; // URL : /taxi/<slug>
  menuLabel: string; // libellé court (grille d'accueil, liens)
  title: string; // <title> SEO (≤ 65 caractères)
  description: string; // meta description (≈ 155 caractères)
  h1: string;
  kicker: string; // sur-titre
  intro: string;
  image: string; // image existante dans /public/images
  imageAlt: string;
  pmrOnly?: boolean; // masquée si l'offre PMR est désactivée
  highlights: [string, string][]; // 3 à 4 points forts [titre, texte]
  price?: { caption?: string; head: string[]; rows: string[][]; note?: string }; // tableau de prix (jetons)
  sections: { title: string; paragraphs?: string[]; list?: string[] }[];
  faq: [string, string][];
  related: string[]; // slugs d'autres pages /taxi/…
  magSlug?: string; // article du Mag lié
};
