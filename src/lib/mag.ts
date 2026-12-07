/**
 * Le Mag Seven Taxi — guides tourisme et pratiques pour Paris et l'Île-de-France.
 * Contenu « intemporel » : pas de dates d'événements ni de prix de billetterie qui changent.
 * Pour les horaires et tarifs des lieux, on renvoie toujours aux sites officiels (sources).
 * Les jetons {{cdgRiveDroite}}, {{extraPassenger}}… sont remplacés par les tarifs de l'admin.
 * Les images sont des illustrations générées (légendées comme telles).
 */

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

const OT_PARIS: MagLink = { label: "Office de Tourisme de Paris (Paris je t'aime)", href: "https://parisjetaime.com", note: "agenda, idées de sorties, bureaux d'accueil" };
const VISIT_REGION: MagLink = { label: "Visit Paris Region (Comité régional du tourisme)", href: "https://www.visitparisregion.com", note: "sites et événements en Île-de-France" };
const FRANCE_FR: MagLink = { label: "France.fr (Atout France)", href: "https://www.france.fr", note: "site officiel de la destination France" };
const PARIS_AEROPORT: MagLink = { label: "Paris Aéroport (Groupe ADP)", href: "https://www.parisaeroport.fr", note: "terminaux, vols, accès" };
const IDFM: MagLink = { label: "Île-de-France Mobilités", href: "https://www.iledefrance-mobilites.fr", note: "transports en commun, plans, titres" };
const RATP: MagLink = { label: "RATP", href: "https://www.ratp.fr", note: "métro, RER, bus, info trafic" };
const PREFECTURE: MagLink = { label: "Préfecture de Police — taxis parisiens", href: "https://www.prefecturedepolice.interieur.gouv.fr", note: "réglementation et tarifs des taxis" };

export const MAG: MagArticle[] = [
  // ---------------------------------------------------------------- 1
  {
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
  },

  // ---------------------------------------------------------------- 2
  {
    slug: "roissy-cdg-paris-en-groupe",
    category: "Aéroports",
    title: "Roissy-CDG → Paris en groupe : taxi van, RER ou navette ?",
    description:
      "Arriver à Roissy-Charles de Gaulle à plusieurs avec des valises : comparatif RER B, Roissybus et taxi van 7/8 places au forfait, tableau des prix taxis et conseils d'accueil.",
    intro:
      "Vous atterrissez à Roissy-Charles de Gaulle à 5, 6 ou 8 personnes avec des valises ? L'aéroport se trouve à environ 25 km au nord-est de Paris. Voici les options pour rejoindre la capitale, comparées honnêtement, et comment choisir la plus simple pour un groupe.",
    image: "/images/mag/aeroport-arrivees.jpg",
    imageAlt: "Hall des arrivées d'un aéroport avec des voyageurs et leurs valises",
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
        image: { src: "/images/mag/van-bagages.jpg", alt: "Voyageurs chargeant leurs valises dans un van à l'aéroport", caption: "Un seul véhicule pour le groupe et toutes les valises (image d'illustration)." },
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
  },

  // ---------------------------------------------------------------- 3
  {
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
  },

  // ---------------------------------------------------------------- 4
  {
    slug: "disneyland-paris-en-taxi-van",
    category: "Excursions",
    title: "Disneyland Paris en taxi van depuis Paris ou l'aéroport",
    description:
      "Aller à Disneyland Paris en famille ou en groupe : RER A, navettes ou van 7/8 places depuis Paris, Roissy-CDG et Orly. Check-list pour la journée et conseils pratiques.",
    intro:
      "Disneyland Paris se trouve à Marne-la-Vallée, à une quarantaine de kilomètres à l'est de Paris. En famille, avec des poussettes et des valises, le trajet direct en van évite les correspondances et permet d'arriver reposé.",
    image: "/images/mag/famille-resort.jpg",
    imageAlt: "Famille avec enfants et valises arrivant à un hôtel de vacances illuminé",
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
        image: { src: "/images/mag/van-famille.jpg", alt: "Famille avec enfants dans un van spacieux", caption: "En van, les enfants voyagent assis avec toute la famille (image d'illustration)." },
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
  },

  // ---------------------------------------------------------------- 5
  {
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
  },

  // ---------------------------------------------------------------- 6
  {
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
        image: { src: "/images/mag/equipe-affaires.jpg", alt: "Équipe de collaborateurs avec valises dans le hall d'une tour de bureaux", caption: "Séminaires et délégations : un seul véhicule pour toute l'équipe (image d'illustration)." },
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
  },

  // ---------------------------------------------------------------- 7
  {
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
        image: { src: "/images/mag/train-quai.jpg", alt: "Train à grande vitesse à quai avec des voyageurs", caption: "Les TGV partent notamment des gares du Nord, de l'Est, de Lyon et Montparnasse (image d'illustration)." },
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
  },

  // ---------------------------------------------------------------- 8
  {
    slug: "taxi-pmr-paris-fauteuil-roulant",
    category: "Pratique",
    title: "Taxi PMR à Paris : voyager en fauteuil roulant",
    description:
      "Réserver un taxi accessible PMR à Paris et en Île-de-France : van avec rampe d'accès, voyage dans son fauteuil, accompagnants à bord, aéroports, gares, informations utiles.",
    intro:
      "Pour une personne en fauteuil roulant, un taxi accessible change tout : pas de transfert pénible du fauteuil au siège, et les proches voyagent dans le même véhicule. Voici comment cela fonctionne et comment bien préparer le trajet.",
    image: "/images/mag/pmr-paris.jpg",
    imageAlt: "Femme en fauteuil roulant sur un trottoir parisien avec une accompagnatrice",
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
        image: { src: "/images/mag/pmr-fixation.jpg", alt: "Passager en fauteuil roulant arrimé à l'intérieur d'un van accessible", caption: "Le fauteuil est arrimé et le passager attaché avant le départ (image d'illustration)." },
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
  },
];

export const getArticle = (slug: string) => MAG.find((a) => a.slug === slug);
