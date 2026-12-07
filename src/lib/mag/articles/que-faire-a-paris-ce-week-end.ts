import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, FRANCE_FR, RATP } from "../links";

export const article: MagArticle = {
  slug: "que-faire-a-paris-ce-week-end",
  category: "Sortir",
  title: "Que faire à Paris ce week-end ? 12 idées en famille ou entre amis",
  description:
    "Croisière sur la Seine, Montmartre, musées, puces de Saint-Ouen, Versailles, Disneyland : 12 idées de sorties à Paris le week-end, avec jours de fermeture et liens officiels.",
  intro:
    "Un week-end à Paris en groupe ou en famille ? Voici nos idées favorites, des grands classiques aux balades plus tranquilles, avec les jours de fermeture à connaître et les liens officiels pour réserver. Et pour passer d'un quartier à l'autre sans vous séparer, un van 7/8 places emmène tout le monde d'un coup.",
  image: "/images/mag/seine-week-end.jpg",
  imageAlt: "Quais de Seine à Paris au coucher du soleil avec la tour Eiffel au loin",
  readingMinutes: 9,
  publishedAt: "2026-12-07",
  keywords: ["que faire à Paris ce week-end", "sortie Paris famille", "activités Paris groupe", "visiter Paris en 2 jours", "idées week-end Paris", "Paris avec des enfants"],
  essentials: [
    "Réservez en ligne la tour Eiffel, le Louvre et Orsay : le week-end, les créneaux partent vite.",
    "Attention aux jours de fermeture : Louvre le mardi, Orsay le lundi, Versailles le lundi.",
    "Le soir, la tour Eiffel scintille à chaque heure pile pendant 5 minutes.",
    "L'Office de Tourisme de Paris publie chaque semaine l'agenda des sorties.",
  ],
  sections: [
    {
      title: "Programme type : Paris en 2 jours",
      paragraphs: ["Un exemple de week-end équilibré, sans courir, à adapter selon vos envies et la météo."],
      table: {
        head: ["Moment", "Samedi", "Dimanche"],
        rows: [
          ["Matin", "Louvre ou Orsay (réservé en ligne)", "Montmartre et le Sacré-Cœur, avant la foule"],
          ["Midi", "Déjeuner au Marais", "Brunch près du canal Saint-Martin"],
          ["Après-midi", "Jardin des Tuileries, puis croisière sur la Seine", "Puces de Saint-Ouen ou jardin du Luxembourg"],
          ["Soir", "Tour des monuments illuminés, scintillement de la tour Eiffel", "Vue sur les toits, dîner, retour à l'hôtel"],
        ],
      },
    },
    {
      title: "1. Une croisière sur la Seine",
      paragraphs: [
        "C'est la meilleure façon de voir d'un coup la tour Eiffel, le Louvre, Notre-Dame et les ponts de Paris, assis et sans marcher. Les embarcadères se trouvent notamment au pont de l'Alma, au pied de la tour Eiffel et près de Notre-Dame. Le soir, quand les monuments s'illuminent, la balade est encore plus belle.",
      ],
    },
    {
      title: "2. Montmartre et le Sacré-Cœur",
      paragraphs: [
        "Ruelles pavées, place du Tertre et ses peintres, vue panoramique depuis le parvis du Sacré-Cœur : Montmartre se visite à pied. Le funiculaire de Montmartre évite les marches les plus raides. Avec des enfants ou des personnes âgées, on peut aussi se faire déposer au plus près, puis redescendre tranquillement.",
      ],
      image: { src: "/images/mag/montmartre.jpg", alt: "Rue pavée de Montmartre avec le Sacré-Cœur en haut", caption: "Montmartre le matin, avant l'arrivée des visiteurs (image d'illustration)." },
    },
    {
      title: "3. La tour Eiffel et le Champ-de-Mars",
      paragraphs: [
        "Pour monter, réservez vos billets à l'avance sur le site officiel : les files d'attente sont longues le week-end. Sinon, le Champ-de-Mars et l'esplanade du Trocadéro offrent les plus belles vues, de jour comme de nuit.",
      ],
      links: [{ label: "Site officiel de la tour Eiffel", href: "https://www.toureiffel.paris" }],
    },
    {
      title: "4. Les grands musées",
      paragraphs: ["Réservez un créneau en ligne, surtout le samedi et le dimanche. Beaucoup de musées nationaux sont gratuits pour les moins de 18 ans et pour les jeunes résidents de l'Union européenne de moins de 26 ans : vérifiez les conditions sur leurs sites."],
      table: {
        caption: "Jours de fermeture habituels (à vérifier avant la visite)",
        head: ["Musée", "Fermé le", "Pour qui"],
        rows: [
          ["Musée du Louvre", "Mardi", "Incontournable, prévoir une demi-journée"],
          ["Musée d'Orsay", "Lundi", "Impressionnistes, à taille humaine"],
          ["Musée de l'Orangerie", "Mardi", "Les Nymphéas de Monet, visite courte"],
          ["Château de Versailles", "Lundi", "Une journée entière"],
        ],
      },
      links: [
        { label: "Musée du Louvre", href: "https://www.louvre.fr" },
        { label: "Musée d'Orsay", href: "https://www.musee-orsay.fr" },
      ],
    },
    {
      title: "5. Le Marais et la place des Vosges",
      paragraphs: ["Boutiques, hôtels particuliers, cafés et la plus ancienne place planifiée de Paris. Le dimanche, une grande partie des commerces du Marais reste ouverte, ce qui en fait une sortie idéale en fin de semaine."],
    },
    {
      title: "6. Les puces de Saint-Ouen",
      paragraphs: [
        "Le plus grand marché d'antiquités et de brocante au monde, juste au nord de Paris. Il est ouvert du samedi au lundi : parfait pour un samedi matin. Si vous achetez un objet encombrant, le coffre d'un van est bien pratique pour le ramener.",
      ],
      links: [{ label: "Marché aux puces de Paris Saint-Ouen", href: "https://www.pucesdeparissaintouen.com" }],
    },
    {
      title: "7. Les jardins pour souffler",
      list: [
        "Jardin du Luxembourg : bassin et petits voiliers, aires de jeux, Sénat.",
        "Jardin des Tuileries : la grande perspective du Louvre à la Concorde.",
        "Parc des Buttes-Chaumont : colline, falaises et belvédère sur l'est parisien.",
        "Jardin des Plantes : grandes serres, ménagerie et galeries du Muséum.",
      ],
    },
    {
      title: "8. Le canal Saint-Martin",
      paragraphs: ["Écluses, passerelles en fer et terrasses : l'endroit des Parisiens le dimanche, quand les quais sont souvent réservés aux piétons."],
    },
    {
      title: "9. Une vue sur les toits",
      paragraphs: ["La terrasse panoramique des Galeries Lafayette Haussmann est accessible librement aux heures d'ouverture du magasin. Le toit de l'Arc de Triomphe offre une vue unique sur les Champs-Élysées et La Défense (billet payant)."],
    },
    {
      title: "10. Le château de Versailles",
      paragraphs: ["À une vingtaine de kilomètres à l'ouest de Paris. Le château est fermé le lundi ; le week-end, arrivez tôt et réservez votre billet en ligne. Tous nos conseils dans le guide « Visiter le château de Versailles depuis Paris »."],
    },
    {
      title: "11. Disneyland Paris",
      paragraphs: ["À Marne-la-Vallée, à l'est de Paris. Une journée entière, idéalement en partant tôt. Lire notre guide « Disneyland Paris en taxi van »."],
    },
    {
      title: "12. Paris la nuit",
      paragraphs: ["Après le dîner, faites le tour des monuments illuminés. En van, tout le groupe profite de la vue sans chercher où se garer."],
      list: ["Place de la Concorde et Champs-Élysées", "Trocadéro, face à la tour Eiffel", "Pont Alexandre-III et Invalides", "Louvre et sa pyramide", "Quais de Seine et Notre-Dame"],
      ordered: true,
      tips: [
        "Horaires et tarifs changent selon les saisons : vérifiez toujours sur les sites officiels avant de partir.",
        "Le week-end, réservez votre taxi van à l'avance, surtout pour les départs tôt le matin.",
      ],
    },
  ],
  faq: [
    ["Que faire à Paris quand il pleut ?", "Les musées (Louvre, Orsay, Orangerie), les passages couverts du 2e arrondissement, les grands magasins et leur terrasse, ou une croisière sur un bateau couvert."],
    ["Quels musées sont fermés le lundi ou le mardi ?", "Le Louvre et l'Orangerie ferment le mardi, le musée d'Orsay et le château de Versailles le lundi. Vérifiez toujours sur leurs sites, des fermetures exceptionnelles sont possibles."],
    ["Comment se déplacer à plusieurs dans Paris ?", "Le métro est pratique en petit groupe et sans bagages. À 5 personnes ou plus, avec des enfants ou des personnes âgées, un taxi van 7/8 places évite de prendre deux voitures et de se séparer."],
    ["Où trouver l'agenda des sorties du week-end ?", "L'Office de Tourisme de Paris (parisjetaime.com) publie l'agenda des expositions, concerts et événements, et ses conseillers répondent aux visiteurs."],
  ],
  sources: [OT_PARIS, VISIT_REGION, FRANCE_FR, { label: "Tour Eiffel", href: "https://www.toureiffel.paris" }, { label: "Musée du Louvre", href: "https://www.louvre.fr" }, RATP],
};
