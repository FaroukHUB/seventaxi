import type { MagArticle } from "../types";
import { RATP } from "../links";

export const article: MagArticle = {
  slug: "gares-parisiennes-taxi",
  category: "Pratique",
  title: "Les gares parisiennes : laquelle pour quelle destination ?",
  description:
    "Gare du Nord, Gare de Lyon, Montparnasse, Gare de l'Est, Saint-Lazare, Austerlitz : tableau des destinations, conseils pour arriver à l'heure en groupe avec des bagages.",
  intro:
    "Paris compte six grandes gares, chacune tournée vers une partie de la France ou de l'Europe. Se tromper de gare arrive plus souvent qu'on ne le croit : voici le guide pour s'y retrouver.",
  image: "/images/mag/gare-parisienne.jpg",
  imageAlt: "Grand hall d'une gare parisienne avec verrière et trains",
  readingMinutes: 5,
  publishedAt: "2026-12-07",
  keywords: ["taxi gare de Lyon groupe", "taxi gare du Nord van", "taxi Montparnasse 7 places", "taxi gare Paris bagages", "quelle gare Paris", "taxi Eurostar gare du Nord"],
  essentials: [
    "Vérifiez la gare de départ sur votre billet : six gares, six directions.",
    "Arrivez au moins 30 minutes avant le départ, plus tôt pour l'Eurostar.",
    "À l'arrivée, donnez votre numéro de train : nous suivons son horaire.",
  ],
  sections: [
    {
      title: "Quelle gare pour quelle direction",
      table: {
        head: ["Gare", "Destinations principales"],
        rows: [
          ["Gare du Nord", "Nord de la France, Belgique, Pays-Bas, Londres (Eurostar)"],
          ["Gare de l'Est", "Est de la France (Strasbourg, Reims), Allemagne"],
          ["Gare de Lyon", "Sud-est : Lyon, Alpes, Provence, Côte d'Azur, Suisse, Italie"],
          ["Montparnasse", "Ouest et sud-ouest : Bretagne, Nantes, Bordeaux"],
          ["Saint-Lazare", "Normandie"],
          ["Austerlitz", "Centre de la France, trains de nuit"],
        ],
      },
      image: { src: "/images/mag/train-quai.jpg", alt: "Train à grande vitesse à quai", caption: "Les TGV partent notamment des gares du Nord, de l'Est, de Lyon et Montparnasse (image d'illustration)." },
    },
    {
      title: "Arriver à l'heure avec ses bagages",
      paragraphs: ["Les abords des gares sont souvent encombrés, surtout le vendredi soir et les veilles de vacances. Le numéro de quai est affiché peu avant le départ : gardez un œil sur les écrans."],
      list: [
        "Trains classiques et TGV : au moins 30 minutes avant le départ.",
        "Eurostar : contrôle de sécurité et des passeports, arrivez nettement plus tôt (voir les recommandations sur le site d'Eurostar).",
        "En groupe : prévoyez un point de rendez-vous précis dans la gare.",
      ],
      tips: ["Indiquez votre numéro de train à l'arrivée : nous suivons son horaire et vous attendons même en cas de retard."],
    },
  ],
  faq: [
    ["De quelle gare part l'Eurostar pour Londres ?", "De la Gare du Nord."],
    ["Quelle gare pour aller à Marseille ou Nice ?", "La Gare de Lyon, pour la plupart des TGV vers le sud-est."],
    ["Quelle gare pour la Bretagne ou Bordeaux ?", "La gare Montparnasse."],
    ["Peut-on aller d'une gare à l'autre en taxi van avec ses bagages ?", "Oui, c'est souvent plus simple qu'en métro avec des valises, surtout entre gares éloignées comme Montparnasse et Gare du Nord."],
  ],
  sources: [{ label: "SNCF Connect", href: "https://www.sncf-connect.com", note: "horaires et billets" }, { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf", note: "infos pratiques des gares" }, { label: "Eurostar", href: "https://www.eurostar.com" }, RATP],
};
