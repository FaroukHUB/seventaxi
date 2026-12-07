import type { MagArticle } from "../types";
import { VISIT_REGION, IDFM, RATP } from "../links";

export const article: MagArticle = {
  slug: "la-defense-bezons-transport-groupe",
  category: "Pratique",
  title: "La Défense et Bezons : transport de groupe pour séminaires et hôtels",
  description:
    "Séminaires, délégations, clients d'hôtels à La Défense et Bezons : accès en transports, organisation des transferts et taxi van 8 places vers aéroports, gares et rendez-vous.",
  intro:
    "La Défense, premier quartier d'affaires d'Europe, et Bezons, juste à côté, accueillent chaque jour des séminaires, des délégations et des clients d'hôtels. Voici comment organiser leurs déplacements sans perdre de temps.",
  image: "/images/mag/la-defense.jpg",
  imageAlt: "Quartier d'affaires de La Défense avec la Grande Arche et les tours",
  readingMinutes: 5,
  publishedAt: "2026-12-07",
  keywords: ["taxi La Défense 8 places", "taxi van Bezons", "transport séminaire La Défense", "taxi groupe hôtel La Défense", "navette entreprise La Défense", "taxi Bezons aéroport"],
  essentials: [
    "Le tramway T2 relie Bezons à La Défense.",
    "La Défense est desservie par le RER A, le RER E, la ligne 1 et le Transilien.",
    "Pour une délégation avec bagages, un van 8 places évite plusieurs voitures.",
    "Facture détaillée par course ou facture mensuelle pour les partenaires.",
  ],
  sections: [
    {
      title: "Accès en transports en commun",
      table: {
        head: ["Ligne", "Utile pour"],
        rows: [
          ["RER A", "Centre de Paris (Étoile, Auber, Châtelet), Nation, Marne-la-Vallée"],
          ["RER E", "Saint-Lazare, Magenta (Gare du Nord / Gare de l'Est)"],
          ["Métro ligne 1", "Champs-Élysées, Louvre, Bastille"],
          ["Tramway T2", "Bezons, Courbevoie, Issy, Porte de Versailles"],
          ["Transilien L et U", "Saint-Lazare, Saint-Quentin-en-Yvelines"],
        ],
      },
    },
    {
      title: "Un seul véhicule pour toute l'équipe",
      paragraphs: ["Pour emmener une délégation à l'aéroport avec ses bagages, ou enchaîner plusieurs rendez-vous, un van 8 places évite de commander plusieurs voitures et de perdre du monde en route."],
      image: { src: "/images/mag/equipe-affaires.jpg", alt: "Hall d'une tour de bureaux avec des valises à roulettes", caption: "Séminaires et délégations : un seul véhicule pour toute l'équipe (image d'illustration)." },
    },
    {
      title: "Pour les hôtels et entreprises",
      list: [
        "Réservation par la réception de l'hôtel, l'assistante ou le service voyages.",
        "Accueil des invités à l'aéroport ou à la gare avec pancarte.",
        "Facture détaillée pour chaque course, ou facture mensuelle regroupée.",
        "Paiement à bord ou en ligne.",
      ],
      tips: ["Contactez-nous via l'espace hôtels & entreprises de la page Contact pour mettre en place un partenariat."],
    },
  ],
  faq: [
    ["Peut-on réserver pour un client de l'hôtel ?", "Oui, la réception peut réserver au nom du client et recevoir la confirmation."],
    ["Délivrez-vous des factures pour les notes de frais ?", "Oui, une facture détaillée est envoyée par e-mail pour chaque course."],
    ["Combien de personnes dans le van ?", "Jusqu'à 7 ou 8 passagers selon la configuration, avec leurs bagages."],
  ],
  sources: [{ label: "Paris La Défense (site officiel du quartier)", href: "https://parisladefense.com" }, IDFM, RATP, VISIT_REGION],
};
