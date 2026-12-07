import type { MagArticle } from "../types";
import { VISIT_REGION, PARIS_AEROPORT, RATP } from "../links";

export const article: MagArticle = {
  slug: "disneyland-paris-en-taxi-van",
  category: "Excursions",
  title: "Disneyland Paris en taxi van depuis Paris ou l'aéroport",
  description:
    "Aller à Disneyland Paris en famille ou en groupe : RER A, navettes ou van 7/8 places depuis Paris, Roissy-CDG et Orly. Check-list pour la journée et conseils pratiques.",
  intro:
    "Disneyland Paris se trouve à Marne-la-Vallée, à une quarantaine de kilomètres à l'est de Paris. En famille, avec des poussettes et des valises, le trajet direct en van évite les correspondances et permet d'arriver reposé.",
  image: "/images/mag/famille-resort.jpg",
  imageAlt: "Feu d'artifice au-dessus d'un hôtel illuminé, valises à l'entrée",
  readingMinutes: 5,
  publishedAt: "2026-12-07",
  keywords: ["taxi Disneyland Paris", "taxi van Disneyland famille", "transfert CDG Disneyland", "taxi 8 places Disneyland", "aller à Disneyland depuis Paris", "Marne-la-Vallée taxi"],
  essentials: [
    "Depuis Roissy-CDG, la route est directe, sans traverser Paris.",
    "En transports : RER A jusqu'à Marne-la-Vallée – Chessy.",
    "Pensez aux sièges enfants et au nombre de poussettes lors de la réservation.",
    "Réservez aussi le retour, en fin de journée la demande est forte.",
  ],
  sections: [
    {
      title: "Comment y aller",
      table: {
        head: ["Départ", "Transports en commun", "Taxi van"],
        rows: [
          ["Paris", "RER A, direction Marne-la-Vallée – Chessy", "Porte à porte, devant l'hôtel ou l'entrée des parcs"],
          ["Roissy-CDG", "TGV ou navettes selon horaires", "Route directe, sans passer par Paris"],
          ["Orly", "Plusieurs correspondances", "Route directe par l'est de l'Île-de-France"],
        ],
      },
      paragraphs: ["La durée en voiture dépend beaucoup du trafic sur l'autoroute A4 : prévoyez de la marge, surtout le vendredi soir et le dimanche."],
    },
    {
      title: "Check-list pour la journée",
      image: { src: "/images/mag/van-famille.jpg", alt: "Intérieur d'un van spacieux avec siège enfant et sacs", caption: "En van, toute la famille voyage ensemble avec ses affaires (image d'illustration)." },
      list: [
        "Billets et réservations d'attractions téléchargés sur le téléphone.",
        "Poussette pliable, vêtements de pluie, gourdes.",
        "Batterie externe : l'application du parc est très utilisée.",
        "Sièges ou rehausseurs enfants demandés à la réservation.",
        "Heure de retour convenue à l'avance.",
      ],
      tips: ["Les horaires d'ouverture des parcs varient selon la saison : consultez le site officiel avant de fixer l'heure de départ."],
    },
  ],
  faq: [
    ["Combien de temps entre Paris et Disneyland en voiture ?", "Hors embouteillages, il faut généralement compter moins d'une heure. Aux heures de pointe, la durée peut nettement augmenter."],
    ["Le prix du taxi vers Disneyland est-il au forfait ?", "Non, les forfaits officiels concernent les trajets entre Paris et les aéroports. Pour Disneyland, demandez-nous une estimation avant de réserver."],
    ["Peut-on emporter des poussettes et des valises ?", "Oui, le van dispose d'un grand coffre. Indiquez le nombre de poussettes et de valises pour que tout rentre."],
  ],
  sources: [{ label: "Disneyland Paris (site officiel)", href: "https://www.disneylandparis.com" }, VISIT_REGION, RATP, PARIS_AEROPORT],
};
