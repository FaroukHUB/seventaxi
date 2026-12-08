import type { MagArticle } from "../types";
import { PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "orly-paris-taxi-van",
  category: "Aéroports",
  title: "Orly → Paris en groupe : taxi van 7 places, métro 14 ou tram ?",
  description:
    "Orly vers Paris en famille ou en groupe : métro 14, Orlyval, tram T7 ou taxi van 7 places au forfait rive droite/rive gauche. Comparatifs et conseils.",
  intro:
    "L'aéroport de Paris-Orly est le plus proche de la capitale : il se trouve à une quinzaine de kilomètres au sud de Paris, entre le Val-de-Marne et l'Essonne. Depuis l'arrivée de la ligne 14 du métro en 2024, les façons de rejoindre le centre ont changé, et l'ancien Orlybus vers Denfert-Rochereau a cessé de circuler. Mais quand on voyage à cinq, six ou sept personnes, avec des valises, une poussette ou un fauteuil roulant, la question n'est pas seulement « quel est le trajet le plus rapide ? » : c'est « comment arriver tous ensemble, sans se séparer et sans porter les bagages dans les escaliers ? ». Ce guide compare honnêtement les transports en commun, les taxis classiques et le taxi van 7 places, et explique comment préparer un transfert Orly ↔ Paris, La Défense ou Val-d'Oise en groupe.",
  image: "/images/mag/orly-decollage.jpg",
  imageAlt: "Avion au décollage au crépuscule au-dessus d'un aéroport",
  readingMinutes: 14,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi Orly Paris groupe",
    "taxi van Orly",
    "taxi 7 places Orly",
    "taxi 7 places aéroport Orly",
    "transfert Orly famille",
    "forfait taxi Orly Paris rive gauche",
    "forfait taxi Orly Paris rive droite",
    "ligne 14 Orly avec bagages",
    "Orlyval ou taxi en groupe",
    "taxi grand coffre Orly",
    "taxi familial aéroport Orly",
    "taxi Orly La Défense",
    "taxi Orly Bezons Val-d'Oise",
    "taxi Orly Roissy CDG",
    "taxi Orly Disneyland en groupe",
    "taxi PMR aéroport Orly",
    "réserver taxi van Orly à l'avance",
    "navette Orly Paris groupe",
  ],
  essentials: [
    "Taxi entre Orly et Paris intra-muros : forfait de {{orlyRiveGauche}} (rive gauche) ou {{orlyRiveDroite}} (rive droite), bagages compris, quel que soit le trafic.",
    "Supplément de {{extraPassenger}} par passager à partir du 5e : un seul taxi van 7 places remplace deux voitures et le groupe reste ensemble.",
    "La ligne 14 du métro relie l'aéroport au centre de Paris sans changement ; l'Orlyval et le tram T7 restent d'autres options. L'Orlybus ne circule plus.",
    "Hors Paris intra-muros (La Défense, Bezons, Ermont, Roissy, Disneyland, Versailles…), le prix est donné sur estimation à la réservation.",
    "Indiquez votre numéro de vol, votre terminal (Orly 1, 2, 3 ou 4), le nombre de passagers et de bagages : la prise en charge suit l'atterrissage réel.",
    "Siège enfant, poussette, fauteuil roulant : signalez-le dès la réservation pour que le véhicule soit préparé en conséquence.",
  ],
  sections: [
    {
      title: "Arriver à Orly à plusieurs : ce qui change",
      paragraphs: [
        "Seul avec un bagage cabine, sortir d'Orly et rejoindre Paris ne pose guère de difficulté : on suit les panneaux, on monte dans le métro ou le tram, et l'on s'adapte aux correspondances. En groupe, chaque étape se multiplie. Il faut attendre que tout le monde soit passé au contrôle, récupérer toutes les valises au tapis, compter les enfants, puis faire entrer l'ensemble dans le même moyen de transport — et recommencer à chaque changement.",
        "Les solutions qui paraissent les plus simples pour un voyageur seul deviennent vite contraignantes pour une famille de six ou un groupe d'amis de sept : un titre de transport par personne, des escaliers ou des couloirs avec les bagages, des rames parfois chargées aux heures de pointe, puis le dernier trajet à pied entre la station et l'hôtel ou le domicile.",
        "À l'inverse, un taxi classique (berline) transporte en principe jusqu'à quatre passagers, avec un coffre limité. Au-delà, il faut deux voitures, deux courses et un groupe séparé à l'arrivée. C'est exactement la situation pour laquelle un taxi van 7 places avec grand coffre a du sens : un seul véhicule, un seul chauffeur, un seul point de rendez-vous.",
      ],
    },
    {
      title: "Bien connaître l'aéroport : Orly 1, 2, 3 et Orly 4",
      paragraphs: [
        "Depuis la réorganisation de l'aéroport, les anciens terminaux « Ouest » et « Sud » ont laissé place à une numérotation unique : Orly 1, Orly 2, Orly 3 et Orly 4. Orly 1, 2 et 3 forment un ensemble relié, tandis qu'Orly 4 se trouve dans l'ancien bâtiment Sud. Le terminal exact dépend de votre compagnie et de votre vol, et il peut évoluer : vérifiez-le sur votre carte d'embarquement ou sur le site officiel Paris Aéroport.",
        "Pour un transfert réservé, cette information compte : elle permet au chauffeur de se positionner au bon endroit et vous évite de traverser l'aérogare avec vos chariots. Si vous ne connaissez pas encore le terminal au moment de réserver, indiquez simplement le numéro de vol : il suffit pour retrouver le bon hall.",
        "Orly est par ailleurs soumis à un couvre-feu nocturne, ce qui concentre les vols sur la journée et la soirée. Les premiers départs du matin impliquent donc souvent un réveil très tôt : c'est un cas typique où un transfert réservé la veille rassure, surtout avec des enfants.",
      ],
      image: { src: "/images/mag/orly-terminal.jpg", alt: "Terminal d'aéroport lumineux avec vue sur les avions", caption: "Orly est l'aéroport le plus proche du centre de Paris (image d'illustration)." },
      links: [PARIS_AEROPORT],
    },
    {
      title: "Les transports en commun entre Orly et Paris",
      paragraphs: [
        "L'offre de transports publics à Orly a beaucoup évolué ces dernières années. La grande nouveauté est le prolongement de la ligne 14 du métro jusqu'à l'aéroport, mis en service en 2024. En parallèle, l'Orlybus, qui reliait l'aéroport à Denfert-Rochereau depuis des décennies, a cessé de circuler en 2025 : méfiez-vous des guides anciens qui le mentionnent encore.",
      ],
      list: [
        "Métro ligne 14 : la station Aéroport d'Orly est reliée sans changement au centre de Paris, notamment Gare de Lyon, Châtelet, Madeleine et Saint-Lazare, puis au nord jusqu'à Saint-Denis Pleyel.",
        "Orlyval : métro automatique entre l'aéroport et la gare d'Antony, où l'on prend ensuite le RER B vers Paris (Denfert-Rochereau, Saint-Michel, Châtelet, Gare du Nord…).",
        "Tramway T7 : il relie l'aéroport à Villejuif–Louis Aragon, terminus de la ligne 7 du métro. Plus lent, mais utile pour certaines destinations du Val-de-Marne.",
        "Bus et Noctilien : plusieurs lignes desservent Orly et les communes voisines ; les itinéraires et horaires sont à vérifier sur les sites officiels.",
      ],
      tips: [
        "Les tarifs des titres de transport à destination des aéroports évoluent régulièrement : consultez les sites de la RATP et d'Île-de-France Mobilités pour les prix en vigueur.",
        "En cas de travaux, notamment le week-end, certaines lignes peuvent être interrompues et remplacées par des bus : vérifiez l'info trafic avant de partir.",
      ],
      links: [RATP, IDFM],
    },
    {
      title: "Ligne 14, Orlyval ou taxi : le comparatif pour un groupe",
      paragraphs: [
        "Chaque solution a ses avantages. Le tableau ci-dessous les résume du point de vue d'un groupe ou d'une famille avec bagages, plutôt que d'un voyageur seul. Les tarifs des transports en commun ne sont pas indiqués ici car ils changent : reportez-vous aux sites officiels.",
      ],
      table: {
        caption: "Rejoindre Paris depuis Orly : points forts et limites selon votre situation",
        head: ["Solution", "Points forts", "Limites en groupe ou avec bagages", "Pour qui ?"],
        rows: [
          ["Métro ligne 14", "Direct vers le centre, fréquent, rapide", "Un titre par personne, rames parfois chargées, marche jusqu'à la destination finale", "Voyageurs légers, destination proche d'une station"],
          ["Orlyval + RER B", "Accès à la rive gauche et au nord via le RER B", "Une correspondance à Antony, deux titres à prévoir, bagages à manipuler", "Petits groupes sans grosses valises"],
          ["Tram T7 + métro 7", "Desserte locale du Val-de-Marne", "Trajet plus long, correspondance", "Destinations au sud de Paris"],
          ["Deux taxis classiques", "Porte à porte, forfait vers Paris", "Deux courses, groupe séparé, coffres limités", "Groupes de 5 à 7 sans van disponible"],
          ["Taxi van 7 places", "Un seul véhicule, grand coffre, forfait vers Paris, accueil au terminal", "Réservation conseillée à l'avance", "Familles, groupes, voyageurs chargés, PMR"],
        ],
      },
    },
    {
      title: "Le taxi au forfait Orly ↔ Paris : comment ça marche",
      paragraphs: [
        "Comme pour Roissy-Charles de Gaulle, les trajets en taxi entre Orly et Paris intra-muros sont soumis à un forfait réglementé, fixé par les pouvoirs publics. Le prix dépend uniquement de la rive de destination (ou de départ) : rive gauche ou rive droite de la Seine. Il ne varie ni avec les embouteillages, ni avec l'itinéraire, et les bagages sont compris.",
        "Pour un groupe, le point à connaître est le supplément par passager à partir du cinquième : c'est lui qui permet de comparer un taxi van avec deux taxis classiques. Dans la plupart des cas, un seul véhicule 7 places avec supplément revient moins cher que deux forfaits complets, et tout le monde voyage ensemble.",
      ],
      table: {
        caption: "Forfaits Seven Taxi entre Orly et Paris intra-muros",
        head: ["Trajet", "Forfait (jusqu'à 4 passagers)", "Par passager à partir du 5e"],
        rows: [
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}}", "{{extraPassenger}}"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}}", "{{extraPassenger}}"],
          ["Orly ↔ hors Paris (La Défense, Val-d'Oise, autres aéroports…)", "Sur estimation à la réservation", "Selon la demande"],
        ],
      },
      tips: [
        "Rive gauche : les arrondissements au sud de la Seine (5e, 6e, 7e, 13e, 14e, 15e…). Rive droite : ceux au nord (1er au 4e, 8e au 12e, 16e au 20e). En cas de doute, donnez simplement l'adresse.",
        "Hors forfaits, le prix est calculé au taximètre selon le tarif préfectoral, avec un minimum de course de {{minimumFare}} ; une majoration de réservation de {{bookingFee}} peut s'appliquer.",
      ],
      links: [PREFECTURE],
    },
    {
      title: "Pourquoi un taxi van 7 places pour un transfert Orly en famille",
      paragraphs: [
        "Le taxi van est avant tout une question de logistique. Sept places assises et un grand coffre permettent de transporter une famille avec ses valises, un groupe d'amis qui part en week-end ou une petite équipe en déplacement professionnel, sans répartir les personnes et les bagages entre plusieurs véhicules.",
        "Pour les familles, l'intérêt est aussi le confort : les enfants restent avec leurs parents, la poussette trouve sa place dans le coffre, et l'on n'a pas à négocier les escaliers d'une station avec un bébé dans les bras. Pour les voyageurs âgés ou à mobilité réduite, le trajet porte à porte évite les longues marches dans les correspondances.",
      ],
      list: [
        "Un seul véhicule pour 5 à 7 passagers : le groupe arrive ensemble.",
        "Un grand coffre pour les valises, poussettes, sacs de sport ou équipements.",
        "Un trajet porte à porte, sans correspondance ni escaliers.",
        "Un prix connu à l'avance vers Paris intra-muros grâce au forfait.",
        "Des sièges enfants et un transport PMR possibles sur demande à la réservation.",
      ],
    },
    {
      title: "Bagages, poussettes et équipements : bien estimer le volume",
      paragraphs: [
        "Le nombre de places assises ne suffit pas : c'est souvent le volume des bagages qui détermine le véhicule adapté. Sept passagers avec chacun une grande valise de soute, c'est beaucoup plus encombrant que sept passagers avec un bagage cabine. Pour que le transfert se passe bien, indiquez le nombre et le type de bagages dès la réservation.",
        "Certains objets demandent une attention particulière : poussettes doubles, housses de ski, vélos démontés, instruments de musique. Signalez-les à l'avance : nous vous dirons honnêtement si tout peut entrer dans le van ou s'il faut prévoir autrement.",
      ],
      table: {
        caption: "Repères pour décrire vos bagages lors de la réservation",
        head: ["Type de bagage", "À préciser", "Pourquoi"],
        rows: [
          ["Grande valise de soute", "Nombre exact", "C'est le principal critère de volume"],
          ["Bagage cabine / sac à dos", "Nombre approximatif", "Se glisse plus facilement"],
          ["Poussette, siège auto", "Pliable ou non, simple ou double", "Prévoir la place et l'installation"],
          ["Fauteuil roulant", "Manuel ou électrique, nombre d'accompagnants", "Configuration PMR : rampe arrière, 1 fauteuil + jusqu'à 5 accompagnants"],
          ["Objets encombrants (ski, golf, instrument)", "Dimensions approximatives", "Vérifier qu'ils entrent dans le coffre"],
        ],
      },
    },
    {
      title: "Au-delà de Paris : Orly vers La Défense, Bezons, le Val-d'Oise ou Roissy",
      paragraphs: [
        "Le forfait réglementé ne concerne que les trajets entre Orly et Paris intra-muros. Pour toute autre destination, le prix est établi sur estimation lors de la réservation, en fonction du trajet. C'est le cas pour La Défense et les communes des Hauts-de-Seine, pour le Val-d'Oise (Bezons, Ermont, Argenteuil, Cergy…), mais aussi pour les correspondances entre aéroports ou les trajets vers les sites touristiques.",
        "Seven Taxi est basé du côté de Bezons et d'Ermont, dans le Val-d'Oise. Les transferts entre Orly et l'ouest ou le nord-ouest parisien font donc partie de nos trajets habituels. Selon l'heure et le trafic, l'itinéraire passe par le boulevard périphérique, l'A86 ou d'autres axes : le chauffeur choisit la route la plus adaptée au moment du départ.",
      ],
      list: [
        "Orly ↔ La Défense : pratique pour les voyageurs d'affaires ou les équipes en déplacement.",
        "Orly ↔ Bezons, Ermont et le Val-d'Oise : retour à domicile sans traverser Paris en transports avec ses valises.",
        "Orly ↔ Roissy-Charles de Gaulle : correspondance entre deux vols, idéalement avec une marge de temps confortable.",
        "Orly ↔ Disneyland Paris : arrivée directe à l'hôtel avec les enfants.",
        "Orly ↔ Versailles, gares parisiennes et autres destinations d'Île-de-France sur demande.",
      ],
      tips: [
        "Pour une correspondance Orly ↔ Roissy, comptez large : les temps de trajet entre les deux aéroports varient beaucoup selon la circulation, et il faut ajouter les formalités d'enregistrement et de sécurité.",
      ],
    },
    {
      title: "Partir vers Orly : à quelle heure réserver son taxi ?",
      paragraphs: [
        "Pour un départ, la bonne heure de prise en charge dépend de trois éléments : l'heure de votre vol, le temps de trajet jusqu'à Orly et le temps nécessaire à l'aéroport (enregistrement, dépôt des bagages, contrôles). Les compagnies indiquent en général le délai recommandé avant le départ, plus long pour les vols internationaux que pour les vols intérieurs ou européens.",
        "En groupe, prévoyez une marge supplémentaire : déposer sept valises, faire passer tout le monde aux contrôles et regrouper les enfants prend plus de temps que pour un voyageur seul. Le trafic routier vers le sud de Paris peut aussi être dense aux heures de pointe et les veilles de vacances scolaires.",
      ],
      ordered: true,
      list: [
        "Vérifiez l'heure de votre vol et le terminal de départ.",
        "Consultez le délai recommandé par votre compagnie avant le décollage.",
        "Ajoutez le temps de trajet depuis votre adresse, avec une marge pour la circulation.",
        "Ajoutez une marge « groupe » pour le chargement des bagages et le regroupement.",
        "Réservez votre taxi van en indiquant cette heure de prise en charge, la veille au plus tard pour un départ matinal.",
      ],
    },
    {
      title: "Comment réserver un taxi van Orly avec Seven Taxi",
      paragraphs: [
        "La réservation se fait en ligne sur seventaxi.fr ou par téléphone au 07 64 32 64 32. Le paiement peut se faire en ligne ou à bord. Plus vous donnez d'informations au moment de réserver, plus le transfert sera fluide, surtout à l'arrivée lorsque le vol a de l'avance ou du retard.",
      ],
      list: [
        "Le numéro de vol et la date : l'heure de prise en charge suit l'atterrissage réel.",
        "Le terminal (Orly 1, 2, 3 ou 4) s'il est connu.",
        "Le nombre exact de passagers, enfants compris, avec l'âge des enfants pour les sièges adaptés.",
        "Le nombre et le type de bagages, poussettes et objets encombrants.",
        "L'adresse précise de destination (ou de départ pour un aller vers Orly).",
        "Les besoins particuliers : fauteuil roulant (manuel ou électrique), aide à la montée.",
        "Un numéro de téléphone joignable à l'arrivée.",
      ],
      tips: [
        "Gardez votre téléphone allumé à l'atterrissage : c'est le moyen le plus simple de se retrouver dans le hall des arrivées.",
        "Si votre vol est dérouté ou annulé, prévenez-nous dès que possible pour adapter la réservation.",
      ],
    },
    {
      title: "Voyageurs à mobilité réduite : taxi PMR à Orly",
      paragraphs: [
        "Les aéroports parisiens proposent un service d'assistance aux passagers à mobilité réduite, à demander auprès de la compagnie aérienne en amont du voyage. Cette assistance accompagne le voyageur dans l'aérogare, jusqu'à l'avion ou jusqu'à la sortie. Les modalités sont détaillées sur le site Paris Aéroport.",
        "Pour le trajet routier, Seven Taxi propose le transport de personnes en fauteuil roulant. Le van dispose d'un plancher surbaissé et d'une rampe arrière antidérapante : le passager monte dans son fauteuil, manuel ou électrique, maintenu par un ancrage homologué à 4 points, avec jusqu'à 5 accompagnants. Précisez à la réservation le type de fauteuil et le nombre d'accompagnants : ces informations permettent de prévoir le temps nécessaire à l'installation.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Nos conseils pour un transfert Orly réussi en groupe",
      list: [
        "Désignez une personne référente pour le groupe : c'est elle qui garde le contact avec le chauffeur.",
        "Regroupez tout le monde et tous les bagages avant de rejoindre le point de rendez-vous.",
        "Étiquetez les valises : à sept, il est facile d'en oublier une au tapis.",
        "Gardez les documents de voyage et les objets fragiles en bagage à main.",
        "Pour les enfants, prévoyez de quoi patienter : un vol peut arriver en avance ou en retard.",
        "Vérifiez la veille l'état du trafic et l'info des transports si une partie du groupe arrive séparément.",
      ],
    },
  ],
  faq: [
    ["Combien coûte un taxi d'Orly à Paris ?", "Le trajet entre Orly et Paris intra-muros est au forfait : {{orlyRiveGauche}} pour la rive gauche et {{orlyRiveDroite}} pour la rive droite, bagages compris. Un supplément de {{extraPassenger}} s'applique par passager à partir du 5e. Le prix ne change pas avec les embouteillages."],
    ["Existe-t-il un taxi 7 places à l'aéroport d'Orly ?", "Oui, il est possible de réserver un taxi van 7 places pour un transfert depuis ou vers Orly. Il est conseillé de le réserver à l'avance, car ce type de véhicule est moins courant qu'une berline à la file d'attente des taxis."],
    ["Comment aller d'Orly à Paris avec beaucoup de bagages ?", "Avec beaucoup de valises, le plus simple reste un trajet porte à porte en taxi. Pour un groupe de plus de quatre personnes, un taxi van avec grand coffre évite de prendre deux voitures. Le métro reste possible, mais avec des couloirs et une marche jusqu'à la destination finale."],
    ["La ligne 14 dessert-elle l'aéroport d'Orly ?", "Oui, depuis 2024 la ligne 14 du métro dessert la station Aéroport d'Orly. Elle relie l'aéroport sans changement à plusieurs gares et stations du centre de Paris, dont Gare de Lyon, Châtelet et Saint-Lazare."],
    ["L'Orlybus circule-t-il encore ?", "Non, l'Orlybus qui reliait Orly à Denfert-Rochereau a cessé de circuler en 2025, selon la RATP. Les alternatives en transports en commun sont la ligne 14, l'Orlyval avec le RER B et le tram T7."],
    ["Quelle différence entre rive gauche et rive droite pour le forfait taxi Orly ?", "La rive gauche correspond aux arrondissements situés au sud de la Seine, la rive droite à ceux situés au nord. Le forfait applicable dépend de l'adresse de destination ou de départ dans Paris. En cas de doute, indiquez l'adresse à la réservation."],
    ["Combien coûte un taxi d'Orly à La Défense ou au Val-d'Oise ?", "Le forfait réglementé ne s'applique qu'à Paris intra-muros. Pour La Défense, Bezons, Ermont ou toute autre destination hors Paris, le prix est donné sur estimation à la réservation, selon le trajet."],
    ["Peut-on aller d'Orly à Roissy-CDG en taxi ?", "Oui, c'est un trajet direct par les autoroutes de contournement de Paris. Le prix est donné sur estimation. Pour une correspondance entre deux vols, prévoyez une marge de temps confortable car la circulation peut être dense."],
    ["Le chauffeur attend-il si mon vol à Orly est en retard ?", "En communiquant votre numéro de vol à la réservation, l'heure de prise en charge est calée sur l'atterrissage réel. Prévenez-nous aussi en cas de déroutement ou d'annulation pour adapter la réservation."],
    ["Peut-on avoir un siège enfant dans un taxi à Orly ?", "Oui, sur demande. Indiquez à la réservation le nombre d'enfants et leur âge, afin que les sièges adaptés soient prévus dans le véhicule."],
    ["Un taxi van peut-il transporter un fauteuil roulant depuis Orly ?", "Oui, Seven Taxi propose le transport de personnes à mobilité réduite. Le passager voyage dans son fauteuil, manuel ou électrique, avec jusqu'à 5 accompagnants. Précisez le type de fauteuil à la réservation. L'assistance dans l'aérogare se demande séparément auprès de la compagnie aérienne."],
    ["Combien de temps avant mon vol dois-je réserver un taxi pour Orly ?", "Additionnez le délai recommandé par votre compagnie avant le décollage, le temps de trajet avec une marge pour la circulation, et un peu de temps supplémentaire si vous voyagez en groupe. Pour un départ matinal, réservez la veille au plus tard."],
    ["Peut-on payer le taxi Orly par carte ?", "Avec Seven Taxi, le paiement peut se faire en ligne au moment de la réservation ou à bord du véhicule. Les modalités sont précisées lors de la réservation."],
  ],
  sources: [PARIS_AEROPORT, RATP, IDFM, PREFECTURE],
};
