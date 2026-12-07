import type { MagArticle } from "../types";
import { OT_PARIS, PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "roissy-cdg-paris-en-groupe",
  category: "Aéroports",
  title: "Roissy-CDG → Paris en groupe : taxi van, RER ou navette ?",
  description:
    "Arriver à Roissy-Charles de Gaulle à plusieurs avec des valises : comparatif RER B, Roissybus et taxi van 7/8 places au forfait, tableau des prix taxis et conseils d'accueil.",
  intro:
    "Vous atterrissez à Roissy-Charles de Gaulle à 5, 6 ou 8 personnes avec des valises ? L'aéroport se trouve à environ 25 km au nord-est de Paris. Voici les options pour rejoindre la capitale, comparées honnêtement, et comment choisir la plus simple pour un groupe.",
  image: "/images/mag/aeroport-arrivees.jpg",
  imageAlt: "Hall des arrivées d'un aéroport avec un chariot de valises",
  readingMinutes: 6,
  publishedAt: "2026-12-07",
  keywords: ["taxi groupe Roissy CDG", "taxi van CDG Paris", "taxi 8 places aéroport Charles de Gaulle", "transfert aéroport CDG famille", "forfait taxi Roissy Paris", "RER B ou taxi"],
  essentials: [
    "Taxi entre Roissy-CDG et Paris : forfait de {{cdgRiveDroite}} (rive droite) ou {{cdgRiveGauche}} (rive gauche), bagages inclus.",
    "Supplément de {{extraPassenger}} par passager à partir du 5e.",
    "Un van 7/8 places remplace deux berlines : le groupe reste ensemble.",
    "Donnez votre numéro de vol : la prise en charge suit l'heure réelle d'atterrissage.",
  ],
  sections: [
    {
      title: "Comparatif des options",
      table: {
        head: ["Option", "Arrivée dans Paris", "Avec bagages", "En groupe"],
        rows: [
          ["RER B", "Gare du Nord, Châtelet, Saint-Michel…", "Escaliers et affluence aux heures de pointe", "Économique, mais correspondances à prévoir"],
          ["Roissybus", "Opéra", "Soute à bagages", "Pratique si l'hôtel est proche de l'Opéra"],
          ["2 taxis classiques", "Porte à porte", "Coffres limités", "Groupe séparé, deux forfaits"],
          ["1 taxi van 7/8 places", "Porte à porte", "Grand coffre", "Tout le monde ensemble, un seul forfait + suppléments"],
        ],
      },
    },
    {
      title: "Le RER B",
      paragraphs: [
        "Le RER B relie les terminaux de Roissy-CDG au centre de Paris. C'est la solution la moins chère pour une personne seule, mais en groupe avec de grosses valises, les escaliers, les correspondances et l'affluence deviennent vite pénibles. Consultez l'info trafic avant de partir.",
      ],
      links: [RATP],
    },
    {
      title: "Le forfait taxi Roissy-CDG ↔ Paris",
      paragraphs: [
        "Entre Roissy-CDG et Paris, les taxis appliquent un forfait fixé par arrêté : un prix pour Paris rive droite, un autre pour la rive gauche, bagages compris, quel que soit le trafic.",
      ],
      table: {
        caption: "Forfaits en vigueur appliqués par Seven Taxi",
        head: ["Trajet", "Prix (jusqu'à 4 passagers)", "Par passager supplémentaire"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}", "{{extraPassenger}}"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}", "{{extraPassenger}}"],
        ],
      },
      image: { src: "/images/mag/van-bagages.jpg", alt: "Van noir chargé de valises devant un terminal d'aéroport", caption: "Un seul véhicule pour le groupe et toutes les valises (image d'illustration)." },
    },
    {
      title: "Nos conseils pour une arrivée sans stress",
      list: [
        "Réservez à l'avance en indiquant votre numéro de vol.",
        "Indiquez le nombre exact de passagers et de valises (cabine et soute).",
        "Demandez l'accueil avec pancarte à votre nom dans le hall d'arrivée.",
        "Précisez si vous avez besoin d'un siège enfant ou d'un accès fauteuil roulant.",
        "Gardez votre téléphone allumé à l'atterrissage pour être joint facilement.",
      ],
      tips: ["Roissy-CDG compte plusieurs terminaux éloignés les uns des autres : vérifiez le vôtre sur le site de Paris Aéroport."],
    },
  ],
  faq: [
    ["Combien coûte un taxi de Roissy-CDG à Paris ?", "Le forfait est de {{cdgRiveDroite}} pour Paris rive droite et {{cdgRiveGauche}} pour la rive gauche, bagages compris. Un supplément de {{extraPassenger}} s'applique par passager à partir du 5e."],
    ["Le prix change-t-il s'il y a des bouchons ?", "Non. Le forfait est le même quel que soit le trafic et l'heure, entre l'aéroport et Paris intra-muros."],
    ["Que se passe-t-il si mon vol a du retard ?", "Nous suivons votre vol grâce à son numéro : l'heure de prise en charge s'adapte à l'atterrissage réel."],
    ["Peut-on aller directement de Roissy-CDG à Disneyland ou en banlieue ?", "Oui. Hors Paris intra-muros, la course n'est pas au forfait : demandez-nous une estimation lors de la réservation."],
  ],
  sources: [PARIS_AEROPORT, PREFECTURE, RATP, IDFM, OT_PARIS],
};
