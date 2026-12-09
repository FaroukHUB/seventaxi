import type { MagArticle } from "../types";
import { OT_PARIS, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "metro-paris-sites-touristiques-quelle-ligne",
  category: "Pratique",
  title: "Quelle ligne de métro pour les grands sites touristiques de Paris ?",
  description:
    "Tour Eiffel, Louvre, Notre-Dame, Montmartre, Versailles, Disneyland : la bonne station, la bonne ligne de métro ou de RER, les tickets 2026 et nos itinéraires.",
  intro:
    "Le métro reste le moyen le plus simple et le moins cher pour visiter Paris : seize lignes numérotées, cinq lignes de RER, plus de trois cents stations et, depuis la réforme tarifaire d'Île-de-France Mobilités de 2025, un ticket au prix unique quelle que soit la distance. Encore faut-il savoir à quelle station descendre. « Tour Eiffel » n'est le nom d'aucune station de métro, la station « Louvre-Rivoli » n'est pas la plus pratique pour entrer au musée, et le Centre Pompidou est fermé pour plusieurs années. Ce guide rassemble, site par site, les stations les plus proches et les lignes qui les desservent, puis explique comment lire le plan, choisir le bon titre de transport en 2026, éviter les pièges (pickpockets, escaliers, fin de service) et enchaîner les visites à pied. Les informations ont été vérifiées auprès de la RATP, d'Île-de-France Mobilités et des sites officiels des monuments en décembre 2026 ; les tarifs et horaires peuvent toutefois évoluer, notamment au 1er janvier : vérifiez toujours avant de partir.",
  image: "/images/mag/guide-metro-entree.jpg",
  imageAlt: "Entrée de métro Art nouveau parisienne à l'aube, rue déserte",
  readingMinutes: 27,
  publishedAt: "2026-12-09",
  keywords: [
    "quelle ligne de métro pour la tour Eiffel",
    "métro tour Eiffel station la plus proche",
    "métro Louvre quelle station",
    "métro Notre-Dame de Paris",
    "métro Sacré-Cœur Montmartre Anvers Abbesses",
    "métro Arc de Triomphe Champs-Élysées",
    "métro musée d'Orsay",
    "métro catacombes Denfert-Rochereau",
    "RER C Versailles depuis Paris",
    "RER A Disneyland Paris",
    "plan métro Paris touristique",
    "ticket métro Paris prix 2026",
    "Paris Visite 2026 prix",
    "Navigo Easy touriste",
    "Navigo semaine touriste 2026",
    "dernier métro Paris vendredi samedi",
    "bus 69 Paris touristique",
    "itinéraire Paris 2 jours en métro",
    "métro Paris accessible fauteuil roulant",
  ],
  essentials: [
    "Tour Eiffel : Bir-Hakeim (ligne 6), Trocadéro (lignes 6 et 9) ou Champ de Mars–Tour Eiffel (RER C). Louvre : Palais Royal–Musée du Louvre (lignes 1 et 7). Notre-Dame et Sainte-Chapelle : Cité (ligne 4) ou Saint-Michel Notre-Dame (RER B et C).",
    "Montmartre : Anvers (ligne 2) puis le funiculaire, ou Abbesses (ligne 12). Arc de Triomphe : Charles de Gaulle–Étoile (lignes 1, 2, 6 et RER A).",
    "En 2026, un trajet en métro, RER ou train coûte 2,55 € (1,30 € tarif réduit), quelle que soit la distance en Île-de-France, Versailles et Disneyland compris ; seuls les aéroports ont un billet à part (14 €).",
    "Les tickets en carton ne sont plus vendus : on achète ses trajets sur un passe Navigo Easy (2 €), sur son téléphone, ou l'on prend un forfait Navigo Jour (12,30 €), Navigo Semaine (32,40 €) ou Paris Visite.",
    "Le métro circule de 5 h 30 environ jusqu'à 1 h 15 environ, et jusqu'à 2 h 15 environ les vendredis, samedis et veilles de fête ; les bus Noctilien prennent ensuite le relais.",
    "Le Centre Pompidou est fermé pour rénovation depuis septembre 2025, avec une réouverture annoncée pour 2030. Seule la ligne 14 du métro est entièrement accessible en fauteuil roulant.",
  ],
  sections: [
    {
      title: "Comprendre le plan du métro en cinq minutes",
      paragraphs: [
        "Le plan du métro parisien paraît touffu au premier regard, mais il obéit à quelques règles simples. Chaque ligne porte un numéro, de 1 à 14, auxquels s'ajoutent deux petites lignes notées 3bis et 7bis. Chaque numéro est associé à une couleur qui reste la même sur les plans, les panneaux en station et les applications : le jaune de la ligne 1, le bleu foncé de la ligne 2, le violet de la ligne 4 ou de la ligne 14, le vert clair de la ligne 6, etc. Les lignes de RER, elles, sont désignées par des lettres (A, B, C, D, E) et circulent à la fois dans Paris et loin en banlieue.",
        "La règle la plus importante est celle de la direction : on ne cherche pas un quai « vers le nord » ou « vers le sud », mais le nom du terminus, c'est-à-dire la dernière station de la ligne dans le sens où l'on veut aller. Si vous êtes à Concorde sur la ligne 1 et que vous voulez aller au Louvre, vous regardez sur le plan dans quel sens se trouve le Louvre, puis vous suivez les panneaux « Château de Vincennes », terminus situé à l'est. Dans l'autre sens, la ligne 1 va vers « La Défense ».",
      ],
      list: [
        "Repérez votre station de départ et celle d'arrivée sur le plan, puis la ou les lignes qui les relient.",
        "Si elles ne sont pas sur la même ligne, cherchez une station où les deux lignes se croisent : c'est la correspondance.",
        "Pour chaque ligne, notez le nom du terminus dans votre sens de circulation : c'est lui qui figure sur les panneaux et à l'avant des rames.",
        "En station, suivez les panneaux de couleur « Correspondance » avec le numéro et le terminus de la ligne suivante ; la sortie est indiquée par des panneaux « Sortie », souvent avec le nom des rues.",
        "Sur les lignes qui se divisent en branches (la ligne 7 au sud, la ligne 13 au nord, et la plupart des RER), vérifiez le terminus exact affiché sur le quai : tous les trains ne vont pas au même endroit.",
        "Les plans de quartier affichés près des sorties montrent la position des monuments : prenez une minute pour choisir la bonne sortie, cela évite des détours en surface.",
      ],
      tips: [
        "Les applications Bonjour RATP et Île-de-France Mobilités calculent l'itinéraire, indiquent les travaux et les fermetures de stations, et vendent les titres de transport. Elles sont plus fiables qu'un plan papier ancien.",
        "Les noms de stations ne correspondent pas toujours au monument : la station Louvre–Rivoli est à quelques minutes du musée, mais l'accès le plus direct à la pyramide se fait par Palais Royal–Musée du Louvre.",
      ],
      links: [
        { label: "RATP — plans du métro, du RER et des bus", href: "https://www.ratp.fr/plans", note: "plans officiels téléchargeables" },
        IDFM,
      ],
    },
    {
      title: "Métro, RER et correspondances : ce qu'il faut savoir avant de partir",
      paragraphs: [
        "Dans Paris, le métro et le RER se complètent. Le métro dessert finement la ville avec des stations rapprochées ; le RER s'arrête moins souvent, va plus vite et file jusqu'en grande banlieue, à Versailles, à Disneyland Paris ou aux aéroports. Pour les touristes, trois lignes de RER comptent particulièrement : le RER A (Charles de Gaulle–Étoile, Auber, Châtelet–Les Halles, Gare de Lyon, puis Marne-la-Vallée–Chessy pour Disneyland), le RER B (Gare du Nord, Châtelet, Saint-Michel Notre-Dame, Luxembourg, Denfert-Rochereau) et le RER C, qui longe la rive gauche de la Seine (Musée d'Orsay, Invalides, Champ de Mars–Tour Eiffel) avant de rejoindre Versailles.",
        "Les correspondances se font sans repayer à l'intérieur du réseau métro et RER, tant que vous ne sortez pas. Certaines sont très longues : Châtelet–Les Halles, Montparnasse–Bienvenüe ou Charles de Gaulle–Étoile imposent plusieurs minutes de couloirs, d'escaliers et de tapis roulants. Avec des enfants ou des valises, il est souvent plus agréable de choisir un itinéraire avec une correspondance de moins, quitte à marcher un peu en surface.",
        "Dans le RER, gardez votre titre de transport jusqu'à la sortie : les portiques de sortie des gares RER demandent de valider à nouveau, et des contrôles ont lieu régulièrement. Un titre non validé ou absent expose à une amende.",
      ],
      image: { src: "/images/mag/guide-metro-quai.jpg", alt: "Quai de métro carrelé blanc avec une rame qui arrive", caption: "Le carrelage blanc biseauté, signature des stations parisiennes depuis 1900 (image d'illustration)." },
      tips: [
        "Les week-ends et l'été, certaines lignes ou stations ferment pour travaux et sont remplacées par des bus. Consultez l'info trafic de la RATP la veille et le matin même, surtout pour le RER C, régulièrement concerné l'été.",
        "Sur les quais, les rames annoncent leur destination sur un écran ou à l'avant du train : sur les RER, vérifiez que le train s'arrête bien à votre gare (certaines missions sont directes et sautent des arrêts).",
      ],
      links: [
        { label: "RATP — info trafic en temps réel", href: "https://www.ratp.fr/infos-trafic", note: "travaux, fermetures, perturbations" },
      ],
    },
    {
      title: "Tableau 1 — Les grands sites du centre : Louvre, Notre-Dame, Orsay, Quartier latin",
      paragraphs: [
        "Le cœur historique de Paris, entre le Louvre, l'île de la Cité et le Quartier latin, se parcourt facilement à pied une fois sur place. Le métro sert surtout à y arriver et à en repartir. Voici les stations les plus pratiques pour chaque site.",
      ],
      table: {
        caption: "Sites du centre de Paris : stations les plus proches et lignes (vérifié sur ratp.fr, décembre 2026)",
        head: ["Site", "Station(s) la/les plus proche(s)", "Ligne(s)", "Remarque"],
        rows: [
          ["Musée du Louvre", "Palais Royal–Musée du Louvre ; Pyramides ; Louvre–Rivoli", "Métro 1 et 7 ; 7 et 14 ; 1", "Palais Royal–Musée du Louvre donne l'accès le plus direct à la pyramide et au Carrousel."],
          ["Cathédrale Notre-Dame", "Cité ; Saint-Michel Notre-Dame ; Saint-Michel", "Métro 4 ; RER B et C ; métro 4", "Rouverte au public depuis décembre 2024. Cité est sur l'île même, à quelques minutes du parvis."],
          ["Sainte-Chapelle et Conciergerie", "Cité ; Saint-Michel", "Métro 4", "La Sainte-Chapelle est dans l'enceinte du Palais de justice, à côté de la station Cité."],
          ["Musée d'Orsay", "Musée d'Orsay ; Solférino", "RER C ; métro 12", "La gare RER est au pied du musée ; Solférino est à quelques minutes à pied."],
          ["Panthéon et Quartier latin", "Luxembourg ; Cardinal Lemoine ; Maubert–Mutualité ; Place Monge", "RER B ; métro 10 ; métro 10 ; métro 7", "Luxembourg est aussi la station du jardin du Luxembourg."],
          ["Marais et Centre Pompidou", "Rambuteau ; Hôtel de Ville ; Saint-Paul ; Chemin Vert", "Métro 11 ; 1 et 11 ; 1 ; 8", "Centre Pompidou fermé pour travaux depuis septembre 2025 (réouverture annoncée en 2030). Chemin Vert est la plus proche de la place des Vosges."],
          ["Les Halles, Châtelet", "Châtelet ; Châtelet–Les Halles", "Métro 1, 4, 7, 11, 14 ; RER A, B, D", "Grand pôle de correspondance, pratique mais vaste : prévoyez du temps pour changer de ligne."],
        ],
      },
      tips: [
        "Le Centre Pompidou a fermé ses portes le 22 septembre 2025 pour une rénovation de grande ampleur ; sa réouverture est annoncée pour 2030. Pendant les travaux, une partie de sa programmation est présentée hors les murs (notamment au Grand Palais) : consultez le site officiel avant de vous déplacer.",
        "Entre le Louvre et le musée d'Orsay, la passerelle Léopold-Sédar-Senghor permet de traverser la Seine à pied en une dizaine de minutes : inutile de reprendre le métro.",
      ],
      links: [
        { label: "RATP — Comment aller à Notre-Dame de Paris ?", href: "https://www.ratp.fr/visiter-paris/lieux/notre-dame" },
        { label: "RATP — Comment aller au Panthéon ?", href: "https://www.ratp.fr/visiter-paris/lieux/pantheon" },
        { label: "Centre Pompidou — fermeture pour travaux", href: "https://www.centrepompidou.fr", note: "programmation pendant la fermeture" },
      ],
    },
    {
      title: "Tableau 2 — Tour Eiffel, Champs-Élysées, Opéra, Invalides et Montmartre",
      paragraphs: [
        "L'ouest de Paris et Montmartre concentrent les images les plus célèbres de la ville. Les distances y sont plus grandes : entre la tour Eiffel et l'Arc de Triomphe, comptez une bonne demi-heure de marche. Le métro devient alors vraiment utile.",
      ],
      table: {
        caption: "Sites de l'ouest et du nord de Paris : stations les plus proches et lignes",
        head: ["Site", "Station(s) la/les plus proche(s)", "Ligne(s)", "Remarque"],
        rows: [
          ["Tour Eiffel", "Bir-Hakeim ; Champ de Mars–Tour Eiffel ; Trocadéro", "Métro 6 ; RER C ; métro 6 et 9", "Le site officiel de la tour indique environ 5 minutes à pied depuis le RER C et moins de 10 minutes depuis Bir-Hakeim. Trocadéro offre la vue classique, de l'autre côté de la Seine."],
          ["Arc de Triomphe", "Charles de Gaulle–Étoile", "Métro 1, 2 et 6 ; RER A", "On rejoint l'Arc par un passage souterrain : ne traversez jamais la place de l'Étoile en surface."],
          ["Avenue des Champs-Élysées", "George V ; Franklin D. Roosevelt ; Champs-Élysées–Clemenceau", "Métro 1 ; 1 et 9 ; 1 et 13", "La ligne 1 longe toute l'avenue, de l'Étoile à la Concorde."],
          ["Opéra Garnier et grands magasins", "Opéra ; Auber ; Chaussée d'Antin–La Fayette ; Havre–Caumartin", "Métro 3, 7, 8 ; RER A ; métro 7 et 9 ; métro 3 et 9", "La station Opéra débouche face au palais Garnier ; Chaussée d'Antin–La Fayette dessert les Galeries Lafayette."],
          ["Hôtel des Invalides, musée de l'Armée", "Invalides ; La Tour-Maubourg ; Varenne", "Métro 8 et 13, RER C ; métro 8 ; métro 13", "Varenne est aussi la station du musée Rodin."],
          ["Sacré-Cœur et Montmartre", "Anvers ; Abbesses ; Blanche ; Pigalle", "Métro 2 ; 12 ; 2 ; 2 et 12", "Depuis Anvers, la rue de Steinkerque mène au funiculaire et aux escaliers de la butte."],
          ["Place de la Concorde, jardin des Tuileries", "Concorde ; Tuileries", "Métro 1, 8 et 12 ; métro 1", "Point de départ idéal pour remonter les Champs-Élysées ou rejoindre le Louvre à pied."],
        ],
      },
      tips: [
        "La ligne 6 sort de terre entre Passy et Bir-Hakeim et traverse la Seine sur le pont de Bir-Hakeim : asseyez-vous côté tour Eiffel pour une vue gratuite et spectaculaire.",
        "À Abbesses, la station est très profonde : l'ascenseur est souvent saturé et l'escalier compte de très nombreuses marches. Avec des enfants ou des personnes fatiguées, Anvers puis le funiculaire est généralement plus confortable.",
      ],
      links: [
        { label: "RATP — Comment aller à la tour Eiffel ?", href: "https://www.ratp.fr/visiter-paris/lieux/tour-eiffel" },
        { label: "Tour Eiffel — site officiel, accès", href: "https://www.toureiffel.paris", note: "entrées, horaires, billetterie" },
      ],
    },
    {
      title: "La tour Eiffel en métro : quelle station choisir selon votre programme",
      paragraphs: [
        "Aucune station ne s'appelle « Tour Eiffel », ce qui déroute beaucoup de visiteurs. Trois options se valent, selon ce que vous voulez faire avant ou après la visite.",
      ],
      list: [
        "Bir-Hakeim (ligne 6) : la station de métro la plus proche du pied de la tour. Pratique si vous arrivez de Montparnasse, de la place d'Italie ou de Nation, toutes sur la ligne 6.",
        "Champ de Mars–Tour Eiffel (RER C) : la gare la plus proche de l'entrée, à environ cinq minutes à pied. Idéale si vous venez du musée d'Orsay, des Invalides ou de Versailles, qui sont sur le même RER.",
        "Trocadéro (lignes 6 et 9) : on arrive sur l'esplanade du palais de Chaillot, face à la tour, pour la photo. Il faut ensuite descendre les jardins et traverser le pont d'Iéna, une dizaine de minutes de marche.",
        "École Militaire (ligne 8) : pratique pour arriver par le Champ-de-Mars depuis l'est, avec la tour au bout de la pelouse ; le site officiel compte environ un quart d'heure à pied.",
      ],
      tips: [
        "Le RER C est régulièrement interrompu dans Paris pendant l'été pour travaux (en 2026, la section centrale a été fermée de mi-juillet à fin août). Hors de ces périodes, vérifiez tout de même l'info trafic : en cas de fermeture, la ligne 6 jusqu'à Bir-Hakeim est la meilleure alternative.",
      ],
    },
    {
      title: "Montmartre et le Sacré-Cœur : métro, funiculaire ou escaliers",
      paragraphs: [
        "La basilique du Sacré-Cœur domine Paris du haut de la butte Montmartre. Le métro vous dépose en bas : il reste ensuite à monter, et c'est là que le choix de la station compte.",
        "Depuis la station Anvers (ligne 2), on remonte la rue de Steinkerque, souvent très fréquentée, jusqu'au square Louise-Michel. Là, deux solutions : les escaliers qui grimpent tout droit vers la basilique, ou le funiculaire de Montmartre, exploité par la RATP, qui relie la place Saint-Pierre au parvis en quelques instants. Le funiculaire s'utilise avec un titre de transport métro-train-RER (un trajet, montée ou descente) ou avec un forfait Navigo ou Paris Visite ; la RATP accepte aussi le paiement sans contact par carte bancaire directement au funiculaire.",
        "Depuis la station Abbesses (ligne 12), on arrive au cœur du village de Montmartre, près du mur des je-t'aime, et l'on monte à pied par les ruelles vers la place du Tertre puis la basilique. Une dizaine de minutes de marche en pente sont à prévoir. Pour une boucle agréable, on peut monter par Abbesses et redescendre par le funiculaire vers Anvers, ou l'inverse.",
      ],
      tips: [
        "Le funiculaire est parfois arrêté pour maintenance, pendant quelques heures ou plusieurs jours : la RATP l'indique sur sa page d'info trafic. Prévoyez l'option des escaliers.",
        "Autour du Sacré-Cœur et de la rue de Steinkerque, méfiez-vous des sollicitations insistantes (bracelets « offerts », pétitions) : déclinez poliment et continuez votre chemin.",
      ],
      links: [
        { label: "RATP — paiement par carte bancaire au funiculaire", href: "https://www.ratp.fr/titres-et-tarifs/paiement-par-carte-bancaire" },
      ],
    },
    {
      title: "Tableau 3 — Sites hors du centre : catacombes, Père-Lachaise, La Villette, Bercy, Saint-Denis",
      paragraphs: [
        "Certains sites très visités se trouvent dans les arrondissements périphériques ou juste au-delà du périphérique. Ils se rejoignent sans difficulté en métro, souvent sans changement depuis le centre.",
      ],
      table: {
        caption: "Sites périphériques : stations et lignes",
        head: ["Site", "Station(s) la/les plus proche(s)", "Ligne(s)", "Remarque"],
        rows: [
          ["Catacombes de Paris", "Denfert-Rochereau", "Métro 4 et 6 ; RER B", "L'entrée est place Denfert-Rochereau, juste à la sortie de la station. Réservation conseillée."],
          ["Cimetière du Père-Lachaise", "Père Lachaise ; Philippe Auguste ; Gambetta", "Métro 2 et 3 ; métro 2 ; métro 3", "Philippe Auguste est proche de l'entrée principale (boulevard de Ménilmontant) ; Gambetta permet d'entrer par le haut et de redescendre."],
          ["Parc de la Villette, Cité des sciences, Philharmonie", "Porte de la Villette ; Porte de Pantin", "Métro 7 ; métro 5", "Porte de la Villette pour la Cité des sciences et la Géode ; Porte de Pantin pour la Philharmonie et la Grande Halle. Le tramway T3b dessert aussi les deux."],
          ["Bercy : Accor Arena, parc et Bercy Village", "Bercy ; Cour Saint-Émilion", "Métro 6 et 14 ; métro 14", "Cour Saint-Émilion débouche sur Bercy Village ; Bercy est la station de l'Accor Arena."],
          ["Basilique de Saint-Denis", "Basilique de Saint-Denis", "Métro 13", "Prenez un train de la branche Saint-Denis–Université (la ligne 13 se divise au nord)."],
          ["Stade de France", "Stade de France–Saint-Denis ; La Plaine–Stade de France ; Saint-Denis–Porte de Paris ; Saint-Denis–Pleyel", "RER D ; RER B ; métro 13 ; métro 14", "Les soirs de match ou de concert, les stations sont saturées : partez tôt et repérez votre retour."],
          ["Bastille et canal Saint-Martin", "Bastille ; République ; Jacques Bonsergent", "Métro 1, 5, 8 ; 3, 5, 8, 9, 11 ; 5", "Bastille donne aussi accès au port de l'Arsenal et à l'Opéra Bastille."],
        ],
      },
      tips: [
        "La ligne 13 se divise en deux branches au nord (Saint-Denis–Université et Les Courtilles). Pour la basilique de Saint-Denis, vérifiez le terminus affiché sur le quai avant de monter.",
        "La ligne 14, prolongée en 2024, relie désormais Saint-Denis–Pleyel au nord à l'aéroport d'Orly au sud, en passant par Saint-Lazare, Madeleine, Pyramides, Châtelet, Gare de Lyon et Bercy.",
      ],
      links: [
        { label: "RATP — Comment aller au Stade de France ?", href: "https://www.ratp.fr/visiter-paris/lieux/stade-de-france" },
      ],
    },
    {
      title: "Tableau 4 — Versailles et Disneyland Paris en RER",
      paragraphs: [
        "Deux excursions incontournables se font très bien en transports en commun, et la réforme tarifaire de 2025 les a rendues nettement moins chères : un ticket métro-train-RER à 2,55 € suffit désormais pour aller de Paris à Versailles ou à Disneyland, alors qu'il fallait auparavant un billet spécifique plus coûteux.",
      ],
      table: {
        caption: "Excursions depuis Paris : gares, lignes et conseils",
        head: ["Destination", "Gare d'arrivée", "Ligne(s) depuis Paris", "Remarque"],
        rows: [
          ["Château de Versailles", "Versailles Château Rive Gauche", "RER C (depuis Saint-Michel Notre-Dame, Musée d'Orsay, Invalides, Champ de Mars–Tour Eiffel)", "Environ 10 minutes à pied jusqu'au château. Vérifiez le terminus : tous les RER C ne vont pas à Versailles."],
          ["Château de Versailles (autres accès)", "Versailles Rive Droite ; Versailles Chantiers", "Train ligne L depuis Saint-Lazare ; train ligne N depuis Montparnasse (et certains RER C)", "Alternatives utiles quand le RER C est en travaux ; marche un peu plus longue jusqu'au château."],
          ["Disneyland Paris", "Marne-la-Vallée–Chessy", "RER A (depuis Charles de Gaulle–Étoile, Auber, Châtelet–Les Halles, Gare de Lyon, Nation)", "La gare est à l'entrée des parcs. Prenez un train de la branche Marne-la-Vallée–Chessy, et non Boissy-Saint-Léger."],
          ["Saint-Germain-en-Laye (château, terrasse)", "Saint-Germain-en-Laye", "RER A, branche ouest", "Autre excursion facile au même tarif, à l'opposé de Disneyland sur le RER A."],
        ],
      },
      tips: [
        "Le RER A est l'une des lignes les plus fréquentées d'Europe : aux heures de pointe (environ 7 h 30–9 h 30 et 17 h–19 h 30), les rames sont bondées. Pour Disneyland avec des enfants, partez avant ou après ces créneaux.",
        "Pour Versailles, consultez l'info trafic du RER C avant le départ : la ligne connaît des fermetures fréquentes le week-end et une longue interruption estivale dans Paris.",
      ],
      links: [
        { label: "Versailles depuis Paris : tous les moyens d'y aller", href: "/mag/versailles-depuis-paris" },
        { label: "Disneyland Paris en taxi van", href: "/mag/disneyland-paris-en-taxi-van" },
        { label: "Château de Versailles — site officiel", href: "https://www.chateauversailles.fr", note: "horaires, billets, jours de fermeture" },
      ],
    },
    {
      title: "Quels titres de transport acheter en 2026 ?",
      paragraphs: [
        "La tarification des transports d'Île-de-France a été profondément simplifiée le 1er janvier 2025. Il n'existe plus de zones pour les tickets à l'unité : un trajet en métro, RER ou train coûte le même prix partout dans la région, aéroports exceptés. Le ticket « t+ » a été remplacé par deux titres distincts : le ticket métro-train-RER et le ticket bus-tram. Les correspondances entre métro, RER et train sont incluses, mais pas entre le métro et le bus.",
        "Autre changement majeur : les tickets en carton ont disparu. Leur vente a cessé en 2025, ils ne sont plus acceptés dans les bus et tramways, et la RATP a fixé au 14 décembre 2026 inclus leur dernier jour de validité dans le métro et le RER ; les tickets restants peuvent être échangés contre des titres dématérialisés pendant une période limitée (jusqu'au 14 janvier 2027 selon les informations publiées). Désormais, on charge ses titres sur un passe Navigo (Easy ou Découverte) ou directement sur son smartphone.",
      ],
      table: {
        caption: "Principaux titres pour un séjour touristique, tarifs au 1er janvier 2026 (sources : Île-de-France Mobilités, RATP)",
        head: ["Titre", "Prix 2026", "Validité", "Pour qui ?"],
        rows: [
          ["Ticket métro-train-RER", "2,55 € (réduit 1,30 €)", "Un trajet en métro, RER ou train, correspondances incluses, partout en Île-de-France sauf aéroports", "Quelques trajets dans la journée"],
          ["Ticket bus-tram", "2,05 € (réduit 1,05 €)", "Un trajet en bus ou tramway, correspondances bus-tram incluses pendant 90 minutes", "Trajets en bus panoramiques"],
          ["Passe Navigo Easy", "2 € (le support)", "Carte anonyme, rechargeable, sur laquelle on charge tickets ou Navigo Jour", "Visiteurs sans smartphone compatible"],
          ["Forfait Navigo Jour", "12,30 €", "Illimité une journée (de 0 h à 23 h 59), toutes zones, hors aéroports", "À partir de 5 trajets dans la journée"],
          ["Forfait Navigo Semaine", "32,40 € (+ passe Navigo Découverte à 5 € avec photo)", "Illimité du lundi au dimanche, toutes zones, aéroports compris", "Séjours de 4 jours ou plus, du lundi au dimanche"],
          ["Paris Visite 1 / 2 / 3 / 5 jours", "30,60 € / 45,40 € / 63,80 € / 78,00 € (enfant 4–9 ans : 15,30 € / 22,70 € / 31,90 € / 39,00 €)", "Illimité sur jours consécutifs, toutes zones, aéroports compris, avec réductions chez des partenaires", "Visiteurs qui veulent un seul titre incluant l'aéroport"],
          ["Billet Paris Région ⇄ Aéroports", "14 € (réduit 7 €)", "Un trajet vers ou depuis Roissy-CDG ou Orly", "Arrivée et départ en avion"],
        ],
      },
      tips: [
        "Faites le calcul : avec 4 trajets dans la journée, le ticket à l'unité (4 × 2,55 € = 10,20 €) reste moins cher que le Navigo Jour à 12,30 €. Le Paris Visite n'est intéressant que si vous l'utilisez beaucoup ou si vous comptez son trajet aéroport et ses réductions.",
        "Le Navigo Semaine fonctionne du lundi au dimanche, quel que soit le jour d'achat : acheté un jeudi, il ne couvre que quatre jours. Il s'achète du vendredi précédent au jeudi de la semaine concernée.",
        "Il n'existe plus de carnet de 10 tickets à tarif réduit : chaque trajet coûte 2,55 €. Le contrat Navigo Liberté+ (paiement après usage, 2,04 € le trajet métro-train-RER avec plafond journalier de 12,30 €) concerne surtout les résidents ; il est désormais proposé dans l'application Bonjour RATP, vérifiez les conditions d'accès.",
        "Les tarifs changent généralement au 1er janvier. Île-de-France Mobilités a annoncé fin 2026 des hausses pour 2027 : vérifiez les prix sur son site si vous voyagez en début d'année.",
      ],
      links: [
        { label: "Île-de-France Mobilités — tarifs 2026", href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026" },
        { label: "RATP — ticket métro-train-RER", href: "https://www.ratp.fr/titres-et-tarifs/ticket-metro-train-rer" },
        { label: "RATP — forfait Paris Visite", href: "https://www.ratp.fr/titres-et-tarifs/forfait-paris-visite" },
        { label: "Île-de-France Mobilités — passe Navigo Easy", href: "https://www.iledefrance-mobilites.fr/titres-et-tarifs/supports/passe-navigo-easy" },
      ],
    },
    {
      title: "Acheter et valider ses titres sur smartphone ou sur Navigo Easy",
      paragraphs: [
        "Deux façons de faire coexistent. La première consiste à acheter un passe Navigo Easy (2 €) aux guichets ou aux automates des stations, puis à y charger des tickets métro-train-RER, des tickets bus-tram ou un forfait Navigo Jour. Le passe n'est pas nominatif : il peut servir à plusieurs personnes, mais pas en même temps, car un passe ne sert qu'à un voyageur à la fois. Une famille de quatre a donc besoin de quatre passes.",
        "La seconde consiste à acheter ses titres dans l'application Bonjour RATP ou dans l'application Île-de-France Mobilités, puis à valider directement avec son téléphone en l'approchant du valideur. Cette option dépend de la compatibilité du téléphone (puce NFC notamment) ; les applications indiquent si votre appareil est éligible. Les mêmes applications permettent aussi de recharger un passe Navigo posé contre un téléphone compatible.",
      ],
      list: [
        "Un titre par personne : chaque voyageur, enfant de 4 ans et plus compris, doit avoir son propre titre validé ; les enfants de moins de 4 ans voyagent gratuitement.",
        "Validez à chaque entrée, y compris en correspondance entre métro et RER si un valideur se présente, et conservez le titre jusqu'à la sortie.",
        "Le billet aéroport ne peut pas être chargé sur un support contenant déjà des tickets métro-train-RER : utilisez un support différent ou votre téléphone.",
        "Un téléphone déchargé, c'est un titre inaccessible : gardez de la batterie, surtout pour le trajet du retour.",
        "En cas de doute, les agents en station et aux guichets renseignent les voyageurs, en plusieurs langues dans les grandes gares.",
      ],
      tips: [
        "Le Navigo Semaine ne se charge pas sur un Navigo Easy : il faut un passe Navigo Découverte (5 €, avec une photo d'identité) ou un téléphone compatible.",
      ],
      links: [
        { label: "RATP — titres sur smartphone", href: "https://www.ratp.fr/titres-et-tarifs/ticket-t-sur-passe-navigo-easy-et-telephone" },
        { label: "RATP — fin des tickets en carton", href: "https://www.ratp.fr/tickets-carton-vente-terminee" },
      ],
    },
    {
      title: "Horaires, fin de service et lignes automatiques",
      paragraphs: [
        "Le métro ouvre vers 5 h 30 et ferme vers 1 h 15 du dimanche au jeudi. Les vendredis, samedis et veilles de jours fériés, le service est prolongé jusqu'à 2 h 15 environ. Ces heures correspondent à l'arrivée des derniers trains au terminus : le dernier passage à votre station peut être plus tôt, selon votre position sur la ligne. Les RER ont leurs propres horaires, souvent un peu différents. Après la fermeture, le réseau de bus de nuit Noctilien prend le relais entre 0 h 30 et 5 h 30 environ, avec de grands pôles à Châtelet, Gare de Lyon, Gare de l'Est et Montparnasse.",
        "Trois lignes de métro sont entièrement automatiques, sans conducteur : la ligne 14 (automatique depuis son ouverture en 1998), la ligne 1 (automatisée en 2012) et la ligne 4 (automatisée fin 2023). Elles sont équipées de portes palières sur les quais, offrent des fréquences élevées et une bonne régularité. La ligne 1, qui relie La Défense, l'Arc de Triomphe, les Champs-Élysées, la Concorde, le Louvre, l'Hôtel de Ville, le Marais et Bastille, est de fait la ligne touristique par excellence. La ligne 4 traverse la ville du nord au sud en passant par Gare du Nord, Châtelet, Cité, Saint-Michel, Saint-Germain-des-Prés, Montparnasse et Denfert-Rochereau.",
      ],
      table: {
        caption: "Horaires indicatifs du métro parisien (source : RATP) — à vérifier pour votre station",
        head: ["Jour", "Premiers trains", "Derniers trains au terminus", "Après la fermeture"],
        rows: [
          ["Du dimanche au jeudi", "Vers 5 h 30", "Vers 1 h 15", "Bus Noctilien (environ 0 h 30–5 h 30)"],
          ["Vendredi, samedi, veilles de fête", "Vers 5 h 30", "Vers 2 h 15", "Bus Noctilien"],
          ["Soirs d'événements exceptionnels", "Variable", "Prolongations ponctuelles possibles", "Annonces sur le site de la RATP"],
        ],
      },
      tips: [
        "Pour connaître l'heure exacte du dernier métro à votre station, utilisez la page horaires de la RATP ou l'application : les écarts peuvent atteindre plusieurs minutes d'un bout à l'autre d'une ligne.",
        "Après un dîner tardif ou un spectacle, les correspondances deviennent risquées : un trajet direct sur une seule ligne est plus sûr qu'un itinéraire avec changement.",
      ],
      links: [
        { label: "RATP — horaires du métro", href: "https://www.ratp.fr/horaires-metro" },
        { label: "RATP — bus de nuit Noctilien", href: "https://www.ratp.fr/noctiliens" },
      ],
    },
    {
      title: "Accessibilité, poussettes et bagages : les limites du métro",
      paragraphs: [
        "Le métro parisien, construit pour l'essentiel au début du XXe siècle, est très peu accessible. Selon Île-de-France Mobilités, seule la ligne 14 est accessible de bout en bout aux personnes en fauteuil roulant ; sur le reste du réseau, seule une petite partie des stations dispose d'ascenseurs depuis la rue jusqu'au quai. Les nouvelles stations des prolongements récents sont accessibles, mais un trajet suppose que la station de départ, celle d'arrivée et la correspondance le soient toutes. Une étude sur la mise en accessibilité du métro historique est en cours, sans calendrier ferme pour les voyageurs.",
        "Plusieurs gares de RER et la quasi-totalité des bus parisiens sont, elles, accessibles, de même que les tramways. Pour une personne en fauteuil, un parent avec une poussette ou un voyageur avec une grosse valise, le bus est donc souvent une meilleure solution que le métro, au prix d'un trajet plus long. La RATP publie en temps réel l'état des ascenseurs et escalators : un ascenseur en panne peut rendre une station inutilisable.",
      ],
      list: [
        "Consultez la carte d'accessibilité et l'état des équipements sur le site de la RATP avant de partir.",
        "Préférez les bus (plancher bas, rampe) et les tramways pour les déplacements en fauteuil roulant.",
        "Avec une poussette, évitez les heures de pointe et les grandes correspondances (Châtelet, Montparnasse, République).",
        "Les grosses valises sont difficiles à porter dans les escaliers et gênantes dans les rames bondées : pour les trajets gare–hôtel ou aéroport–hôtel, un taxi ou un transfert réservé est souvent plus raisonnable.",
      ],
      tips: [
        "Nous détaillons les solutions accessibles (bus, RER, tram, taxis adaptés) dans notre guide « Paris en fauteuil roulant : les transports accessibles ».",
      ],
      links: [
        { label: "Île-de-France Mobilités — accessibilité du métro historique", href: "https://www.iledefrance-mobilites.fr/accessibilite-du-metro-historique" },
        { label: "RATP — accessibilité des réseaux", href: "https://www.ratp.fr/accessibilite/accessibilite-des-reseaux" },
        { label: "Paris en fauteuil roulant : transports accessibles", href: "/mag/paris-fauteuil-roulant-transports-accessibles" },
      ],
    },
    {
      title: "Pickpockets et sécurité : les bons réflexes",
      paragraphs: [
        "Les vols à la tire sont la principale mauvaise surprise des visiteurs dans le métro. Ils se concentrent sur les lignes et les stations les plus touristiques : ligne 1, ligne 2 vers Montmartre, ligne 6 vers la tour Eiffel, ligne 4 vers Notre-Dame, RER B vers l'aéroport, et les grandes correspondances. La RATP diffuse régulièrement des annonces sonores pour alerter les voyageurs lorsque des pickpockets sont signalés.",
      ],
      list: [
        "Portez votre sac devant vous, fermé, et ne laissez jamais téléphone ou portefeuille dans une poche arrière ou une poche extérieure de sac à dos.",
        "Soyez particulièrement vigilant à la fermeture des portes : c'est le moment préféré des voleurs, qui sortent juste avant que la rame ne reparte.",
        "Méfiez-vous des bousculades artificielles, des personnes qui vous demandent de signer une pétition ou qui proposent de vous « aider » aux automates.",
        "N'achetez jamais de tickets auprès de vendeurs à la sauvette : seuls les guichets, automates et applications officielles vendent des titres valables.",
        "En cas de vol, signalez-le à un agent et déposez plainte ; la RATP explique la marche à suivre sur son site. En cas d'urgence, utilisez les bornes d'appel sur les quais ou composez le 17.",
      ],
      links: [
        { label: "RATP — pickpockets : comment réagir", href: "https://www.ratp.fr/pickpockets-comment-reagir" },
        { label: "RATP — conseils pour voyager sereinement", href: "https://www.ratp.fr/visiter-paris/francais/nos-conseils-pour-voyager-sereinement" },
      ],
    },
    {
      title: "Les bus « panoramiques » : visiter Paris au prix d'un ticket",
      paragraphs: [
        "Le métro est rapide, mais on n'y voit rien de la ville. Certaines lignes de bus régulières de la RATP passent devant les plus beaux monuments et constituent une alternative économique aux bus touristiques à impériale, pour le prix d'un ticket bus-tram à 2,05 €. Elles circulent dans la circulation : comptez plus de temps qu'en métro, et évitez les heures de pointe.",
      ],
      list: [
        "Ligne 69 (Champ de Mars – Gambetta) : du Champ-de-Mars, près de la tour Eiffel, elle passe par le quartier des Invalides, longe le Louvre, traverse le Marais et Bastille avant de monter vers le Père-Lachaise. Une traversée d'ouest en est très appréciée des visiteurs.",
        "Ligne 72 (Gare de Lyon – Parc de Saint-Cloud) : elle longe la Seine rive droite, par l'Hôtel de Ville, le Louvre, la Concorde et le pont d'Iéna face à la tour Eiffel. Idéale pour voir les quais.",
        "D'autres lignes desservent les monuments (par exemple vers l'Opéra, le Trocadéro ou Montmartre) : l'application RATP affiche les arrêts et le temps de trajet en temps réel.",
      ],
      tips: [
        "Montez par l'avant et validez à chaque bus : le ticket bus-tram n'est pas valable dans le métro, et un ticket métro-train-RER n'est pas valable dans le bus. Les forfaits Navigo et Paris Visite couvrent les deux.",
        "Les itinéraires de bus sont parfois déviés lors de manifestations, d'événements ou de travaux : vérifiez l'info trafic de la ligne avant de monter.",
      ],
      links: [
        { label: "RATP — titres et tarifs bus-tram", href: "https://www.ratp.fr/titres-et-tarifs/ticket-bus-tram" },
      ],
    },
    {
      title: "Deux journées types en métro et à pied",
      paragraphs: [
        "Beaucoup de grands sites sont proches les uns des autres : on gagne du temps en les enchaînant à pied plutôt qu'en multipliant les trajets. Voici deux journées types, à adapter selon vos réservations et les horaires d'ouverture (beaucoup de musées ferment le lundi ou le mardi : vérifiez avant de partir).",
      ],
      ordered: true,
      list: [
        "Jour 1, matin : métro jusqu'à Cité (ligne 4). Notre-Dame, puis la Sainte-Chapelle et la Conciergerie, à quelques minutes à pied sur l'île de la Cité.",
        "Jour 1, midi : traversée du pont vers le Quartier latin, déjeuner, puis montée à pied vers le Panthéon et le jardin du Luxembourg (environ 15 à 20 minutes de marche).",
        "Jour 1, après-midi : redescente à pied vers Saint-Michel, puis RER C de Saint-Michel Notre-Dame à Musée d'Orsay (un seul arrêt) ou une vingtaine de minutes de marche le long des quais. Visite du musée.",
        "Jour 1, fin de journée : passerelle Léopold-Sédar-Senghor, jardin des Tuileries, puis ligne 1 depuis Tuileries ou Concorde jusqu'à Charles de Gaulle–Étoile pour monter sur l'Arc de Triomphe au coucher du soleil.",
        "Jour 2, matin : ligne 6 ou 9 jusqu'à Trocadéro pour la vue, descente à pied vers la tour Eiffel par le pont d'Iéna (une dizaine de minutes), visite.",
        "Jour 2, midi : ligne 6 depuis Bir-Hakeim (vue sur la Seine en passant le pont), correspondance à Charles de Gaulle–Étoile avec la ligne 1 jusqu'à Palais Royal–Musée du Louvre. Déjeuner et visite du Louvre (réservation de créneau fortement conseillée).",
        "Jour 2, après-midi : ligne 1 jusqu'à Saint-Paul ou Hôtel de Ville, balade dans le Marais et la place des Vosges.",
        "Jour 2, soirée : ligne 1 jusqu'à Concorde, puis ligne 12 jusqu'à Abbesses pour Montmartre et le Sacré-Cœur au soleil couchant ; redescente par le funiculaire vers Anvers (ligne 2). Repérez l'heure du dernier métro.",
      ],
      tips: [
        "Pour un week-end chargé, consultez aussi notre sélection « Que faire à Paris ce week-end » : expositions, marchés et événements du moment.",
      ],
      links: [
        { label: "Que faire à Paris ce week-end", href: "/mag/que-faire-a-paris-ce-week-end" },
        OT_PARIS,
      ],
    },
    {
      title: "Quand le taxi devient plus pratique que le métro",
      paragraphs: [
        "Pour la grande majorité des visites, le métro et le RER sont la bonne solution : rapides, fréquents, bon marché. Il existe pourtant des situations où ils deviennent pénibles, voire impossibles : une personne en fauteuil roulant dans un quartier sans station accessible, une famille de six avec poussettes et valises le jour de l'arrivée, un retour de dîner après le dernier métro, ou un groupe qui veut rejoindre Versailles ou Disneyland sans se séparer ni affronter un RER bondé.",
        "Dans ces cas, un taxi ou un transfert réservé peut se justifier. Les courses de taxi parisien sont au compteur, selon les tarifs réglementés par arrêté pour 2026 : prise en charge de 3 €, puis 1,30 € par kilomètre en tarif A, 1,66 € en tarif B et 1,76 € en tarif C selon l'heure et la zone, avec une course minimum de 8 €. Pour une estimation avant de réserver, utilisez notre simulateur de prix.",
        "Seven Taxi exploite un taxi van 100 % électrique de 7 places maximum, avec grand coffre, climatisation multizone, vitres teintées et portes coulissantes. Le véhicule est aménagé pour le transport de personnes à mobilité réduite : rampe arrière antidérapante et plancher surbaissé, ancrage 4 points homologué et ceinture dédiée, pour un fauteuil roulant et jusqu'à 5 accompagnants, ou jusqu'à 7 passagers assis. Pour les trajets entre Paris intra-muros et les aéroports, des forfaits s'appliquent : {{cdgRiveDroite}} ou {{cdgRiveGauche}} pour Roissy-CDG, {{orlyRiveDroite}} ou {{orlyRiveGauche}} pour Orly selon la rive, avec un supplément de {{extraPassenger}} par passager à partir du 5e.",
      ],
      table: {
        caption: "Métro, bus ou taxi : quelle solution selon la situation ?",
        head: ["Situation", "Solution la plus adaptée", "Pourquoi"],
        rows: [
          ["1 à 3 personnes, peu de bagages, en journée", "Métro et RER", "Rapide, économique, très bon maillage"],
          ["Envie de voir la ville en se déplaçant", "Bus 69, 72 et autres lignes", "Monuments visibles, même ticket bas prix"],
          ["Fauteuil roulant, station non accessible", "Bus, tram, ligne 14 ou taxi adapté", "Le métro historique est très peu accessible"],
          ["Famille de 5 à 7 personnes avec valises", "Taxi van ou transfert réservé", "Un seul véhicule, pas d'escaliers ni de correspondances"],
          ["Retour après 1 h 15 (2 h 15 le week-end)", "Noctilien ou taxi", "Le métro est fermé"],
        ],
      },
      links: [
        { label: "Simulateur de prix taxi", href: "/simulateur-prix-taxi" },
        { label: "Nos tarifs", href: "/tarifs" },
        { label: "Réserver un taxi van", href: "/reservation" },
        { label: "Taxi PMR à Paris : fauteuil roulant", href: "/mag/taxi-pmr-paris-fauteuil-roulant" },
        PREFECTURE,
      ],
    },
  ],
  faq: [
    [
      "Quelle est la station de métro la plus proche de la tour Eiffel ?",
      "La gare la plus proche est Champ de Mars–Tour Eiffel, sur le RER C, à environ cinq minutes à pied de l'entrée. En métro, la station la plus proche est Bir-Hakeim (ligne 6), à moins de dix minutes. Trocadéro (lignes 6 et 9) est un peu plus loin mais offre la plus belle vue sur la tour.",
    ],
    [
      "Quelle ligne de métro prendre pour le Louvre ?",
      "Descendez à Palais Royal–Musée du Louvre, sur les lignes 1 et 7 : c'est l'accès le plus direct à la pyramide et au Carrousel du Louvre. Pyramides (lignes 7 et 14) et Louvre–Rivoli (ligne 1) sont également proches.",
    ],
    [
      "Comment aller au Sacré-Cœur en métro ?",
      "Prenez la ligne 2 jusqu'à Anvers, montez la rue de Steinkerque puis empruntez le funiculaire ou les escaliers. Autre option : la ligne 12 jusqu'à Abbesses, puis une dizaine de minutes de marche en montée par les ruelles de Montmartre.",
    ],
    [
      "Combien coûte un ticket de métro à Paris en 2026 ?",
      "Le ticket métro-train-RER coûte 2,55 € (1,30 € en tarif réduit) depuis le 1er janvier 2026. Il est valable pour un trajet avec correspondances entre métro, RER et train, partout en Île-de-France sauf vers les aéroports, pour lesquels un billet à 14 € est nécessaire. Les tarifs évoluent généralement chaque 1er janvier.",
    ],
    [
      "Peut-on encore acheter des tickets en carton ?",
      "Non. Leur vente est terminée et ils ne sont plus acceptés dans les bus et tramways ; dans le métro et le RER, la RATP a fixé leur dernier jour de validité au 14 décembre 2026. Il faut désormais charger ses titres sur un passe Navigo Easy (2 €), un passe Navigo Découverte ou un smartphone compatible.",
    ],
    [
      "Le Paris Visite est-il rentable ?",
      "Pas toujours. Le Paris Visite 1 jour coûte 30,60 € alors qu'un Navigo Jour coûte 12,30 €. Le Paris Visite inclut toutefois les trajets vers les aéroports et des réductions chez des partenaires. Sur un séjour du lundi au dimanche, le Navigo Semaine à 32,40 € (plus 5 € pour le passe Découverte) est généralement bien plus avantageux.",
    ],
    [
      "Le ticket de métro est-il valable pour Versailles et Disneyland ?",
      "Oui. Depuis la réforme tarifaire de 2025, le ticket métro-train-RER à 2,55 € permet d'aller à Versailles (RER C jusqu'à Versailles Château Rive Gauche) et à Disneyland Paris (RER A jusqu'à Marne-la-Vallée–Chessy). Les forfaits Navigo Jour, Semaine et Paris Visite couvrent aussi ces trajets.",
    ],
    [
      "Jusqu'à quelle heure circule le métro ?",
      "Jusqu'à 1 h 15 environ du dimanche au jeudi, et jusqu'à 2 h 15 environ les vendredis, samedis et veilles de jours fériés. Ces horaires correspondent à l'arrivée au terminus : le dernier passage à votre station peut être plus tôt. Ensuite, les bus de nuit Noctilien circulent de 0 h 30 à 5 h 30 environ.",
    ],
    [
      "Le métro de Paris est-il accessible en fauteuil roulant ?",
      "Très peu. Seule la ligne 14 est entièrement accessible. Sur les autres lignes, seules quelques stations sont équipées d'ascenseurs. Les bus parisiens, les tramways et une partie des gares RER sont en revanche accessibles. Pensez aussi aux taxis adaptés pour les trajets où aucune solution accessible n'existe.",
    ],
    [
      "Le Centre Pompidou est-il ouvert ?",
      "Non. Le Centre Pompidou a fermé le 22 septembre 2025 pour une rénovation de plusieurs années ; sa réouverture est annoncée pour 2030. Une partie de sa programmation est présentée dans d'autres lieux pendant les travaux : consultez le site officiel du Centre Pompidou.",
    ],
  ],
  sources: [
    RATP,
    IDFM,
    { label: "Île-de-France Mobilités — tarifs 2026", href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026" },
    { label: "RATP — ticket métro-train-RER", href: "https://www.ratp.fr/titres-et-tarifs/ticket-metro-train-rer" },
    { label: "RATP — forfait Paris Visite", href: "https://www.ratp.fr/titres-et-tarifs/forfait-paris-visite" },
    { label: "RATP — fin des tickets en carton", href: "https://www.ratp.fr/tickets-carton-vente-terminee" },
    { label: "RATP — À quelle heure circulent les transports ?", href: "https://www.ratp.fr/aide-contact/questions/preparer-mon-trajet/organiser-trajet/heure-circulent-transports" },
    { label: "RATP — Comment aller à la tour Eiffel ?", href: "https://www.ratp.fr/visiter-paris/lieux/tour-eiffel" },
    { label: "Île-de-France Mobilités — accessibilité du métro historique", href: "https://www.iledefrance-mobilites.fr/accessibilite-du-metro-historique" },
    { label: "Centre Pompidou — site officiel", href: "https://www.centrepompidou.fr" },
    { label: "Tour Eiffel — site officiel", href: "https://www.toureiffel.paris" },
    OT_PARIS,
  ],
};
