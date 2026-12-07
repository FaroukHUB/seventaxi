/**
 * Le Mag Seven Taxi — guides tourisme et pratiques pour Paris et l'Île-de-France.
 * Contenu « intemporel » : pas de dates d'événements ni de prix qui changent.
 * Pour les horaires et tarifs des lieux, on renvoie toujours aux sites officiels.
 */

export type MagSection = { title: string; paragraphs: string[]; tips?: string[] };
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
  sections: MagSection[];
};

export const MAG: MagArticle[] = [
  {
    slug: "que-faire-a-paris-ce-week-end",
    category: "Sortir",
    title: "Que faire à Paris ce week-end ? 12 idées en famille ou entre amis",
    description:
      "Croisière sur la Seine, Montmartre, musées, puces de Saint-Ouen, Versailles, Disneyland : nos idées de sorties à Paris le week-end, pour les groupes et les familles.",
    intro:
      "Un week-end à Paris en groupe ou en famille ? Voici nos idées favorites, des grands classiques aux balades plus tranquilles. Et pour passer d'un quartier à l'autre sans vous séparer, un van 7/8 places emmène tout le monde d'un coup.",
    image: "/images/van-seine-nuit.jpg",
    imageAlt: "Van Seven Taxi sur les quais de Seine à Paris, la nuit",
    readingMinutes: 6,
    publishedAt: "2026-12-07",
    keywords: ["que faire à Paris ce week-end", "sortie Paris famille", "activités Paris groupe", "visiter Paris en 2 jours"],
    sections: [
      {
        title: "1. Une croisière sur la Seine",
        paragraphs: [
          "C'est la meilleure façon de voir d'un coup la tour Eiffel, le Louvre, Notre-Dame et les ponts de Paris, assis et sans marcher. Les départs se font notamment au pont de l'Alma, au pied de la tour Eiffel et près de Notre-Dame. Le soir, quand les monuments s'illuminent, la balade est encore plus belle.",
        ],
      },
      {
        title: "2. Montmartre et le Sacré-Cœur",
        paragraphs: [
          "Ruelles pavées, place du Tertre et ses peintres, vue panoramique depuis le parvis du Sacré-Cœur : Montmartre se visite à pied. Avec des enfants ou des personnes âgées, on peut éviter la montée en se faisant déposer au plus près, puis redescendre tranquillement.",
        ],
      },
      {
        title: "3. La tour Eiffel et le Champ-de-Mars",
        paragraphs: [
          "Pour monter, réservez vos billets à l'avance sur le site officiel de la tour Eiffel : les files d'attente sont longues le week-end. Sinon, le Champ-de-Mars et l'esplanade du Trocadéro offrent les plus belles vues, de jour comme de nuit, au moment du scintillement.",
        ],
      },
      {
        title: "4. Les grands musées",
        paragraphs: [
          "Le Louvre (fermé le mardi), le musée d'Orsay (fermé le lundi), le centre Pompidou ou le musée de l'Orangerie : réservez un créneau en ligne, surtout le samedi et le dimanche. Beaucoup de musées sont gratuits pour les moins de 18 ans et pour les jeunes résidents européens de moins de 26 ans : vérifiez les conditions sur leurs sites.",
        ],
      },
      {
        title: "5. Le Marais et la place des Vosges",
        paragraphs: [
          "Boutiques, hôtels particuliers, cafés et la plus ancienne place de Paris. Le dimanche, une grande partie des commerces du Marais reste ouverte, ce qui en fait une sortie idéale en fin de semaine.",
        ],
      },
      {
        title: "6. Les puces de Saint-Ouen",
        paragraphs: [
          "Le plus grand marché d'antiquités et de brocante au monde, juste au nord de Paris. Il est ouvert du samedi au lundi : parfait pour un samedi matin. Si vous achetez un objet encombrant, le coffre d'un van est bien pratique pour le ramener.",
        ],
      },
      {
        title: "7. Les jardins : Luxembourg, Tuileries, Buttes-Chaumont",
        paragraphs: [
          "Pour souffler entre deux visites : bassins et petits voiliers au Luxembourg, perspective sur le Louvre aux Tuileries, colline et belvédère aux Buttes-Chaumont.",
        ],
      },
      {
        title: "8. Le canal Saint-Martin",
        paragraphs: [
          "Écluses, passerelles en fer et terrasses : l'endroit des Parisiens le dimanche, quand les quais sont souvent réservés aux piétons.",
        ],
      },
      {
        title: "9. Une vue sur les toits",
        paragraphs: [
          "La terrasse panoramique des Galeries Lafayette Haussmann est accessible librement aux heures d'ouverture du magasin. Le toit de l'Arc de Triomphe offre une vue unique sur les Champs-Élysées et la Défense (billet payant).",
        ],
      },
      {
        title: "10. Le château de Versailles",
        paragraphs: [
          "À une vingtaine de kilomètres à l'ouest de Paris. Le château est fermé le lundi ; le week-end, il y a du monde, alors arrivez tôt et réservez votre billet en ligne. Lire aussi notre guide « Versailles depuis Paris ».",
        ],
      },
      {
        title: "11. Disneyland Paris",
        paragraphs: [
          "À Marne-la-Vallée, à l'est de Paris. Une journée entière, idéalement en partant tôt. Lire notre guide « Disneyland Paris en taxi van ».",
        ],
      },
      {
        title: "12. Paris la nuit",
        paragraphs: [
          "Après le dîner, faites le tour des monuments illuminés : Concorde, Champs-Élysées, Trocadéro, pont Alexandre-III, quais de Seine. En van, tout le groupe profite de la vue sans chercher où se garer.",
        ],
        tips: [
          "Horaires et tarifs changent selon les saisons : vérifiez toujours sur les sites officiels avant de partir.",
          "Le week-end, réservez votre taxi van à l'avance, surtout pour les départs tôt le matin.",
        ],
      },
    ],
  },
  {
    slug: "roissy-cdg-paris-en-groupe",
    category: "Aéroports",
    title: "Roissy-CDG → Paris en groupe : taxi van, RER ou navette ?",
    description:
      "Arriver à Roissy-Charles de Gaulle à plusieurs avec des valises : comparatif RER B, bus et taxi van 7/8 places au forfait, conseils pour l'accueil et les bagages.",
    intro:
      "Vous atterrissez à Roissy-Charles de Gaulle à 5, 6 ou 8 personnes avec des valises ? Voici les options pour rejoindre Paris et comment choisir la plus simple.",
    image: "/images/van-paris-nuit-2.jpg",
    imageAlt: "Van taxi noir 7/8 places Seven Taxi à Paris de nuit",
    readingMinutes: 5,
    publishedAt: "2026-12-07",
    keywords: ["taxi groupe Roissy CDG", "taxi van CDG Paris", "taxi 8 places aéroport Charles de Gaulle", "transfert aéroport CDG famille"],
    sections: [
      {
        title: "Le RER B",
        paragraphs: [
          "Le RER B relie les terminaux de Roissy-CDG à Paris (Gare du Nord, Châtelet-les-Halles, Saint-Michel…). C'est économique pour une personne seule, mais en groupe avec de grosses valises, les escaliers, les correspondances et l'affluence aux heures de pointe deviennent vite pénibles.",
        ],
      },
      {
        title: "Les bus et navettes",
        paragraphs: [
          "Le Roissybus relie l'aéroport au quartier de l'Opéra. Pratique si votre hôtel est tout près, moins si vous logez ailleurs : il faut ensuite reprendre un métro ou un taxi.",
        ],
      },
      {
        title: "Deux taxis classiques… ou un seul van",
        paragraphs: [
          "Une berline de taxi prend en général 4 passagers. Au-delà, il faut deux voitures : le groupe est séparé et vous payez deux courses. Un taxi van 7/8 places emmène tout le monde et les valises dans le même véhicule.",
          "Entre Roissy-CDG et Paris, les taxis appliquent un forfait fixé par la Préfecture de Police : un prix pour Paris rive droite, un autre pour la rive gauche, bagages compris, quel que soit le trafic. Un supplément s'ajoute à partir du 5e passager. Retrouvez les montants sur notre page Tarifs.",
        ],
      },
      {
        title: "Nos conseils pour une arrivée sans stress",
        paragraphs: [
          "Réservez à l'avance en indiquant votre numéro de vol : nous suivons l'heure d'atterrissage, et la prise en charge s'adapte en cas de retard.",
        ],
        tips: [
          "Indiquez le nombre exact de passagers et de valises (cabine et soute).",
          "Demandez l'accueil avec pancarte à votre nom dans le hall d'arrivée.",
          "Précisez si vous avez besoin d'un siège enfant ou d'un accès fauteuil roulant.",
        ],
      },
    ],
  },
  {
    slug: "orly-paris-taxi-van",
    category: "Aéroports",
    title: "Aéroport d'Orly : rejoindre Paris à plusieurs",
    description:
      "Orly vers Paris en groupe ou en famille : métro ligne 14, Orlybus, taxi au forfait rive droite ou rive gauche. Le van 7/8 places pour voyager ensemble avec les bagages.",
    intro:
      "L'aéroport d'Orly est le plus proche de Paris, au sud. Voici comment rejoindre la capitale quand on voyage à plusieurs.",
    image: "/images/van-paris-nuit-3.jpg",
    imageAlt: "Van Seven Taxi dans une rue de Paris éclairée",
    readingMinutes: 4,
    publishedAt: "2026-12-07",
    keywords: ["taxi Orly Paris groupe", "taxi van Orly", "taxi 8 places Orly", "transfert Orly famille"],
    sections: [
      {
        title: "Métro ligne 14 et Orlybus",
        paragraphs: [
          "Depuis 2024, la ligne 14 du métro dessert directement l'aéroport d'Orly et rejoint le centre de Paris sans changement (Gare de Lyon, Châtelet, Saint-Lazare…). L'Orlybus relie, lui, l'aéroport à Denfert-Rochereau. Deux bonnes solutions en voyageant léger.",
        ],
      },
      {
        title: "Le taxi au forfait",
        paragraphs: [
          "Comme pour Roissy, les trajets en taxi entre Orly et Paris sont au forfait, avec un prix pour la rive gauche et un autre pour la rive droite. Avec un van 7/8 places, le groupe ne se sépare pas et toutes les valises suivent.",
        ],
        tips: [
          "Communiquez votre numéro de vol pour que l'heure de prise en charge suive l'atterrissage.",
          "Pour un départ très matinal, réservez la veille au plus tard.",
        ],
      },
    ],
  },
  {
    slug: "disneyland-paris-en-taxi-van",
    category: "Excursions",
    title: "Disneyland Paris en taxi van depuis Paris ou l'aéroport",
    description:
      "Aller à Disneyland Paris en famille ou en groupe : trajet direct en van 7/8 places depuis Paris, Roissy-CDG ou Orly, avec poussettes, valises et sièges enfants.",
    intro:
      "Disneyland Paris se trouve à Marne-la-Vallée, à l'est de Paris. En famille, avec des poussettes et des valises, le trajet direct en van évite les correspondances.",
    image: "/images/van-paris-nuit.jpg",
    imageAlt: "Van familial 7/8 places Seven Taxi",
    readingMinutes: 4,
    publishedAt: "2026-12-07",
    keywords: ["taxi Disneyland Paris", "taxi van Disneyland famille", "transfert CDG Disneyland", "taxi 8 places Disneyland"],
    sections: [
      {
        title: "Depuis Paris ou les aéroports",
        paragraphs: [
          "Le parc est accessible en RER A (gare de Marne-la-Vallée – Chessy), mais avec des enfants fatigués et des bagages, le trajet direct en van est bien plus confortable : on vous dépose devant votre hôtel ou l'entrée des parcs.",
          "Depuis Roissy-CDG, le trajet est direct par l'autoroute, sans passer par Paris. Depuis Orly, comptez un peu plus de route. La durée dépend beaucoup du trafic : prévoyez de la marge.",
        ],
      },
      {
        title: "Bien préparer la journée",
        paragraphs: ["Le parc ouvre tôt : un départ matinal permet de profiter des attractions avant la foule."],
        tips: [
          "Précisez le nombre de poussettes et de valises au moment de réserver.",
          "Demandez des sièges enfants si nécessaire.",
          "Réservez aussi le retour, en indiquant l'heure de fin souhaitée.",
        ],
      },
    ],
  },
  {
    slug: "versailles-depuis-paris",
    category: "Excursions",
    title: "Visiter le château de Versailles depuis Paris",
    description:
      "Château de Versailles depuis Paris en groupe : jours d'ouverture, conseils de visite, jardins et trajet direct en taxi van 7/8 places porte à porte.",
    intro:
      "À une vingtaine de kilomètres à l'ouest de Paris, le château de Versailles est l'une des visites incontournables d'un séjour en Île-de-France.",
    image: "/images/van-seine-nuit-2.jpg",
    imageAlt: "Van Seven Taxi pour les excursions en groupe",
    readingMinutes: 4,
    publishedAt: "2026-12-07",
    keywords: ["taxi Versailles Paris", "excursion Versailles groupe", "taxi van Versailles", "visiter Versailles en famille"],
    sections: [
      {
        title: "Quand y aller",
        paragraphs: [
          "Le château est fermé le lundi. Le week-end et pendant les vacances scolaires, l'affluence est forte : réservez votre billet en ligne et arrivez à l'ouverture.",
          "Prévoyez une journée : le château, les jardins, le Grand Trianon, le Petit Trianon et le domaine de Marie-Antoinette sont étendus. Certains week-ends de la belle saison, les jardins accueillent des spectacles d'eaux et de musique : consultez le programme sur le site officiel du château.",
        ],
      },
      {
        title: "Le trajet",
        paragraphs: [
          "Le RER C dessert Versailles, mais en groupe le trajet direct en van, de votre hôtel jusqu'à la place d'Armes, est plus simple. Pensez à réserver aussi le retour.",
        ],
      },
    ],
  },
  {
    slug: "la-defense-bezons-transport-groupe",
    category: "Pratique",
    title: "La Défense et Bezons : transport de groupe pour séminaires et hôtels",
    description:
      "Séminaires, délégations, clients d'hôtels à La Défense et Bezons : un taxi van 8 places pour transporter vos groupes vers les aéroports, gares et rendez-vous.",
    intro:
      "La Défense, premier quartier d'affaires d'Europe, et Bezons, juste à côté, accueillent chaque jour des séminaires, des délégations et des clients d'hôtels. Voici comment organiser leurs déplacements.",
    image: "/images/van-paris-nuit-2.jpg",
    imageAlt: "Van taxi pour entreprises et hôtels à La Défense",
    readingMinutes: 3,
    publishedAt: "2026-12-07",
    keywords: ["taxi La Défense 8 places", "taxi van Bezons", "transport séminaire La Défense", "taxi groupe hôtel La Défense"],
    sections: [
      {
        title: "Un seul véhicule pour toute l'équipe",
        paragraphs: [
          "Le tramway T2 relie Bezons à La Défense, mais pour emmener une délégation à l'aéroport avec ses bagages, ou enchaîner plusieurs rendez-vous, un van 8 places évite de commander plusieurs voitures et de perdre du monde en route.",
        ],
      },
      {
        title: "Pour les hôtels et entreprises",
        paragraphs: [
          "Les réceptions d'hôtels et les assistantes peuvent réserver pour leurs clients. Nous délivrons une facture détaillée pour chaque course, ou une facture mensuelle regroupée pour les partenaires réguliers.",
        ],
        tips: ["Contactez-nous via l'espace hôtels & entreprises de la page Contact pour mettre en place un partenariat."],
      },
    ],
  },
  {
    slug: "gares-parisiennes-taxi",
    category: "Pratique",
    title: "Les gares parisiennes : laquelle pour quelle destination ?",
    description:
      "Gare du Nord, Gare de Lyon, Montparnasse, Gare de l'Est, Saint-Lazare, Austerlitz : quelle gare pour quel train, et comment s'y rendre en groupe avec des bagages.",
    intro:
      "Paris compte six grandes gares, chacune tournée vers une partie de la France ou de l'Europe. Petit guide pour ne pas se tromper de gare.",
    image: "/images/van-seine-nuit.jpg",
    imageAlt: "Taxi van Seven Taxi pour les transferts vers les gares de Paris",
    readingMinutes: 3,
    publishedAt: "2026-12-07",
    keywords: ["taxi gare de Lyon groupe", "taxi gare du Nord van", "taxi Montparnasse 7 places", "taxi gare Paris bagages"],
    sections: [
      {
        title: "Quelle gare pour quelle direction",
        paragraphs: [
          "Gare du Nord : nord de la France, Belgique, Pays-Bas et Londres (Eurostar). Gare de l'Est : est de la France et Allemagne. Gare de Lyon : sud-est, Alpes, Provence, Côte d'Azur, Suisse et Italie. Montparnasse : ouest et sud-ouest (Bretagne, Bordeaux). Saint-Lazare : Normandie. Austerlitz : centre de la France et trains de nuit.",
        ],
      },
      {
        title: "Arriver à l'heure avec ses bagages",
        paragraphs: [
          "Les abords des gares sont souvent encombrés. Prévoyez d'arriver au moins 30 minutes avant le départ, davantage pour l'Eurostar qui impose un contrôle des passeports.",
        ],
        tips: ["Indiquez votre numéro de train à l'arrivée : nous suivons son horaire."],
      },
    ],
  },
  {
    slug: "taxi-pmr-paris-fauteuil-roulant",
    category: "Pratique",
    title: "Taxi PMR à Paris : voyager en fauteuil roulant",
    description:
      "Réserver un taxi accessible PMR à Paris et en Île-de-France : van avec rampe d'accès, voyage dans son fauteuil, accompagnants à bord, aéroports, gares et rendez-vous médicaux.",
    intro:
      "Pour une personne en fauteuil roulant, un taxi accessible change tout : pas de transfert pénible du fauteuil au siège, et les proches voyagent dans le même véhicule.",
    image: "/images/van-rampe-pmr.jpg",
    imageAlt: "Rampe d'accès fauteuil roulant à l'arrière du van Seven Taxi",
    readingMinutes: 3,
    publishedAt: "2026-12-07",
    keywords: ["taxi PMR Paris", "taxi PMR Bezons", "taxi fauteuil roulant Paris", "taxi accessible aéroport"],
    sections: [
      {
        title: "Comment ça marche",
        paragraphs: [
          "Notre van dispose d'une rampe d'accès à l'arrière. Le passager monte dans son fauteuil, qui est ensuite fixé, et voyage avec ses accompagnants.",
        ],
      },
      {
        title: "Bien réserver",
        paragraphs: ["Pour que tout soit prêt, précisez au moment de la réservation :"],
        tips: [
          "le type de fauteuil (manuel ou électrique) et ses dimensions approximatives ;",
          "le nombre d'accompagnants ;",
          "l'adresse exacte et les éventuelles marches à l'arrivée.",
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => MAG.find((a) => a.slug === slug);
