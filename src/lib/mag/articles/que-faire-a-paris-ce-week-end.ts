import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, FRANCE_FR, PARIS_AEROPORT, IDFM, RATP } from "../links";

export const article: MagArticle = {
  slug: "que-faire-a-paris-ce-week-end",
  category: "Sortir",
  title: "Que faire à Paris ce week-end ? Idées en famille ou entre amis",
  description:
    "Idées de sorties à Paris le week-end en famille ou en groupe : programme sur 2 jours, musées et jours de fermeture, balades, Versailles, Disneyland, taxi van 7 places.",
  intro:
    "Un week-end à Paris en famille, entre amis ou en groupe ? Voici nos idées favorites, des grands classiques aux balades plus tranquilles, avec un programme type sur deux jours, les jours de fermeture des musées à connaître, des idées pour les enfants et pour les jours de pluie, et les liens officiels pour réserver. Et pour passer d'un quartier à l'autre sans vous séparer, un taxi van 7 places emmène tout le monde d'un coup, bagages et poussettes compris.",
  image: "/images/mag/seine-week-end.jpg",
  imageAlt: "Quais de Seine à Paris au coucher du soleil avec la tour Eiffel au loin",
  readingMinutes: 16,
  publishedAt: "2026-12-07",
  keywords: [
    "que faire à Paris ce week-end",
    "sortie Paris en famille le week-end",
    "activités à Paris en groupe",
    "visiter Paris en 2 jours",
    "idées week-end Paris entre amis",
    "que faire à Paris avec des enfants",
    "que faire à Paris quand il pleut",
    "musées fermés le lundi à Paris",
    "programme week-end Paris",
    "Paris la nuit monuments illuminés",
    "taxi van 7 places Paris",
    "taxi 7 places Paris week-end",
    "taxi groupe Paris",
    "taxi familial Paris",
    "taxi grand coffre Paris",
    "transfert aéroport Paris week-end",
    "taxi Bezons Paris",
    "excursion Versailles Disneyland depuis Paris",
  ],
  essentials: [
    "Réservez en ligne la tour Eiffel, le Louvre, Orsay et Versailles : le week-end, les créneaux partent vite.",
    "Jours de fermeture habituels : Louvre et Orangerie le mardi, Orsay, Versailles et Carnavalet le lundi.",
    "Le soir, la tour Eiffel scintille à chaque heure pile pendant 5 minutes.",
    "Les puces de Saint-Ouen sont ouvertes du samedi au lundi, et une grande partie du Marais reste ouverte le dimanche.",
    "L'Office de Tourisme de Paris publie l'agenda des expositions, concerts et événements de la semaine.",
    "À 5 personnes ou plus, un taxi van 7 places évite de prendre deux voitures et de se séparer.",
  ],
  sections: [
    {
      title: "Bien préparer son week-end à Paris",
      paragraphs: [
        "Paris se visite très bien en deux jours, à condition de ne pas vouloir tout voir. Le plus efficace est de regrouper les visites par quartier : la rive gauche autour de la tour Eiffel et d'Orsay un jour, le centre historique, le Marais et Montmartre le lendemain. On marche moins, on passe moins de temps dans les transports et on profite davantage des terrasses et des jardins.",
        "Le week-end, les grands sites sont très fréquentés. Réservez à l'avance tout ce qui fonctionne avec des créneaux horaires (tour Eiffel, Louvre, Orsay, château de Versailles), et gardez des plages libres pour les imprévus et la météo. Avec des enfants, comptez une grande visite le matin et une activité plus légère l'après-midi : un jardin, une croisière ou un goûter suffisent souvent à faire une belle journée.",
        "Pensez aussi à vérifier les jours de fermeture : plusieurs grands musées ferment le lundi ou le mardi, ce qui compte si vous prolongez le week-end. Enfin, consultez l'agenda de l'Office de Tourisme de Paris avant de partir : expositions temporaires, concerts, marchés de saison et événements sportifs peuvent changer vos plans, ou la circulation.",
      ],
      links: [OT_PARIS, VISIT_REGION],
    },
    {
      title: "Programme type : visiter Paris en 2 jours",
      paragraphs: [
        "Voici un exemple de week-end équilibré, sans courir, à adapter selon vos envies, l'âge des participants et la météo. Il suppose des réservations faites à l'avance pour le musée et la tour Eiffel.",
      ],
      table: {
        caption: "Un week-end à Paris en famille ou entre amis",
        head: ["Moment", "Samedi", "Dimanche"],
        rows: [
          ["Matin", "Louvre ou Orsay (créneau réservé en ligne)", "Montmartre et le Sacré-Cœur, avant la foule"],
          ["Midi", "Déjeuner au Marais ou autour du Palais-Royal", "Brunch près du canal Saint-Martin"],
          ["Après-midi", "Jardin des Tuileries, puis croisière sur la Seine", "Puces de Saint-Ouen, jardin du Luxembourg ou Notre-Dame et l'île de la Cité"],
          ["Soir", "Tour des monuments illuminés, scintillement de la tour Eiffel", "Vue sur les toits, dîner, retour à l'hôtel ou à la gare"],
        ],
      },
      tips: [
        "Si vous arrivez le vendredi soir ou repartez le dimanche soir, prévoyez votre transfert aéroport ou gare dès la réservation de l'hôtel : c'est le moment le plus chargé du week-end.",
      ],
    },
    {
      title: "Une croisière sur la Seine",
      paragraphs: [
        "C'est la meilleure façon de voir d'un coup la tour Eiffel, le Louvre, Notre-Dame, les Invalides et les ponts de Paris, assis et sans marcher. Les embarcadères se trouvent notamment au pont de l'Alma, au pied de la tour Eiffel et près de Notre-Dame. Une croisière commentée dure en général environ une heure : idéal pour une première découverte ou pour reposer les jambes entre deux visites.",
        "Le soir, quand les monuments s'illuminent, la balade est encore plus belle. Plusieurs compagnies proposent aussi des bateaux-promenade avec déjeuner ou dîner, pratiques pour un anniversaire ou une sortie entre amis. Les horaires et tarifs varient selon les saisons : consultez directement les sites des compagnies ou l'agenda de l'Office de Tourisme.",
      ],
    },
    {
      title: "Montmartre et le Sacré-Cœur",
      paragraphs: [
        "Ruelles pavées, place du Tertre et ses peintres, vignes, ateliers d'artistes et vue panoramique depuis le parvis du Sacré-Cœur : Montmartre se visite à pied, de préférence le matin, avant l'arrivée des visiteurs. Le funiculaire de Montmartre évite les marches les plus raides entre le bas de la butte et la basilique.",
        "Avec des enfants, des personnes âgées ou une personne à mobilité réduite, la butte peut être fatigante. Le plus simple est de se faire déposer au plus près, puis de redescendre tranquillement vers Abbesses ou Pigalle. En taxi van, tout le groupe arrive ensemble et le chauffeur peut vous reprendre à un point convenu à l'avance.",
      ],
      image: { src: "/images/mag/montmartre.jpg", alt: "Rue pavée de Montmartre avec le Sacré-Cœur en haut", caption: "Montmartre le matin, avant l'arrivée des visiteurs (image d'illustration)." },
      links: [{ label: "Basilique du Sacré-Cœur de Montmartre", href: "https://www.sacre-coeur-montmartre.com" }],
    },
    {
      title: "La tour Eiffel, le Trocadéro et le Champ-de-Mars",
      paragraphs: [
        "Pour monter, réservez vos billets à l'avance sur le site officiel : les files d'attente sont longues le week-end, surtout aux beaux jours et pendant les vacances scolaires. Le contrôle de sécurité à l'entrée du site prend aussi du temps, prévoyez de la marge.",
        "Sans monter, le Champ-de-Mars et l'esplanade du Trocadéro offrent les plus belles vues, de jour comme de nuit. Le soir, la tour scintille à chaque heure pile pendant 5 minutes. Depuis le Trocadéro, on peut enchaîner avec une croisière au pont d'Iéna ou au pont de l'Alma, ou rejoindre les Invalides et le pont Alexandre-III à pied.",
      ],
      links: [{ label: "Site officiel de la tour Eiffel", href: "https://www.toureiffel.paris" }],
    },
    {
      title: "Les grands musées : réservations et jours de fermeture",
      paragraphs: [
        "Réservez un créneau en ligne, surtout le samedi et le dimanche. Beaucoup de musées nationaux sont gratuits pour les moins de 18 ans et pour les jeunes résidents de l'Union européenne de moins de 26 ans : vérifiez les conditions sur leurs sites. Les collections permanentes des musées de la Ville de Paris, comme Carnavalet (histoire de Paris) ou le Petit Palais, sont en accès libre ; les expositions temporaires sont payantes.",
        "Pour un premier séjour, mieux vaut choisir un seul grand musée par jour. Le Louvre demande une demi-journée au minimum ; Orsay et l'Orangerie se visitent plus vite et se marient bien avec une promenade aux Tuileries, juste à côté.",
      ],
      table: {
        caption: "Jours de fermeture habituels (à vérifier sur le site officiel avant la visite)",
        head: ["Musée ou site", "Fermé le", "Pour qui"],
        rows: [
          ["Musée du Louvre", "Mardi", "Incontournable, prévoir une demi-journée"],
          ["Musée d'Orsay", "Lundi", "Impressionnistes, à taille humaine"],
          ["Musée de l'Orangerie", "Mardi", "Les Nymphéas de Monet, visite courte"],
          ["Musée Carnavalet", "Lundi", "Histoire de Paris, collections permanentes en accès libre"],
          ["Cité des sciences et de l'industrie", "Lundi", "Familles et enfants, expositions interactives"],
          ["Grande Galerie de l'Évolution", "Mardi", "Enfants, au Jardin des Plantes"],
          ["Château de Versailles", "Lundi", "Une journée entière"],
        ],
      },
      links: [
        { label: "Musée du Louvre", href: "https://www.louvre.fr" },
        { label: "Musée d'Orsay", href: "https://www.musee-orsay.fr" },
        { label: "Musée de l'Orangerie", href: "https://www.musee-orangerie.fr" },
        { label: "Paris Musées (musées de la Ville de Paris)", href: "https://www.parismusees.paris.fr" },
      ],
    },
    {
      title: "Notre-Dame, l'île de la Cité et le Quartier latin",
      paragraphs: [
        "Rouverte au public en décembre 2024 après sa restauration, la cathédrale Notre-Dame de Paris est de nouveau l'une des visites les plus demandées. L'entrée dans la cathédrale est libre, mais l'affluence est forte le week-end : renseignez-vous sur le site officiel pour les horaires et les éventuelles réservations de créneaux.",
        "Autour, l'île de la Cité et l'île Saint-Louis se prêtent à une jolie balade : la Sainte-Chapelle et ses vitraux, la Conciergerie, les quais et les bouquinistes. De l'autre côté du petit bras de la Seine, le Quartier latin, le Panthéon et le jardin du Luxembourg complètent bien une après-midi.",
      ],
      links: [
        { label: "Cathédrale Notre-Dame de Paris", href: "https://www.notredamedeparis.fr" },
        { label: "Centre des monuments nationaux (Sainte-Chapelle, Conciergerie, Panthéon, Arc de Triomphe)", href: "https://www.monuments-nationaux.fr" },
      ],
    },
    {
      title: "Le Marais, la place des Vosges et le canal Saint-Martin",
      paragraphs: [
        "Boutiques, hôtels particuliers, petits musées, cafés et la place des Vosges, l'une des plus belles places de Paris : le Marais est l'un des rares quartiers où une grande partie des commerces reste ouverte le dimanche, ce qui en fait une sortie idéale en fin de semaine. Le musée Carnavalet, consacré à l'histoire de Paris, se trouve au cœur du quartier.",
        "Un peu plus au nord, le canal Saint-Martin est l'endroit des Parisiens le dimanche : écluses, passerelles en fer, terrasses, et des quais souvent réservés aux piétons. C'est une bonne étape pour un brunch avant de remonter vers le parc des Buttes-Chaumont ou le parc de la Villette.",
      ],
    },
    {
      title: "Les puces de Saint-Ouen et les marchés du week-end",
      paragraphs: [
        "Le marché aux puces de Saint-Ouen, juste au nord de Paris, est le plus grand marché d'antiquités et de brocante au monde. Il est ouvert du samedi au lundi : parfait pour un samedi matin ou un dimanche. Meubles, luminaires, vinyles, objets de décoration : on y trouve de tout, et chaque marché couvert a son ambiance.",
        "Si vous achetez un objet encombrant, le coffre d'un taxi van est bien pratique pour le ramener à l'hôtel ou jusqu'à la gare. Paris compte aussi de nombreux marchés alimentaires de quartier, ouverts le samedi ou le dimanche matin : l'Office de Tourisme et le site de la Ville de Paris en publient la liste.",
      ],
      links: [{ label: "Marché aux puces de Paris Saint-Ouen", href: "https://www.pucesdeparissaintouen.com" }],
    },
    {
      title: "Que faire à Paris avec des enfants ?",
      paragraphs: [
        "Paris est une ville très agréable pour les familles, à condition d'alterner visites et moments de détente. Les grands parcs ont presque tous des aires de jeux, et plusieurs musées sont pensés pour les plus jeunes. Le rythme idéal : une activité le matin, une pause au jardin l'après-midi, et un retour en douceur.",
      ],
      list: [
        "Cité des sciences et de l'industrie, au parc de la Villette : expositions interactives et espaces dédiés aux enfants.",
        "Grande Galerie de l'Évolution et ménagerie au Jardin des Plantes.",
        "Jardin du Luxembourg : bassin et petits voiliers, aires de jeux, théâtre de marionnettes.",
        "Jardin d'Acclimatation, dans le bois de Boulogne : manèges et grands espaces verts.",
        "Croisière sur la Seine : on voit les monuments sans marcher, appréciable avec une poussette.",
        "Disneyland Paris pour une journée entière, à Marne-la-Vallée.",
      ],
      tips: [
        "Pour les jeunes enfants, indiquez à la réservation le nombre et l'âge des enfants, et précisez si vous avez besoin d'un siège auto ou d'un rehausseur, afin que nous en tenions compte.",
      ],
      links: [
        { label: "Cité des sciences et de l'industrie", href: "https://www.cite-sciences.fr" },
        { label: "Muséum national d'Histoire naturelle", href: "https://www.mnhn.fr" },
      ],
    },
    {
      title: "Que faire à Paris quand il pleut ?",
      paragraphs: [
        "Un week-end pluvieux n'a rien de dramatique à Paris. Les musées sont la solution évidente, mais pensez aussi aux passages couverts du 2e arrondissement (galerie Vivienne, passage des Panoramas), aux grands magasins du boulevard Haussmann, ou à une croisière sur un bateau couvert. Les salles de spectacle, cinémas et concerts complètent bien une soirée.",
        "Pour profiter d'une vue sans se mouiller, la terrasse panoramique des Galeries Lafayette Haussmann est accessible aux heures d'ouverture du magasin, selon la météo. Par temps sec, le toit de l'Arc de Triomphe offre une vue unique sur les Champs-Élysées et La Défense (billet payant, à vérifier sur le site du Centre des monuments nationaux).",
      ],
    },
    {
      title: "Les jardins pour souffler",
      list: [
        "Jardin du Luxembourg : bassin, allées ombragées, Sénat.",
        "Jardin des Tuileries : la grande perspective du Louvre à la Concorde.",
        "Parc des Buttes-Chaumont : colline, falaises et belvédère sur l'est parisien.",
        "Jardin des Plantes : grandes serres, ménagerie et galeries du Muséum.",
        "Parc de la Villette : pelouses, jardins thématiques et Cité des sciences.",
        "Bois de Vincennes et bois de Boulogne : lacs, barques et grandes balades.",
      ],
    },
    {
      title: "Sortir de Paris : Versailles, Disneyland et La Défense",
      paragraphs: [
        "Le château de Versailles se trouve à une vingtaine de kilomètres à l'ouest de Paris. Il est fermé le lundi ; le week-end, arrivez tôt et réservez votre billet en ligne. Comptez une journée entière pour le château, les jardins, le domaine de Trianon et le hameau de la Reine. Tous nos conseils dans le guide « Visiter le château de Versailles depuis Paris ».",
        "Disneyland Paris, à Marne-la-Vallée, à l'est de Paris, demande lui aussi une journée complète, idéalement en partant tôt pour profiter de l'ouverture des parcs. Lire notre guide « Disneyland Paris en taxi van ». Plus proche de nos bases de Bezons et d'Ermont, le quartier de La Défense mérite un détour pour son architecture, la Grande Arche et son parvis, avec une vue dégagée jusqu'à l'Arc de Triomphe.",
        "Pour ces excursions, le taxi van est pratique en groupe : départ depuis votre hôtel ou votre domicile, tout le monde voyage ensemble, et le retour peut être réservé à l'heure de votre choix. En dehors des forfaits aéroport, le prix est communiqué sur devis, lors de la réservation.",
      ],
      links: [
        { label: "Château de Versailles", href: "https://www.chateauversailles.fr" },
        { label: "Disneyland Paris", href: "https://www.disneylandparis.com" },
      ],
    },
    {
      title: "Paris la nuit : le tour des monuments illuminés",
      paragraphs: [
        "Après le dîner, faites le tour des monuments illuminés. C'est l'un des meilleurs souvenirs d'un week-end à Paris, et ce circuit se fait très bien en voiture, en une heure environ selon la circulation. En taxi van, tout le groupe profite de la vue sans chercher où se garer, et l'on peut prévoir un arrêt photo au Trocadéro au moment du scintillement de la tour Eiffel.",
      ],
      list: [
        "Place de la Concorde et Champs-Élysées",
        "Arc de Triomphe et place de l'Étoile",
        "Trocadéro, face à la tour Eiffel",
        "Pont Alexandre-III et Invalides",
        "Louvre et sa pyramide",
        "Quais de Seine, île de la Cité et Notre-Dame",
      ],
      ordered: true,
    },
    {
      title: "Comment se déplacer dans Paris en groupe ou en famille ?",
      paragraphs: [
        "Le métro et le RER sont rapides et pratiques en petit groupe, sans bagages. Ils deviennent moins confortables avec des valises, une poussette, des enfants fatigués en fin de journée ou une personne à mobilité réduite, d'autant que de nombreuses stations n'ont ni ascenseur ni escalator. Île-de-France Mobilités et la RATP publient les plans, l'info trafic et les travaux prévus le week-end, qui peuvent fermer des lignes ou des stations.",
        "Au-delà de 4 personnes, un taxi classique ne suffit plus : il faut prendre deux voitures, se donner rendez-vous et payer deux courses. Un taxi van 7 places, avec un grand coffre, emmène tout le groupe d'un coup, de la porte de l'hôtel à celle du restaurant ou du musée.",
      ],
      table: {
        caption: "Quel moyen de transport choisir pour un week-end à Paris ?",
        head: ["Situation", "Métro / RER", "Taxi classique (4 places)", "Taxi van 7 places"],
        rows: [
          ["2 à 4 personnes sans bagages", "Pratique et rapide", "Confortable", "Possible, surtout avec des achats encombrants"],
          ["5 à 7 personnes", "Faisable, mais on se perd vite", "Deux voitures nécessaires", "Tout le monde ensemble"],
          ["Valises, poussettes", "Escaliers, peu d'ascenseurs", "Coffre limité", "Taxi grand coffre"],
          ["Personne en fauteuil roulant", "Accessibilité inégale", "Fauteuil à plier et à ranger au coffre", "Van TPMR avec rampe arrière, sur réservation"],
          ["Arrivée ou départ aéroport", "RER B (CDG), métro 14 ou Orlyval (Orly)", "Forfait taxi", "Forfait taxi, bagages compris"],
        ],
      },
      links: [IDFM, RATP],
    },
    {
      title: "Arriver à Paris pour le week-end : transfert aéroport et gares",
      paragraphs: [
        "Beaucoup de week-ends commencent par une arrivée à Roissy-Charles-de-Gaulle, à Orly ou dans une grande gare parisienne. En transports en commun, Roissy-CDG est relié à Paris par le RER B, et Orly par la ligne 14 du métro depuis 2024 ou par Orlyval. Avec des valises et en groupe, un transfert aéroport en taxi van évite les correspondances.",
        "Les courses entre Paris et les aéroports de Roissy-CDG et d'Orly sont au forfait : le prix dépend uniquement de la rive de Paris où vous allez, pas des embouteillages. Pour les autres trajets (gares, Beauvais sur demande, banlieue, excursions), le prix est donné sur estimation à la réservation.",
      ],
      table: {
        caption: "Forfaits taxi entre Paris et les aéroports (Seven Taxi)",
        head: ["Trajet", "Forfait", "À partir du 5e passager"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}", "{{extraPassenger}} par passager"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}", "{{extraPassenger}} par passager"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}}", "{{extraPassenger}} par passager"],
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}}", "{{extraPassenger}} par passager"],
          ["Autres trajets (gares, banlieue, Versailles, Disneyland…)", "Sur estimation à la réservation", "Selon le trajet"],
        ],
      },
      tips: [
        "Hors forfaits, le prix est calculé au taximètre selon le tarif préfectoral, avec un minimum de course de {{minimumFare}} ; une majoration de réservation de {{bookingFee}} peut s'appliquer.",
      ],
      links: [PARIS_AEROPORT, { label: "SNCF Connect (trains et gares)", href: "https://www.sncf-connect.com" }],
    },
    {
      title: "Réserver un taxi van 7 places pour votre week-end",
      paragraphs: [
        "Seven Taxi est un taxi van 7 places basé autour de Bezons et d'Ermont, dans le Val-d'Oise. Nous assurons les transferts aéroport (Roissy-CDG, Orly, Beauvais sur demande), les trajets vers les gares, Paris, La Défense, Disneyland et Versailles, ainsi que le transport de personnes en fauteuil roulant. Le paiement se fait en ligne ou à bord.",
        "Le week-end, et surtout pour les départs tôt le matin ou les arrivées tardives, réservez à l'avance sur seventaxi.fr ou par téléphone au 07 64 32 64 32. Pour que tout se passe bien, quelques informations nous sont utiles dès la réservation :",
      ],
      list: [
        "Le numéro de vol ou de train, pour tenir compte de votre heure d'arrivée.",
        "Le nombre de passagers, adultes et enfants.",
        "Le nombre et la taille des bagages, poussettes ou objets encombrants.",
        "Les sièges enfants nécessaires, selon l'âge des enfants.",
        "La présence d'un fauteuil roulant, et s'il est manuel ou électrique.",
        "Les adresses exactes de départ et d'arrivée, et les éventuels arrêts prévus.",
      ],
      ordered: true,
      tips: [
        "Horaires et tarifs des sites touristiques changent selon les saisons : vérifiez toujours sur les sites officiels avant de partir.",
        "Un circuit de soirée ou une excursion avec retour se réserve comme une course classique : précisez simplement l'heure de reprise souhaitée.",
      ],
    },
  ],
  faq: [
    ["Que faire à Paris ce week-end en famille ?", "Une croisière sur la Seine, la Cité des sciences, la Grande Galerie de l'Évolution ou le jardin du Luxembourg plaisent aux enfants comme aux adultes. Alternez une visite le matin et un moment au parc l'après-midi. Consultez aussi l'agenda de l'Office de Tourisme pour les événements du moment."],
    ["Que faire à Paris quand il pleut le week-end ?", "Les musées (Louvre, Orsay, Orangerie, Carnavalet), les passages couverts du 2e arrondissement, les grands magasins du boulevard Haussmann ou une croisière sur un bateau couvert. Pensez à réserver les musées en ligne, ils sont très fréquentés les jours de pluie."],
    ["Quels musées sont fermés le lundi ou le mardi à Paris ?", "Le Louvre et l'Orangerie ferment le mardi, tout comme la Grande Galerie de l'Évolution. Le musée d'Orsay, le musée Carnavalet, la Cité des sciences et le château de Versailles ferment le lundi. Vérifiez toujours sur leurs sites, des fermetures exceptionnelles sont possibles."],
    ["Comment visiter Paris en 2 jours ?", "Regroupez les visites par quartier : la tour Eiffel, Orsay et une croisière un jour, le Louvre, Notre-Dame, le Marais et Montmartre le lendemain. Réservez à l'avance les sites à créneaux horaires et gardez du temps pour flâner. Notre programme type ci-dessus donne un exemple équilibré."],
    ["Quels quartiers de Paris sont ouverts le dimanche ?", "Le Marais est l'un des quartiers où une grande partie des commerces reste ouverte le dimanche. Les puces de Saint-Ouen sont ouvertes du samedi au lundi, et de nombreux marchés de quartier se tiennent le dimanche matin. Les musées sont en général ouverts le week-end."],
    ["Faut-il réserver la tour Eiffel à l'avance le week-end ?", "Oui, c'est fortement conseillé : les files d'attente sont longues le samedi et le dimanche. Les billets se réservent sur le site officiel de la tour Eiffel. Sans monter, le Trocadéro et le Champ-de-Mars offrent de très belles vues gratuites."],
    ["À quelle heure scintille la tour Eiffel ?", "Une fois la nuit tombée, la tour Eiffel scintille à chaque heure pile pendant 5 minutes. Le Trocadéro est le meilleur point de vue pour en profiter. Les horaires d'illumination peuvent varier : consultez le site officiel."],
    ["Comment se déplacer à plusieurs dans Paris ?", "Le métro est pratique en petit groupe et sans bagages. À 5 personnes ou plus, avec des enfants, des valises ou des personnes âgées, un taxi van 7 places évite de prendre deux voitures et de se séparer. Il se réserve à l'avance, surtout le week-end."],
    ["Existe-t-il un taxi 7 places à Paris pour un groupe ?", "Oui, certains taxis sont des vans de 7 places, comme Seven Taxi. Ils permettent de transporter tout le groupe et ses bagages en un seul véhicule. Un supplément s'applique par passager à partir du 5e, soit {{extraPassenger}} chez nous."],
    ["Combien coûte un taxi de Roissy-CDG ou d'Orly à Paris ?", "Les trajets sont au forfait : {{cdgRiveDroite}} entre Roissy-CDG et Paris rive droite, {{cdgRiveGauche}} pour la rive gauche, {{orlyRiveDroite}} entre Orly et Paris rive droite, {{orlyRiveGauche}} pour la rive gauche. Un supplément de {{extraPassenger}} s'applique par passager à partir du 5e."],
    ["Peut-on aller à Versailles ou à Disneyland en taxi depuis Paris ?", "Oui, en taxi van c'est pratique pour un groupe ou une famille, avec un départ depuis l'hôtel et un retour à l'heure choisie. Ces trajets ne sont pas au forfait : le prix est donné sur estimation lors de la réservation. Pensez à réserver aussi vos billets d'entrée en ligne."],
    ["Peut-on réserver un taxi pour une personne en fauteuil roulant à Paris ?", "Oui, Seven Taxi propose le transport de personnes à mobilité réduite (PMR) sur réservation. Le van, équipé d'une rampe arrière et d'un ancrage homologué à 4 points, accueille 1 fauteuil roulant, manuel ou électrique, et jusqu'à 5 accompagnants. Précisez le type de fauteuil et le nombre d'accompagnants. Pour vos visites, vérifiez aussi l'accessibilité sur le site de chaque musée ou monument."],
    ["Où trouver l'agenda des sorties à Paris ce week-end ?", "L'Office de Tourisme de Paris (parisjetaime.com) publie l'agenda des expositions, concerts et événements, et ses conseillers répondent aux visiteurs. Visit Paris Region couvre aussi les sorties dans toute l'Île-de-France."],
  ],
  sources: [
    OT_PARIS,
    VISIT_REGION,
    FRANCE_FR,
    { label: "Tour Eiffel", href: "https://www.toureiffel.paris" },
    { label: "Musée du Louvre", href: "https://www.louvre.fr" },
    { label: "Paris Musées", href: "https://www.parismusees.paris.fr" },
    { label: "Centre des monuments nationaux", href: "https://www.monuments-nationaux.fr" },
    PARIS_AEROPORT,
    IDFM,
    RATP,
  ],
};
