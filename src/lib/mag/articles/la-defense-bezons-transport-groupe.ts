import type { MagArticle } from "../types";
import { VISIT_REGION, IDFM, RATP, PARIS_AEROPORT, PREFECTURE } from "../links";

const PARIS_LA_DEFENSE = { label: "Paris La Défense (site officiel du quartier)", href: "https://parisladefense.com", note: "plan du quartier, accès, événements" };
const SNCF_CONNECT = { label: "SNCF Connect", href: "https://www.sncf-connect.com", note: "billets et horaires des trains" };
const VILLE_BEZONS = { label: "Ville de Bezons (site officiel)", href: "https://www.ville-bezons.fr", note: "informations municipales" };

export const article: MagArticle = {
  slug: "la-defense-bezons-transport-groupe",
  category: "Pratique",
  title: "Taxi groupe La Défense et Bezons : séminaires, hôtels, aéroports",
  description:
    "Taxi van 7 places à La Défense et Bezons : transports, transferts aéroport et gare, séminaires, hôtels, facturation entreprise, PMR et conseils pour réserver.",
  intro:
    "La Défense, premier quartier d'affaires d'Europe, et Bezons, sa voisine du Val-d'Oise reliée par le tramway T2, accueillent chaque jour des séminaires, des délégations, des équipes en déplacement et des clients d'hôtels. Dès que l'on voyage à plusieurs, avec des valises, des horaires de vol serrés ou du matériel, la question du transport devient vite un casse-tête. Ce guide fait le point sur les lignes de transports en commun, les trajets vers les aéroports et les gares, l'organisation d'un transport de groupe et les informations utiles pour réserver un taxi van 7 places à La Défense ou à Bezons.",
  image: "/images/mag/la-defense.jpg",
  imageAlt: "Quartier d'affaires de La Défense avec la Grande Arche et les tours",
  readingMinutes: 16,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi La Défense 7 places",
    "taxi van La Défense",
    "taxi van Bezons",
    "taxi Bezons aéroport",
    "taxi groupe La Défense",
    "transport séminaire La Défense",
    "taxi groupe hôtel La Défense",
    "navette entreprise La Défense",
    "transfert aéroport La Défense Roissy",
    "taxi La Défense Orly",
    "taxi 7 places Bezons",
    "taxi grand coffre La Défense",
    "transport délégation La Défense",
    "taxi Bezons La Défense",
    "taxi PMR La Défense",
    "taxi entreprise facture La Défense",
    "taxi van Val-d'Oise",
    "taxi gare Saint-Lazare La Défense",
  ],
  essentials: [
    "Le tramway T2 relie Bezons (Pont de Bezons) à La Défense, puis continue vers Issy et la Porte de Versailles.",
    "La Défense est desservie par le RER A, le RER E, la ligne 1 du métro, le T2 et les Transilien L et U.",
    "Pour une délégation avec bagages, un taxi van 7 places évite de commander plusieurs voitures et garde le groupe ensemble.",
    "Les forfaits aéroport concernent Paris intra-muros : depuis La Défense ou Bezons, le prix est donné sur estimation à la réservation.",
    "Facture détaillée par course ou facture mensuelle regroupée pour les hôtels et entreprises partenaires.",
    "Transport PMR : 1 passager en fauteuil roulant et jusqu'à 5 accompagnants, précisez-le dès la réservation.",
    "Paiement en ligne ou à bord ; réservation au 07 64 32 64 32 ou sur seventaxi.fr.",
  ],
  sections: [
    {
      title: "La Défense et Bezons : deux pôles voisins de l'ouest parisien",
      paragraphs: [
        "Le quartier d'affaires de La Défense s'étend principalement sur les communes de Puteaux, Courbevoie et Nanterre, dans les Hauts-de-Seine. Autour de la Grande Arche et du parvis se concentrent des sièges sociaux, des tours de bureaux, des centres de congrès comme le CNIT, des hôtels, un grand centre commercial et, côté Nanterre, la salle Paris La Défense Arena qui accueille concerts et grands événements. Le quartier vit au rythme des réunions, des salons et des déplacements professionnels, du lundi matin au vendredi soir.",
        "Bezons, de l'autre côté de la Seine, est une commune du Val-d'Oise située à quelques kilomètres seulement de La Défense. Elle est reliée au quartier d'affaires par le tramway T2, dont le terminus nord se trouve au Pont de Bezons, et par la route. Bezons accueille elle aussi des entreprises, des hôtels et des résidences, souvent choisis par des équipes qui travaillent à La Défense ou qui ont besoin d'un accès rapide aux grands axes routiers de l'ouest francilien.",
        "Pour un organisateur de séminaire, une réception d'hôtel ou un service voyages, ces deux pôles fonctionnent donc ensemble : on dort à Bezons ou à La Défense, on travaille sur le parvis, on part de Roissy-Charles-de-Gaulle ou d'Orly, on arrive en gare Saint-Lazare ou à la gare du Nord. C'est précisément sur ces trajets que le taxi van 7 places de Seven Taxi, basé entre Bezons et Ermont, intervient au quotidien.",
      ],
      links: [PARIS_LA_DEFENSE, VILLE_BEZONS],
    },
    {
      title: "Accès à La Défense en transports en commun",
      paragraphs: [
        "La Défense est l'un des pôles de transport les mieux desservis d'Île-de-France. Pour une personne seule avec un bagage cabine, les transports en commun sont souvent la solution la plus simple pour rejoindre le centre de Paris ou une gare. Le tableau ci-dessous résume les principales lignes et leur intérêt pratique.",
        "Les horaires, les fréquences, les travaux et les éventuelles perturbations évoluent régulièrement : consultez toujours les sites officiels d'Île-de-France Mobilités et de la RATP avant un déplacement important, en particulier le week-end et en soirée, période des travaux programmés.",
      ],
      table: {
        caption: "Principales lignes desservant La Défense",
        head: ["Ligne", "Utile pour"],
        rows: [
          ["RER A", "Centre de Paris (Charles-de-Gaulle–Étoile, Auber, Châtelet-Les Halles), Gare de Lyon, Nation, Marne-la-Vallée"],
          ["RER E", "Saint-Lazare (Haussmann–Saint-Lazare), Magenta (accès Gare du Nord / Gare de l'Est)"],
          ["Métro ligne 1", "Champs-Élysées, Louvre, Hôtel de Ville, Bastille, Gare de Lyon"],
          ["Tramway T2", "Bezons, Colombes, Courbevoie, Issy-les-Moulineaux, Porte de Versailles"],
          ["Transilien L et U", "Gare Saint-Lazare, Saint-Quentin-en-Yvelines et l'ouest francilien"],
        ],
      },
      tips: [
        "La gare de La Défense est vaste et comporte plusieurs niveaux : pour un rendez-vous de groupe, fixez un point de rencontre précis (sortie, hall de tour, entrée d'hôtel) plutôt que « à la gare ».",
      ],
      links: [IDFM, RATP],
    },
    {
      title: "Entre Bezons et La Défense : tramway T2 ou taxi ?",
      paragraphs: [
        "Le tramway T2 est le lien naturel entre Bezons et La Défense. Depuis la station Pont de Bezons, il traverse la Seine et rejoint le quartier d'affaires en desservant notamment Colombes et Courbevoie. Pour un trajet quotidien entre un hôtel de Bezons et un bureau de La Défense, sans bagage, c'est une option pratique et régulière.",
        "La situation change dès que l'on se déplace en groupe ou chargé. Une délégation de six personnes avec des valises, un stand démontable ou des cartons de documentation n'est pas toujours à l'aise dans un tramway aux heures de pointe, d'autant que la station de La Défense impose ensuite de traverser le parvis ou la gare avec ses bagages. Un taxi van permet alors de partir directement de l'entrée de l'hôtel à Bezons et de déposer le groupe au plus près du bâtiment de destination, dans la limite des accès autorisés aux véhicules autour de la dalle.",
        "Le taxi est aussi utile aux heures où les transports sont moins fréquents : départs très matinaux pour un premier vol, retours tardifs après un dîner d'équipe ou un événement à Paris La Défense Arena, ou trajets transversaux vers des communes moins bien reliées au réseau. Dans ces cas, réserver à l'avance permet d'avoir un véhicule confirmé à l'heure voulue.",
      ],
      tips: [
        "Le parvis de La Défense est en grande partie piéton : la dépose se fait aux accès routiers et dans les zones prévues. Indiquez-nous le nom de la tour ou l'adresse exacte du bâtiment pour que nous choisissions le point de dépose le plus proche.",
      ],
    },
    {
      title: "Pourquoi un taxi van 7 places pour un groupe",
      paragraphs: [
        "Une berline classique transporte quatre passagers et un nombre limité de valises. Dès que le groupe compte cinq personnes ou plus, ou que chacun voyage avec une grande valise, il faut habituellement commander deux voitures. Les arrivées se décalent, l'un des véhicules se retrouve en retard, et le groupe se reforme difficilement à l'arrivée, surtout devant un terminal d'aéroport.",
        "Le taxi van de Seven Taxi transporte jusqu'à 7 passagers, avec leurs bagages. Pour une équipe commerciale, des collaborateurs venus de l'étranger, des intervenants d'un séminaire ou une famille de clients d'hôtel, c'est un seul véhicule, un seul chauffeur, un seul point de rendez-vous et une seule facture.",
        "Le grand coffre est aussi un atout pour le matériel professionnel : kakémonos, valises d'échantillons, écrans portables ou cartons de documentation pour un salon. Précisez simplement le volume à l'avance pour que nous vérifiions que tout tient avec les passagers.",
      ],
      image: { src: "/images/mag/equipe-affaires.jpg", alt: "Hall d'une tour de bureaux avec des valises à roulettes", caption: "Séminaires et délégations : un seul véhicule pour toute l'équipe (image d'illustration)." },
      list: [
        "Le groupe reste ensemble du départ à l'arrivée.",
        "Les bagages et le matériel voyagent avec les passagers.",
        "Une seule réservation et une seule facture à gérer.",
        "Un seul point de rendez-vous à communiquer aux participants.",
        "Un trajet porte à porte, sans correspondance avec des valises.",
      ],
    },
    {
      title: "Taxi van, plusieurs taxis ou transports en commun : comparatif",
      paragraphs: [
        "Il n'existe pas de solution idéale pour tous les cas. Le tableau ci-dessous compare les trois options les plus courantes pour un groupe d'environ six personnes avec bagages au départ de La Défense ou de Bezons. Il ne s'agit pas de prix, mais de critères pratiques à prendre en compte selon votre situation.",
      ],
      table: {
        caption: "Groupe d'environ 6 personnes avec bagages",
        head: ["Critère", "Taxi van 7 places", "Deux taxis classiques", "Transports en commun"],
        rows: [
          ["Nombre de véhicules", "Un seul", "Deux, à coordonner", "Aucun, mais plusieurs correspondances possibles"],
          ["Bagages", "Coffre adapté au groupe", "Répartis entre deux coffres", "Portés par chacun, escaliers et couloirs"],
          ["Groupe ensemble", "Oui", "Arrivées parfois décalées", "Risque de se perdre en route"],
          ["Porte à porte", "Oui", "Oui", "Non"],
          ["Facturation", "Une facture", "Deux factures", "Titres de transport individuels"],
          ["Horaires matinaux ou tardifs", "Sur réservation", "Selon disponibilité", "Selon les horaires du réseau"],
        ],
      },
    },
    {
      title: "Transfert aéroport depuis La Défense et Bezons",
      paragraphs: [
        "Les aéroports de Roissy-Charles-de-Gaulle et d'Orly sont les deux destinations les plus demandées par les équipes et les clients d'hôtels de La Défense et de Bezons. Roissy-CDG se situe au nord-est de Paris et compte les terminaux 1, 2 (de 2A à 2G) et 3 ; Orly, au sud, regroupe ses terminaux sous les noms Orly 1, 2, 3 et 4. Indiquez toujours le terminal lorsque vous le connaissez : à Roissy, les terminaux sont éloignés les uns des autres.",
        "Depuis l'ouest parisien, le trajet vers l'aéroport emprunte les grands axes routiers de la région, dont la circulation varie fortement selon l'heure et le jour. Pour un vol du matin en semaine, prévoyez une marge confortable, en tenant compte du temps d'enregistrement des bagages et des contrôles de sûreté recommandés par votre compagnie et par Paris Aéroport. Nous vous conseillons l'heure de prise en charge lors de la réservation, en fonction de votre vol.",
        "L'aéroport de Beauvais-Tillé, utilisé par plusieurs compagnies à bas coût, est plus éloigné : nous pouvons assurer ce transfert sur demande, avec un prix communiqué sur devis.",
      ],
      table: {
        caption: "Repères pour un transfert aéroport depuis La Défense ou Bezons",
        head: ["Aéroport", "Terminaux", "À nous préciser"],
        rows: [
          ["Roissy-Charles-de-Gaulle", "T1, T2 (2A à 2G), T3", "Numéro de vol, terminal, heure de décollage ou d'atterrissage"],
          ["Orly", "Orly 1, 2, 3 et 4", "Numéro de vol, terminal, heure du vol"],
          ["Beauvais-Tillé (sur demande)", "Terminaux 1 et 2", "Numéro de vol, compagnie, heure du vol"],
        ],
      },
      tips: [
        "Pour une arrivée, transmettez le numéro de vol : en cas de retard, l'heure de prise en charge peut être adaptée à l'atterrissage réel.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Accueil à l'aéroport ou à la gare pour vos invités",
      paragraphs: [
        "Lorsqu'un hôtel ou une entreprise attend des visiteurs qui ne connaissent pas Paris, l'arrivée est souvent le moment le plus délicat : terminal inconnu, fatigue du voyage, valises, langue. Un accueil avec pancarte au nom du groupe, de l'entreprise ou de l'événement permet aux voyageurs de repérer immédiatement leur chauffeur à la sortie.",
        "Pour que cet accueil se passe bien, communiquez-nous le nom inscrit sur la pancarte, le nombre exact de voyageurs, le numéro de vol ou de train et un numéro de téléphone joignable à l'arrivée, idéalement celui d'un des voyageurs. Le chauffeur conduit ensuite le groupe directement à l'hôtel, au lieu du séminaire ou au bureau, à La Défense, à Bezons ou ailleurs en Île-de-France.",
      ],
    },
    {
      title: "Gares parisiennes : Saint-Lazare, gare du Nord, gare de Lyon",
      paragraphs: [
        "Les délégations qui arrivent en train débarquent le plus souvent à la gare du Nord (trains vers le nord de la France, la Belgique, les Pays-Bas et le Royaume-Uni), à la gare de Lyon (sud-est de la France, Suisse, Italie), à la gare Montparnasse (ouest et sud-ouest) ou à la gare de l'Est (est de la France, Allemagne). La gare Saint-Lazare dessert surtout la Normandie et l'ouest francilien.",
        "Depuis La Défense, le RER A et le RER E rejoignent plusieurs de ces gares rapidement. Mais avec un groupe et des bagages, les correspondances et les escalators bondés aux heures de pointe deviennent vite pénibles. Un taxi van vient chercher le groupe à la gare et le dépose à l'hôtel ou au lieu du rendez-vous, sans changement.",
      ],
      list: [
        "Gare du Nord : Eurostar, TGV vers Lille, trains vers Bruxelles et Amsterdam.",
        "Gare de Lyon : TGV vers Lyon, Marseille, la Suisse et l'Italie.",
        "Gare Montparnasse : TGV vers Bordeaux, Rennes, Nantes.",
        "Gare de l'Est : TGV vers Strasbourg, Reims et l'Allemagne.",
        "Gare Saint-Lazare : trains vers la Normandie et l'ouest francilien.",
      ],
      tips: [
        "Pour une prise en charge en gare, donnez-nous le numéro du train et l'heure d'arrivée prévue : les retards ferroviaires sont fréquents et nous pouvons ainsi suivre l'arrivée réelle.",
      ],
      links: [SNCF_CONNECT],
    },
    {
      title: "Séminaires, salons et événements à La Défense",
      paragraphs: [
        "La Défense accueille toute l'année des séminaires d'entreprise, des conventions, des salons professionnels et des événements dans ses centres de congrès, ses hôtels et ses tours. Paris La Défense Arena, à Nanterre, reçoit en plus de grands concerts et des rencontres sportives qui attirent un public nombreux les soirs d'événement.",
        "Pour un séminaire, le transport se joue rarement sur un seul trajet : arrivée des participants depuis l'aéroport ou la gare, navette entre l'hôtel et le lieu de réunion, dîner d'équipe dans Paris, retour à l'aéroport en fin de séjour. Planifier ces déplacements en amont, avec des horaires et des adresses précis, évite les improvisations de dernière minute.",
        "Les soirs de grand événement, la circulation et les accès autour de La Défense peuvent être plus difficiles. Prévoyez un point de prise en charge facile d'accès et un peu de marge sur les horaires de retour.",
      ],
      list: [
        "Transfert des intervenants et des invités depuis les aéroports et les gares.",
        "Trajets entre l'hôtel, à Bezons ou à La Défense, et le lieu du séminaire.",
        "Dîner ou activité d'équipe dans Paris, aller et retour.",
        "Transport de matériel de stand avec les passagers, dans la limite du coffre.",
        "Retour groupé vers Roissy-CDG ou Orly en fin d'événement.",
      ],
      links: [PARIS_LA_DEFENSE, VISIT_REGION],
    },
    {
      title: "Pour les hôtels de La Défense et de Bezons",
      paragraphs: [
        "Les réceptions d'hôtels reçoivent chaque jour des demandes de taxi pour l'aéroport, souvent de la part de familles ou de petits groupes avec beaucoup de bagages. Disposer d'un contact pour un taxi van 7 places permet de répondre à ces demandes sans devoir commander deux véhicules.",
        "La réception peut réserver au nom du client, recevoir la confirmation et transmettre les informations utiles. Le paiement se fait en ligne ou à bord, et une facture détaillée peut être envoyée pour chaque course.",
      ],
      list: [
        "Réservation par la réception, au nom du client.",
        "Transferts vers et depuis Roissy-CDG, Orly et, sur demande, Beauvais.",
        "Accueil des clients à l'aéroport ou à la gare avec pancarte.",
        "Excursions sur demande : Versailles, Disneyland Paris, centre de Paris.",
        "Facture détaillée par course, ou facture mensuelle regroupée pour les partenaires.",
      ],
      tips: ["Contactez-nous via l'espace hôtels & entreprises de la page Contact pour mettre en place un partenariat."],
    },
    {
      title: "Pour les entreprises : navette et facturation",
      paragraphs: [
        "Assistantes de direction, services généraux et services voyages organisent régulièrement les déplacements de collaborateurs, de clients ou de candidats venus pour un entretien. Un taxi réservé à l'avance pour un trajet précis, avec une facture nominative, simplifie le suivi des notes de frais et la gestion budgétaire.",
        "Pour les besoins récurrents, une facture mensuelle regroupée peut être mise en place : chaque course y est détaillée (date, trajet, passagers), ce qui facilite le rapprochement avec les demandes internes. Précisez lors de la réservation la référence à faire figurer sur la facture, par exemple le nom du projet, du centre de coûts ou de l'événement.",
      ],
      table: {
        caption: "Options de facturation",
        head: ["Formule", "Pour qui", "Fonctionnement"],
        rows: [
          ["Facture par course", "Réservations ponctuelles, notes de frais", "Facture détaillée envoyée par e-mail après la course"],
          ["Facture mensuelle regroupée", "Hôtels et entreprises partenaires", "Toutes les courses du mois réunies sur un même document"],
          ["Paiement à bord", "Clients individuels, réservations de dernière minute", "Règlement auprès du chauffeur à la fin de la course"],
          ["Paiement en ligne", "Réservations faites à l'avance", "Règlement lors de la réservation sur le site"],
        ],
      },
    },
    {
      title: "Comment réserver un taxi van à La Défense ou à Bezons",
      paragraphs: [
        "Une réservation complète dès le départ évite les échanges de dernière minute et permet de vérifier que le véhicule convient au groupe. Voici les informations à nous transmettre, par téléphone au 07 64 32 64 32 ou via le formulaire de réservation de seventaxi.fr.",
      ],
      ordered: true,
      list: [
        "La date et l'heure de prise en charge (ou l'heure du vol ou du train).",
        "L'adresse exacte de départ et d'arrivée : nom de la tour, de l'hôtel, numéro et rue.",
        "Le nombre de passagers, enfants compris.",
        "Le nombre et le type de bagages : valises cabine, grandes valises, matériel encombrant.",
        "Le numéro de vol ou de train et le terminal pour les aéroports.",
        "Les besoins particuliers : sièges enfants, fauteuil roulant, aide à l'embarquement.",
        "Le nom et le téléphone d'un contact joignable le jour du trajet.",
        "Les informations de facturation : société, référence, adresse e-mail.",
      ],
      tips: [
        "Pour les sièges enfants, indiquez l'âge et le poids approximatif des enfants afin que nous vous confirmions la solution adaptée.",
        "Pour un groupe de plus de 7 personnes, signalez-le : nous vous indiquerons comment organiser le trajet.",
      ],
    },
    {
      title: "Transport PMR : voyageurs en fauteuil roulant",
      paragraphs: [
        "Seven Taxi propose le transport de personnes à mobilité réduite, y compris en fauteuil roulant. C'est utile pour un collaborateur, un intervenant ou un client d'hôtel qui doit rejoindre un aéroport, une gare ou un rendez-vous à La Défense, souvent avec des accompagnants qui peuvent voyager dans le même véhicule. Le van, avec plancher surbaissé et rampe arrière, accueille 1 passager en fauteuil roulant, manuel ou électrique, maintenu par un ancrage homologué à 4 points, et jusqu'à 5 accompagnants.",
        "Pour que tout se passe bien, précisez lors de la réservation le type de fauteuil (manuel ou électrique), le nombre d'accompagnants et les détails d'accès à l'adresse de prise en charge. Nous vous confirmons alors l'organisation du trajet.",
      ],
      tips: [
        "À l'aéroport, l'assistance aux passagers handicapés ou à mobilité réduite se demande auprès de la compagnie aérienne, idéalement au moment de l'achat du billet ou au plus tard 48 heures avant le vol.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Tarifs : forfaits Paris, devis et suppléments",
      paragraphs: [
        "Les forfaits taxi officiels concernent les trajets entre Paris intra-muros et les aéroports de Roissy-CDG et d'Orly. La Défense et Bezons étant situées hors de Paris, les trajets au départ de ces communes ne relèvent pas de ces forfaits : le prix vous est communiqué sur estimation au moment de la réservation, selon le trajet, l'horaire et le nombre de passagers.",
        "Pour mémoire, et parce que de nombreux groupes enchaînent un séjour à Paris et des rendez-vous à La Défense, voici les forfaits pratiqués par Seven Taxi entre Paris et les aéroports. Hors forfaits, un minimum de course de {{minimumFare}} s'applique, et une majoration de réservation de {{bookingFee}} peut s'ajouter.",
      ],
      table: {
        caption: "Forfaits Seven Taxi entre Paris intra-muros et les aéroports",
        head: ["Trajet", "Prix", "Passager supplémentaire"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["La Défense / Bezons ↔ aéroports, gares, Paris", "Sur estimation à la réservation", "Selon le nombre de passagers"],
        ],
      },
      links: [PREFECTURE],
    },
    {
      title: "Conseils pratiques pour un déplacement de groupe réussi",
      list: [
        "Réservez dès que les horaires de vol ou de train sont connus, surtout pour les départs très matinaux.",
        "Fixez un point de rendez-vous unique et précis : hall d'hôtel, entrée de tour, sortie de terminal.",
        "Désignez un référent dans le groupe, joignable par téléphone le jour du trajet.",
        "Comptez les bagages à l'avance, y compris le matériel professionnel et les poussettes.",
        "Prévoyez une marge les jours de grand événement à La Défense et pendant les périodes de vacances scolaires.",
        "Gardez la confirmation de réservation à portée de main, avec le numéro de vol ou de train.",
      ],
      tips: [
        "En cas de changement d'horaire ou de nombre de passagers, prévenez-nous le plus tôt possible pour que nous puissions adapter la réservation.",
      ],
    },
  ],
  faq: [
    ["Comment aller de Bezons à La Défense ?", "Le tramway T2 relie directement la station Pont de Bezons à La Défense. En voiture ou en taxi, le trajet ne fait que quelques kilomètres, mais sa durée dépend de la circulation. Avec un groupe et des bagages, un taxi van permet un trajet porte à porte."],
    ["Quelles lignes desservent La Défense ?", "La Défense est desservie par le RER A, le RER E, la ligne 1 du métro, le tramway T2 et les lignes Transilien L et U. Pour les horaires et l'état du trafic, consultez les sites d'Île-de-France Mobilités et de la RATP."],
    ["Combien de personnes peut transporter un taxi van à La Défense ?", "Le taxi van de Seven Taxi transporte jusqu'à 7 passagers, avec leurs bagages. C'est une alternative à la réservation de deux voitures pour un même groupe."],
    ["Combien coûte un taxi de La Défense à Roissy-CDG ?", "La Défense étant hors de Paris intra-muros, le trajet ne relève pas des forfaits Paris-aéroport. Le prix vous est communiqué sur estimation au moment de la réservation, selon l'horaire et le nombre de passagers."],
    ["Peut-on réserver un taxi 7 places de Bezons vers Orly ?", "Oui, nous assurons les transferts de Bezons vers Orly comme vers Roissy-CDG. Indiquez le numéro de vol, le terminal, le nombre de passagers et de bagages, et nous vous proposons une heure de prise en charge adaptée."],
    ["Un hôtel peut-il réserver un taxi pour son client ?", "Oui, la réception peut réserver au nom du client et recevoir la confirmation. Le paiement se fait en ligne ou à bord, et une facture détaillée peut être envoyée."],
    ["Délivrez-vous des factures pour les notes de frais ?", "Oui, une facture détaillée est envoyée par e-mail pour chaque course. Pour les hôtels et entreprises partenaires, une facture mensuelle regroupée est possible."],
    ["Proposez-vous un accueil avec pancarte à l'aéroport ?", "Oui, nous pouvons accueillir vos invités à l'aéroport ou à la gare avec une pancarte au nom du groupe ou de l'entreprise. Transmettez-nous le nom à afficher et un numéro joignable à l'arrivée."],
    ["Peut-on transporter du matériel de salon dans le taxi van ?", "Oui, dans la limite de la capacité du coffre avec les passagers. Précisez le volume et le type de matériel à la réservation pour que nous vérifiions que tout tient."],
    ["Le taxi van peut-il transporter une personne en fauteuil roulant ?", "Oui, le van est aménagé pour le transport PMR : le passager monte dans son fauteuil par la rampe arrière, avec jusqu'à 5 accompagnants. Indiquez à la réservation le type de fauteuil et le nombre d'accompagnants."],
    ["Où se fait la dépose à La Défense ?", "Le parvis étant en grande partie piéton, la dépose se fait aux accès routiers et dans les zones prévues. Donnez-nous le nom de la tour ou l'adresse exacte du bâtiment pour que nous choisissions le point le plus proche."],
    ["Que se passe-t-il si mon vol arrive en retard ?", "Si vous nous avez transmis votre numéro de vol, l'heure de prise en charge peut être adaptée à l'atterrissage réel. En cas de changement important, prévenez-nous dès que possible."],
    ["Faut-il réserver longtemps à l'avance pour un groupe ?", "Il est conseillé de réserver dès que les horaires sont connus, surtout pour un départ tôt le matin ou un jour d'événement. Cela permet de confirmer un véhicule adapté au nombre de passagers et de bagages."],
  ],
  sources: [PARIS_LA_DEFENSE, IDFM, RATP, PARIS_AEROPORT, SNCF_CONNECT, VISIT_REGION, PREFECTURE],
};
