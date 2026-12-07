import type { MagArticle } from "../types";
import { VISIT_REGION, RATP } from "../links";

export const article: MagArticle = {
  slug: "versailles-depuis-paris",
  category: "Excursions",
  title: "Visiter le château de Versailles depuis Paris",
  description:
    "Château de Versailles depuis Paris en groupe : jours d'ouverture, que voir (Galerie des Glaces, jardins, Trianon), programme de la journée et trajet direct en taxi van.",
  intro:
    "À une vingtaine de kilomètres à l'ouest de Paris, le château de Versailles est l'une des visites incontournables d'un séjour en Île-de-France. Voici comment organiser la journée en groupe.",
  image: "/images/mag/versailles-jardins.jpg",
  imageAlt: "Jardins à la française et bassin devant le château de Versailles",
  readingMinutes: 6,
  publishedAt: "2026-12-07",
  keywords: ["taxi Versailles Paris", "excursion Versailles groupe", "taxi van Versailles", "visiter Versailles en famille", "château de Versailles depuis Paris", "Grandes Eaux Versailles"],
  essentials: [
    "Le château est fermé le lundi.",
    "Réservez votre billet en ligne et arrivez à l'ouverture le week-end.",
    "Prévoyez une journée : château, jardins et domaine de Trianon.",
    "Depuis Paris en van : dépose directe place d'Armes, devant les grilles.",
  ],
  sections: [
    {
      title: "Que voir à Versailles",
      list: [
        "Les Grands Appartements du Roi et de la Reine.",
        "La Galerie des Glaces, avec ses 357 miroirs.",
        "Les jardins à la française dessinés par Le Nôtre, et le Grand Canal.",
        "Le Grand Trianon et le Petit Trianon.",
        "Le domaine de Marie-Antoinette et son Hameau.",
      ],
      image: { src: "/images/mag/galerie-glaces.jpg", alt: "Galerie baroque avec miroirs, lustres et dorures", caption: "Les grandes galeries du château méritent qu'on arrive tôt (image d'illustration)." },
    },
    {
      title: "Programme de la journée",
      table: {
        head: ["Heure", "Étape"],
        rows: [
          ["Matin", "Départ de Paris, arrivée à l'ouverture, visite du château"],
          ["Midi", "Déjeuner dans le parc ou en ville"],
          ["Après-midi", "Jardins, Grand Canal, Trianon et domaine de Marie-Antoinette"],
          ["Fin de journée", "Retour vers Paris ou l'hôtel"],
        ],
      },
      paragraphs: ["Certains jours de la belle saison, les jardins accueillent les Grandes Eaux musicales (fontaines en musique) : consultez le programme sur le site officiel du château."],
    },
    {
      title: "Le trajet",
      paragraphs: ["Le RER C dessert la gare de Versailles Château – Rive Gauche, à quelques minutes à pied. En groupe, le trajet direct en van, de votre hôtel jusqu'à la place d'Armes, est plus simple. Pensez à réserver aussi le retour."],
      tips: ["L'Office de Tourisme de Versailles propose des visites et informations sur la ville elle-même : potager du Roi, quartier Saint-Louis, marché Notre-Dame."],
    },
  ],
  faq: [
    ["Quel jour le château de Versailles est-il fermé ?", "Le lundi. Des fermetures exceptionnelles peuvent avoir lieu : vérifiez sur chateauversailles.fr."],
    ["Combien de temps faut-il pour visiter Versailles ?", "Comptez au moins une demi-journée pour le château, et une journée complète pour profiter des jardins et du domaine de Trianon."],
    ["Peut-on faire Paris → Versailles → Paris en taxi van ?", "Oui. Réservez l'aller et le retour en indiquant l'heure de fin de visite souhaitée."],
  ],
  sources: [{ label: "Château de Versailles (site officiel)", href: "https://www.chateauversailles.fr" }, { label: "Office de Tourisme de Versailles", href: "https://www.versailles-tourisme.com" }, VISIT_REGION, RATP],
};
