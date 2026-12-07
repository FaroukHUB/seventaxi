import type { MagArticle } from "../types";
import { OT_PARIS, PARIS_AEROPORT, IDFM } from "../links";

export const article: MagArticle = {
  slug: "taxi-pmr-paris-fauteuil-roulant",
  category: "Pratique",
  title: "Taxi PMR à Paris : voyager en fauteuil roulant",
  description:
    "Réserver un taxi accessible PMR à Paris et en Île-de-France : van avec rampe d'accès, voyage dans son fauteuil, accompagnants à bord, aéroports, gares, informations utiles.",
  intro:
    "Pour une personne en fauteuil roulant, un taxi accessible change tout : pas de transfert pénible du fauteuil au siège, et les proches voyagent dans le même véhicule. Voici comment cela fonctionne et comment bien préparer le trajet.",
  image: "/images/mag/pmr-paris.jpg",
  imageAlt: "Van noir avec rampe d'accès déployée et fauteuil roulant sur un trottoir parisien",
  readingMinutes: 5,
  publishedAt: "2026-12-07",
  keywords: ["taxi PMR Paris", "taxi PMR Bezons", "taxi fauteuil roulant Paris", "taxi accessible aéroport", "transport PMR Île-de-France", "taxi rampe fauteuil"],
  essentials: [
    "Rampe d'accès à l'arrière : on monte sans quitter son fauteuil.",
    "Le fauteuil est fixé au plancher, le passager porte sa ceinture.",
    "Les accompagnants voyagent dans le même véhicule.",
    "Précisez le type de fauteuil à la réservation.",
  ],
  sections: [
    {
      title: "Comment ça marche",
      list: [
        "La rampe arrière est déployée au sol.",
        "Le passager monte dans son fauteuil, poussé ou en autonomie selon le fauteuil.",
        "Le fauteuil est arrimé au plancher par des sangles, et la ceinture de sécurité est bouclée.",
        "Au départ comme à l'arrivée, nous prenons le temps nécessaire.",
      ],
      ordered: true,
      image: { src: "/images/mag/pmr-fixation.jpg", alt: "Fauteuil roulant arrimé au plancher d'un van accessible", caption: "Le fauteuil est arrimé au plancher avant le départ (image d'illustration)." },
    },
    {
      title: "Bien réserver",
      paragraphs: ["Pour que tout soit prêt, précisez au moment de la réservation :"],
      list: [
        "le type de fauteuil (manuel ou électrique) et ses dimensions approximatives ;",
        "le nombre d'accompagnants ;",
        "l'adresse exacte, l'étage et les éventuelles marches à l'arrivée ;",
        "pour un vol, si une assistance aéroport est prévue.",
      ],
      tips: ["Dans les aéroports parisiens, une assistance gratuite pour les personnes à mobilité réduite peut être demandée auprès de la compagnie aérienne, idéalement au moins 48 heures avant le vol."],
    },
    {
      title: "Ressources utiles",
      paragraphs: ["Pour préparer une sortie ou un séjour accessible, ces sites officiels donnent des informations précieuses :"],
      links: [
        { label: "Infomobi (Île-de-France Mobilités)", href: "https://www.infomobi.com", note: "accessibilité des transports franciliens" },
        { label: "Office de Tourisme de Paris", href: "https://parisjetaime.com", note: "sites et visites accessibles" },
        { label: "Paris Aéroport — assistance PMR", href: "https://www.parisaeroport.fr" },
      ],
    },
  ],
  faq: [
    ["Peut-on rester dans son fauteuil pendant le trajet ?", "Oui, c'est tout l'intérêt de la rampe : le fauteuil est arrimé au plancher et le passager attaché."],
    ["Les fauteuils électriques sont-ils acceptés ?", "Précisez le modèle et ses dimensions à la réservation, nous vous confirmerons la faisabilité."],
    ["Combien d'accompagnants peuvent venir ?", "Cela dépend de la configuration des sièges une fois le fauteuil installé : indiquez le nombre de personnes, nous vous répondrons."],
  ],
  sources: [{ label: "Infomobi", href: "https://www.infomobi.com" }, OT_PARIS, PARIS_AEROPORT, IDFM],
};
