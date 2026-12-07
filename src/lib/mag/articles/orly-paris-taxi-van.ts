import type { MagArticle } from "../types";
import { PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "orly-paris-taxi-van",
  category: "Aéroports",
  title: "Aéroport d'Orly : rejoindre Paris à plusieurs",
  description:
    "Orly vers Paris en groupe ou en famille : métro ligne 14, Orlybus, Orlyval, taxi au forfait rive droite ou rive gauche. Tableau comparatif et conseils.",
  intro:
    "L'aéroport d'Orly est le plus proche de Paris, à une quinzaine de kilomètres au sud. Depuis l'arrivée de la ligne 14 du métro, les options ont changé. Voici comment rejoindre la capitale quand on voyage à plusieurs.",
  image: "/images/mag/orly-decollage.jpg",
  imageAlt: "Avion au décollage au crépuscule au-dessus d'un aéroport",
  readingMinutes: 5,
  publishedAt: "2026-12-07",
  keywords: ["taxi Orly Paris groupe", "taxi van Orly", "taxi 8 places Orly", "transfert Orly famille", "forfait taxi Orly", "ligne 14 Orly"],
  essentials: [
    "Taxi Orly ↔ Paris : forfait de {{orlyRiveGauche}} (rive gauche) ou {{orlyRiveDroite}} (rive droite).",
    "La ligne 14 relie Orly au centre de Paris sans changement.",
    "En groupe avec bagages, un van 7/8 places évite de prendre deux taxis.",
  ],
  sections: [
    {
      title: "Les transports en commun",
      list: [
        "Métro ligne 14 : depuis 2024, elle dessert directement l'aéroport et rejoint notamment Gare de Lyon, Châtelet et Saint-Lazare sans changement.",
        "Orlybus : relie l'aéroport à Denfert-Rochereau.",
        "Orlyval : métro automatique jusqu'à la gare d'Antony, pour continuer en RER B.",
      ],
      paragraphs: ["Ce sont de bonnes solutions en voyageant léger. Avec des enfants, des poussettes et de grosses valises, les couloirs et escaliers restent contraignants."],
      image: { src: "/images/mag/orly-terminal.jpg", alt: "Terminal d'aéroport lumineux avec vue sur les avions", caption: "Orly est l'aéroport le plus proche du centre de Paris (image d'illustration)." },
    },
    {
      title: "Le taxi au forfait",
      paragraphs: ["Comme pour Roissy, les trajets en taxi entre Orly et Paris sont au forfait, bagages compris, quel que soit le trafic."],
      table: {
        head: ["Trajet", "Forfait", "Par passager à partir du 5e"],
        rows: [
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}}", "{{extraPassenger}}"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}}", "{{extraPassenger}}"],
        ],
      },
      tips: ["Communiquez votre numéro de vol pour que l'heure de prise en charge suive l'atterrissage.", "Pour un départ très matinal, réservez la veille au plus tard."],
    },
  ],
  faq: [
    ["Combien coûte un taxi d'Orly à Paris ?", "{{orlyRiveGauche}} pour la rive gauche et {{orlyRiveDroite}} pour la rive droite, bagages compris, avec un supplément de {{extraPassenger}} par passager à partir du 5e."],
    ["Orly ou Roissy, lequel est le plus proche de Paris ?", "Orly, au sud, est plus proche du centre de Paris que Roissy-Charles de Gaulle, situé au nord-est."],
    ["Peut-on aller d'Orly à Roissy-CDG en taxi ?", "Oui, c'est un trajet direct par les autoroutes de contournement. Demandez-nous une estimation."],
  ],
  sources: [PARIS_AEROPORT, RATP, IDFM, PREFECTURE],
};
