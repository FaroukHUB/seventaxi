import type { LandingPage } from "./types";

/**
 * Pages « trajet / service » de Seven Taxi (/taxi/<slug>).
 * Aucun prix Seven Taxi en dur : uniquement les jetons {{cdgRiveDroite}}, {{cdgRiveGauche}},
 * {{orlyRiveDroite}}, {{orlyRiveGauche}}, {{extraPassenger}} et {{bookingFee}}, remplacés au rendu.
 * Forfaits aéroport : uniquement Paris intra-muros ↔ Roissy-CDG / Orly. Ailleurs : taximètre ou devis.
 */
export const LANDING: LandingPage[] = [
  // ───────────────────────────── 1. Roissy-CDG ─────────────────────────────
  {
    slug: "taxi-aeroport-roissy-cdg",
    menuLabel: "Aéroport Roissy-CDG",
    title: "Taxi van 7 places Roissy-CDG ↔ Paris au forfait | Seven Taxi",
    description:
      "Taxi van 7 places entre Roissy-Charles de Gaulle et Paris : forfait rive droite ou rive gauche, suivi de vol, grand coffre, accès fauteuil roulant. Réservez.",
    h1: "Taxi van 7 places Roissy-CDG ↔ Paris",
    kicker: "Transfert aéroport Charles de Gaulle",
    intro:
      "Vous arrivez à Roissy-Charles de Gaulle à plusieurs, avec des valises, une poussette ou un fauteuil roulant ? Seven Taxi vous attend avec un van Peugeot e-Expert 100 % électrique de 7 places et un grand espace bagages, pour rejoindre Paris tous ensemble dans un seul véhicule. Entre l'aéroport et Paris intra-muros, vous payez le forfait taxi réglementé, quel que soit le trafic.",
    image: "/images/mag/aeroport-arrivees.jpg",
    imageAlt: "Hall des arrivées de l'aéroport avec des voyageurs et leurs valises",
    highlights: [
      ["Forfait réglementé", "Prix fixe entre Roissy-CDG et Paris intra-muros, rive droite ou rive gauche, connu avant le départ."],
      ["7 passagers, un seul véhicule", "Le groupe reste ensemble : plus besoin de réserver deux taxis pour cinq, six ou sept personnes."],
      ["Suivi de votre vol", "L'heure de prise en charge s'adapte à l'heure réelle d'atterrissage en cas d'avance ou de retard."],
      ["Accessible en fauteuil", "Van TPMR avec rampe arrière et ancrage homologué 4 points pour un passager en fauteuil roulant."],
    ],
    price: {
      caption: "Tarifs taxi Roissy-CDG ↔ Paris intra-muros",
      head: ["Trajet", "Tarif"],
      rows: [
        ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}"],
        ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}"],
        ["Passager supplémentaire (à partir du 5e)", "{{extraPassenger}} par passager"],
        ["Roissy-CDG ↔ banlieue, La Défense, Val-d'Oise, Disneyland…", "Au compteur — devis gratuit à la réservation"],
      ],
      note:
        "Forfaits taxi réglementés, valables uniquement entre l'aéroport et Paris intra-muros. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
    },
    sections: [
      {
        title: "Pourquoi un taxi van pour Roissy-Charles de Gaulle ?",
        paragraphs: [
          "Roissy-Charles de Gaulle se trouve à environ 25 km au nord-est de Paris. Seul et léger, le RER B ou les bus font l'affaire. À cinq, six ou sept personnes avec des valises, la situation change : un taxi classique ne prend en principe que quatre passagers, avec un coffre limité, et le groupe doit se séparer dans deux voitures.",
          "Le van Seven Taxi accueille jusqu'à 7 passagers assis (hors chauffeur) et offre un espace généreux pour les bagages, les poussettes ou le matériel médical. Tout le monde voyage ensemble, du terminal jusqu'à la porte de l'hôtel ou du domicile, sans correspondance ni escaliers avec les valises.",
          "Le véhicule est 100 % électrique : silencieux, sans vibration, climatisé en multizone, avec des vitres teintées. Une façon reposante de terminer un long vol.",
        ],
      },
      {
        title: "Forfait rive droite, forfait rive gauche : comment ça marche",
        paragraphs: [
          "Entre Roissy-CDG et Paris intra-muros, les taxis appliquent un forfait réglementé. Il dépend de la rive de Paris où vous êtes déposé ou pris en charge : rive droite ({{cdgRiveDroite}}) ou rive gauche ({{cdgRiveGauche}}). Le prix ne bouge pas avec les embouteillages, quelle que soit la durée du trajet.",
          "Un supplément de {{extraPassenger}} s'applique par passager à partir du 5e. Pour un groupe, un seul van reste généralement plus simple et plus économique que deux berlines. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
          "Hors Paris intra-muros — La Défense, Hauts-de-Seine, Val-d'Oise, Disneyland Paris ou Versailles — le forfait ne s'applique pas : la course est au compteur et nous vous donnons une estimation gratuite au moment de la réservation.",
        ],
      },
      {
        title: "Tous les terminaux de Roissy-CDG",
        paragraphs: [
          "L'aéroport compte trois terminaux : le Terminal 1, le Terminal 2 (divisé en halls 2A à 2G) et le Terminal 3. Indiquez votre terminal et votre numéro de vol à la réservation : la prise en charge se fait au bon endroit, et l'heure suit l'atterrissage réel de votre avion.",
          "Sur demande, le chauffeur vous accueille avec une pancarte nominative, pratique pour un groupe, des clients d'hôtel ou des visiteurs qui arrivent pour la première fois à Paris.",
        ],
      },
      {
        title: "Les trajets les plus demandés depuis Roissy",
        list: [
          "Roissy-CDG ↔ hôtels et domiciles dans Paris, rive droite et rive gauche (forfait)",
          "Roissy-CDG ↔ La Défense et les Hauts-de-Seine (au compteur)",
          "Roissy-CDG ↔ Val-d'Oise : Ermont, Bezons, Argenteuil, Cergy… (au compteur)",
          "Roissy-CDG ↔ Disneyland Paris en famille (devis gratuit)",
          "Roissy-CDG ↔ gares parisiennes et Orly, pour une correspondance",
        ],
      },
      {
        title: "Réserver et payer simplement",
        paragraphs: [
          "Réservez en ligne avec le formulaire, par téléphone au 07 64 32 64 32 ou sur WhatsApp. Précisez le nombre exact de passagers et de bagages, le besoin éventuel d'un siège enfant (sur demande, à préciser à la réservation) ou d'un accès fauteuil roulant.",
          "Le paiement se fait à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou à l'avance par lien de paiement en ligne. Une facture détaillée peut être fournie, notamment pour les déplacements professionnels.",
        ],
      },
    ],
    faq: [
      ["Combien coûte un taxi de Roissy-CDG à Paris ?", "Entre Roissy-CDG et Paris intra-muros, le taxi applique un forfait réglementé : {{cdgRiveDroite}} pour la rive droite et {{cdgRiveGauche}} pour la rive gauche, avec un supplément de {{extraPassenger}} par passager à partir du 5e. Une majoration de réservation de {{bookingFee}} peut s'appliquer."],
      ["Existe-t-il un taxi 7 places à l'aéroport Charles de Gaulle ?", "Oui. Seven Taxi est un taxi van 7 places (hors chauffeur) avec un grand espace bagages. Il est recommandé de le réserver à l'avance, en indiquant votre vol et votre terminal."],
      ["Le forfait Roissy s'applique-t-il pour La Défense ou le Val-d'Oise ?", "Non. Le forfait ne concerne que Paris intra-muros. Pour La Défense, les Hauts-de-Seine, le Val-d'Oise ou Disneyland, la course est au compteur et nous vous donnons une estimation gratuite à la réservation."],
      ["Que se passe-t-il si mon vol a du retard ?", "Nous suivons votre vol : l'heure de prise en charge s'adapte à l'heure réelle d'atterrissage. Pensez simplement à indiquer votre numéro de vol à la réservation."],
      ["Peut-on avoir un accueil avec pancarte à Roissy ?", "Oui, sur demande. Le chauffeur vous attend avec une pancarte à votre nom ; précisez-le lors de la réservation."],
      ["Un passager en fauteuil roulant peut-il voyager dans le van ?", "Oui. Le van est TPMR : rampe arrière antidérapante, plancher surbaissé, ancrage homologué 4 points et ceinture dédiée. Il accueille 1 passager en fauteuil roulant (manuel ou électrique) et jusqu'à 5 accompagnants."],
      ["Peut-on payer le taxi Roissy-Paris par carte ?", "Oui : carte bancaire, sans contact, Apple Pay ou espèces à bord, ou paiement en ligne par lien avant la course."],
      ["Faut-il réserver un siège enfant à l'avance ?", "Oui. Les sièges enfants sont disponibles sur demande, à préciser à la réservation avec l'âge des enfants."],
    ],
    related: ["taxi-aeroport-orly", "taxi-disneyland-paris", "taxi-pmr-fauteuil-roulant"],
    magSlug: "roissy-cdg-paris-en-groupe",
  },

  // ───────────────────────────── 2. Orly ─────────────────────────────
  {
    slug: "taxi-aeroport-orly",
    menuLabel: "Aéroport d'Orly",
    title: "Taxi van 7 places Orly ↔ Paris au forfait | Seven Taxi",
    description:
      "Taxi van 7 places entre l'aéroport d'Orly et Paris : forfait rive gauche ou rive droite, suivi de vol, bagages et poussettes, accès PMR. Réservez en ligne.",
    h1: "Taxi van 7 places Orly ↔ Paris",
    kicker: "Transfert aéroport Paris-Orly",
    intro:
      "Orly est l'aéroport le plus proche de Paris, mais rejoindre la ville à plusieurs avec des bagages reste un vrai casse-tête. Seven Taxi vous propose un van électrique de 7 places, au forfait réglementé entre Orly et Paris intra-muros, pour voyager tous ensemble, de la sortie du terminal jusqu'à votre adresse.",
    image: "/images/mag/orly-terminal.jpg",
    imageAlt: "Terminal de l'aéroport de Paris-Orly",
    highlights: [
      ["Forfait Orly ↔ Paris", "Prix fixe rive gauche ou rive droite, sans surprise liée aux embouteillages."],
      ["Jusqu'à 7 passagers", "Un seul van pour toute la famille ou le groupe, avec un grand espace bagages."],
      ["Orly 1, 2, 3 et 4", "Prise en charge au terminal indiqué, avec suivi de l'heure réelle d'arrivée du vol."],
      ["Van TPMR", "Rampe arrière et ancrage homologué pour un passager en fauteuil roulant."],
    ],
    price: {
      caption: "Tarifs taxi Orly ↔ Paris intra-muros",
      head: ["Trajet", "Tarif"],
      rows: [
        ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}}"],
        ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}}"],
        ["Passager supplémentaire (à partir du 5e)", "{{extraPassenger}} par passager"],
        ["Orly ↔ banlieue, La Défense, Val-d'Oise, Versailles…", "Au compteur — devis gratuit à la réservation"],
      ],
      note:
        "Forfaits taxi réglementés, valables uniquement entre l'aéroport et Paris intra-muros. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
    },
    sections: [
      {
        title: "Orly en groupe : un seul véhicule plutôt que deux",
        paragraphs: [
          "Situé à une quinzaine de kilomètres au sud de Paris, Orly est bien relié à la capitale, notamment par la ligne 14 du métro depuis 2024. Mais pour cinq, six ou sept voyageurs avec des valises, enchaîner métro, correspondances et escaliers devient vite épuisant, surtout avec des enfants.",
          "Le van Seven Taxi transporte jusqu'à 7 passagers assis (hors chauffeur) avec un espace généreux pour les bagages. Le groupe reste ensemble, sans avoir à commander deux taxis ni à se donner rendez-vous à l'arrivée.",
        ],
      },
      {
        title: "Le forfait taxi entre Orly et Paris",
        paragraphs: [
          "Entre Orly et Paris intra-muros, le tarif taxi est un forfait réglementé qui dépend de la rive : {{orlyRiveGauche}} pour la rive gauche, la plus proche de l'aéroport, et {{orlyRiveDroite}} pour la rive droite. Le prix reste le même quel que soit le trafic sur le périphérique ou l'autoroute.",
          "À partir du 5e passager, un supplément de {{extraPassenger}} par personne s'applique. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
          "Pour les trajets hors Paris — La Défense, Hauts-de-Seine, Val-d'Oise, Versailles, Disneyland — la course est au compteur. Nous vous communiquons une estimation gratuite lors de la réservation.",
        ],
      },
      {
        title: "Prise en charge aux terminaux Orly 1 à 4",
        paragraphs: [
          "Depuis la réorganisation de l'aéroport, les terminaux sont numérotés Orly 1, 2, 3 et 4. Indiquez votre numéro de vol et, si vous le connaissez, votre terminal : nous suivons votre arrivée et adaptons l'heure de prise en charge en cas d'avance ou de retard.",
          "Sur demande, le chauffeur vous accueille avec une pancarte nominative, un repère rassurant pour un groupe ou des voyageurs qui découvrent l'aéroport.",
        ],
      },
      {
        title: "Les trajets fréquents depuis Orly",
        list: [
          "Orly ↔ Paris intra-muros, hôtels et domiciles (forfait rive gauche ou rive droite)",
          "Orly ↔ gares parisiennes : Montparnasse, Gare de Lyon, Austerlitz… (au compteur)",
          "Orly ↔ Versailles et les Yvelines (au compteur)",
          "Orly ↔ La Défense et le Val-d'Oise (au compteur)",
          "Orly ↔ Roissy-CDG pour une correspondance entre aéroports",
        ],
      },
      {
        title: "Réservation et paiement",
        paragraphs: [
          "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp. Indiquez le nombre de passagers, de bagages et d'éventuelles poussettes, ainsi que le besoin d'un siège enfant (sur demande, à préciser à la réservation).",
          "Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou à l'avance par lien de paiement en ligne. Facture détaillée sur simple demande.",
        ],
      },
    ],
    faq: [
      ["Quel est le prix d'un taxi entre Orly et Paris ?", "Le taxi applique un forfait réglementé entre Orly et Paris intra-muros : {{orlyRiveGauche}} pour la rive gauche et {{orlyRiveDroite}} pour la rive droite, plus {{extraPassenger}} par passager à partir du 5e. Une majoration de réservation de {{bookingFee}} peut s'appliquer."],
      ["Peut-on réserver un taxi 7 places à Orly ?", "Oui. Le van Seven Taxi transporte jusqu'à 7 passagers (hors chauffeur) avec leurs bagages. Réservez à l'avance en indiquant votre vol."],
      ["Le taxi suit-il mon vol en cas de retard à Orly ?", "Oui. Avec votre numéro de vol, l'heure de prise en charge s'adapte à l'heure réelle d'atterrissage."],
      ["Combien de valises peut-on mettre dans le van ?", "Le van offre un espace bagages généreux. Indiquez le nombre et la taille des valises à la réservation pour que tout soit prévu."],
      ["Le forfait Orly s'applique-t-il pour Versailles ou La Défense ?", "Non, le forfait est réservé aux trajets vers ou depuis Paris intra-muros. Pour Versailles, La Défense ou le Val-d'Oise, la course est au compteur, avec une estimation gratuite à la réservation."],
      ["Y a-t-il un taxi accessible en fauteuil roulant à Orly ?", "Oui. Le van est TPMR, avec rampe arrière, plancher surbaissé et ancrage homologué 4 points pour 1 passager en fauteuil roulant et jusqu'à 5 accompagnants."],
      ["Peut-on aller d'Orly à Roissy-CDG en taxi van ?", "Oui. Ce trajet entre les deux aéroports est réalisé au compteur ; demandez une estimation lors de la réservation."],
    ],
    related: ["taxi-aeroport-roissy-cdg", "taxi-gares-paris", "taxi-versailles"],
    magSlug: "orly-paris-taxi-van",
  },

  // ───────────────────────────── 3. Beauvais ─────────────────────────────
  {
    slug: "taxi-aeroport-beauvais",
    menuLabel: "Aéroport de Beauvais",
    title: "Taxi van 7 places aéroport de Beauvais sur devis | Seven Taxi",
    description:
      "Taxi van 7 places pour l'aéroport de Beauvais-Tillé depuis Paris, le Val-d'Oise ou La Défense : devis gratuit, bagages, vols tôt le matin. Réservez à l'avance.",
    h1: "Taxi van 7 places pour l'aéroport de Beauvais",
    kicker: "Transfert aéroport Beauvais-Tillé",
    intro:
      "L'aéroport de Beauvais-Tillé, dans l'Oise, est éloigné de Paris et de nombreux vols y partent tôt le matin ou arrivent tard le soir. Seven Taxi vous y conduit sur demande, en van 7 places, depuis Paris, La Défense ou le Val-d'Oise. Le prix est établi sur devis gratuit, avant la réservation.",
    image: "/images/mag/orly-decollage.jpg",
    imageAlt: "Avion au décollage depuis une piste d'aéroport",
    highlights: [
      ["Sur devis gratuit", "Le prix de la course est communiqué à l'avance, avant toute confirmation."],
      ["Départs très matinaux", "Une prise en charge à votre porte, même lorsque les transports en commun ne circulent pas encore."],
      ["Groupe et bagages", "Jusqu'à 7 passagers et un grand espace bagages dans un seul véhicule."],
      ["Depuis le Val-d'Oise", "Basés à Ermont, nous desservons facilement le nord de l'Île-de-France."],
    ],
    price: {
      caption: "Tarifs taxi pour l'aéroport de Beauvais",
      head: ["Trajet", "Tarif"],
      rows: [
        ["Paris ↔ aéroport de Beauvais", "Sur devis"],
        ["Val-d'Oise ↔ aéroport de Beauvais", "Sur devis"],
        ["La Défense / Hauts-de-Seine ↔ aéroport de Beauvais", "Sur devis"],
      ],
      note:
        "Les forfaits aéroport réglementés ne concernent que Roissy-CDG et Orly. Pour Beauvais, devis gratuit à la réservation. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
    },
    sections: [
      {
        title: "Beauvais : un aéroport à part",
        paragraphs: [
          "L'aéroport de Beauvais-Tillé se situe dans l'Oise, à environ 85 km au nord de Paris. Il est surtout utilisé par des compagnies à bas coût, avec des vols souvent programmés très tôt le matin ou tard le soir. Il n'est pas desservi par le métro ni par le RER.",
          "Pour un groupe ou une famille, la question du trajet est donc centrale : il faut arriver à l'heure pour l'enregistrement et le dépôt des bagages, parfois avant l'aube, et repartir après un atterrissage tardif sans rester bloqué.",
        ],
      },
      {
        title: "Le taxi van pour Beauvais : un trajet porte-à-porte",
        paragraphs: [
          "Avec Seven Taxi, la prise en charge se fait à votre adresse, à l'heure convenue, et le van vous dépose directement devant l'aérogare. Jusqu'à 7 passagers assis (hors chauffeur) voyagent ensemble, avec leurs valises, leurs poussettes ou leur matériel.",
          "Le véhicule est un Peugeot e-Expert 100 % électrique, silencieux et climatisé en multizone : une bonne façon de se reposer avant un vol matinal.",
        ],
      },
      {
        title: "Un prix sur devis, connu à l'avance",
        paragraphs: [
          "Le forfait taxi réglementé ne s'applique qu'aux trajets entre Paris intra-muros et Roissy-CDG ou Orly. Pour Beauvais, nous établissons un devis gratuit en fonction de votre adresse de départ, du nombre de passagers et de l'horaire.",
          "Le prix vous est communiqué avant la réservation : vous savez exactement à quoi vous attendre. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
        ],
      },
      {
        title: "Nos conseils pour un départ serein",
        list: [
          "Réservez plusieurs jours à l'avance, surtout pour un vol très matinal",
          "Indiquez le numéro de vol, l'heure de décollage et le nombre de bagages en soute et en cabine",
          "Prévoyez une marge confortable pour l'enregistrement et les contrôles",
          "Au retour, donnez votre numéro de vol : l'heure de prise en charge suit l'atterrissage réel",
          "Signalez un besoin de siège enfant (sur demande, à préciser à la réservation) ou d'accès fauteuil roulant",
        ],
      },
      {
        title: "Réserver votre taxi pour Beauvais",
        paragraphs: [
          "Demandez votre devis via le formulaire de réservation, au 07 64 32 64 32 ou sur WhatsApp. Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou à l'avance par lien de paiement en ligne.",
        ],
      },
    ],
    faq: [
      ["Combien coûte un taxi de Paris à l'aéroport de Beauvais ?", "Il n'existe pas de forfait réglementé pour Beauvais. Seven Taxi établit un devis gratuit selon votre adresse, le nombre de passagers et l'horaire, communiqué avant la réservation."],
      ["Peut-on réserver un taxi pour Beauvais tôt le matin ?", "Oui, sur réservation. Indiquez l'heure de votre vol pour que nous fixions ensemble une heure de départ adaptée."],
      ["Un taxi 7 places peut-il aller à l'aéroport de Beauvais ?", "Oui. Le van Seven Taxi transporte jusqu'à 7 passagers (hors chauffeur) avec leurs bagages jusqu'à l'aérogare de Beauvais-Tillé."],
      ["Faites-vous le trajet Beauvais → Paris au retour ?", "Oui, sur réservation. Avec votre numéro de vol, la prise en charge suit l'heure réelle d'atterrissage."],
      ["Partez-vous du Val-d'Oise pour Beauvais ?", "Oui. Basés à Ermont, nous prenons en charge dans tout le Val-d'Oise, mais aussi à Paris, à La Défense et dans les Hauts-de-Seine."],
      ["Le taxi pour Beauvais est-il accessible en fauteuil roulant ?", "Oui. Le van est TPMR, avec rampe arrière et ancrage homologué 4 points pour 1 passager en fauteuil roulant et jusqu'à 5 accompagnants."],
    ],
    related: ["taxi-aeroport-roissy-cdg", "taxi-aeroport-orly", "taxi-la-defense-bezons"],
  },

  // ───────────────────────────── 4. Gares parisiennes ─────────────────────────────
  {
    slug: "taxi-gares-paris",
    menuLabel: "Gares parisiennes",
    title: "Taxi van 7 places gares de Paris : Nord, Lyon, Montparnasse",
    description:
      "Taxi van 7 places pour les gares de Paris : Gare du Nord, de l'Est, de Lyon, Montparnasse, Saint-Lazare, Austerlitz, Bercy. Bagages, suivi de train, PMR.",
    h1: "Taxi van 7 places pour les gares parisiennes",
    kicker: "Transferts gares SNCF",
    intro:
      "Arriver ou partir d'une grande gare parisienne avec des valises, des enfants ou un groupe demande un peu d'organisation. Seven Taxi vous conduit dans toutes les gares de Paris en van 7 places, avec un grand espace bagages, et adapte l'heure de prise en charge au retard éventuel de votre train.",
    image: "/images/mag/gare-parisienne.jpg",
    imageAlt: "Hall d'une grande gare parisienne",
    highlights: [
      ["Toutes les gares", "Gare du Nord, de l'Est, de Lyon, Bercy, Austerlitz, Montparnasse et Saint-Lazare."],
      ["Suivi du train", "Avec votre numéro de train, la prise en charge suit l'heure réelle d'arrivée."],
      ["Bagages et poussettes", "Un espace généreux pour les valises d'un groupe ou d'une famille."],
      ["Voies réservées", "En taxi, nous empruntons les voies réservées aux taxis et aux bus lorsque c'est autorisé."],
    ],
    sections: [
      {
        title: "Quelle gare pour quelle destination ?",
        paragraphs: [
          "Paris compte plusieurs grandes gares, chacune tournée vers une partie de la France ou de l'Europe. Bien identifier la vôtre évite les mauvaises surprises le jour du départ.",
        ],
        list: [
          "Gare du Nord : le nord de la France, la Belgique, les Pays-Bas et Londres",
          "Gare de l'Est : l'est de la France et l'Allemagne",
          "Gare de Lyon : le sud-est, les Alpes, la Méditerranée, la Suisse et l'Italie",
          "Gare de Bercy : voisine de la Gare de Lyon, des trains vers la Bourgogne et l'Auvergne",
          "Gare d'Austerlitz : le Centre de la France et les trains de nuit",
          "Gare Montparnasse : l'ouest et le sud-ouest, la Bretagne et Bordeaux",
          "Gare Saint-Lazare : la Normandie et l'ouest de l'Île-de-France",
        ],
      },
      {
        title: "Pourquoi un taxi van pour aller à la gare ?",
        paragraphs: [
          "Dans les grandes gares, les quais sont parfois éloignés des accès, et rejoindre la gare en métro avec plusieurs valises signifie souvent escaliers, couloirs et rames bondées. Pour un groupe, il faut en plus éviter de se perdre en route.",
          "Le van Seven Taxi accueille jusqu'à 7 passagers assis (hors chauffeur) avec leurs bagages, et vous dépose au plus près des accès. Pour un retour, nous venons vous chercher à la gare à l'heure réelle d'arrivée de votre train.",
          "C'est aussi la solution pour les correspondances entre gares, ou entre une gare et un aéroport, quand le temps est compté et que les bagages sont nombreux.",
        ],
      },
      {
        title: "Trains de nuit, arrivées tardives, départs matinaux",
        paragraphs: [
          "Les trains de nuit et les premiers TGV du matin impliquent souvent des horaires où les transports en commun sont moins fréquents. Le taxi, disponible 24h/24 et 7j/7 sur réservation, vous prend en charge à votre porte ou à la descente du train.",
          "Indiquez simplement votre gare, votre numéro de train et votre heure d'arrivée prévue lors de la réservation.",
        ],
      },
      {
        title: "Tarif d'une course vers les gares",
        paragraphs: [
          "Les trajets vers et depuis les gares parisiennes sont facturés au compteur, selon le tarif taxi réglementé. Sur demande, nous vous donnons une estimation gratuite au moment de la réservation, en fonction de votre adresse et du nombre de passagers.",
          "À partir du 5e passager, un supplément de {{extraPassenger}} par personne s'applique. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
        ],
      },
      {
        title: "Accessibilité et réservation",
        paragraphs: [
          "Le van est un taxi TPMR : un passager en fauteuil roulant, manuel ou électrique, monte par la rampe arrière et voyage avec jusqu'à 5 accompagnants. Précisez-le à la réservation.",
          "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp. Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou par lien de paiement en ligne.",
        ],
      },
    ],
    faq: [
      ["Peut-on réserver un taxi 7 places pour la Gare de Lyon ?", "Oui. Seven Taxi dessert toutes les gares parisiennes, dont la Gare de Lyon et la gare de Bercy, en van 7 places avec un grand espace bagages."],
      ["Le taxi attend-il si mon train arrive en retard ?", "Avec votre numéro de train, l'heure de prise en charge s'adapte à l'heure réelle d'arrivée en gare."],
      ["Combien coûte un taxi pour la Gare du Nord ?", "La course est au compteur, selon le tarif taxi réglementé. Nous pouvons vous donner une estimation gratuite à la réservation selon votre adresse."],
      ["Peut-on faire Gare du Nord → Gare de Lyon en taxi avec des bagages ?", "Oui. Les correspondances entre gares font partie des trajets courants ; le van accueille jusqu'à 7 passagers et leurs bagages."],
      ["Y a-t-il un taxi pour un train de nuit à Austerlitz ?", "Oui, sur réservation. Le service fonctionne 24h/24 et 7j/7 ; indiquez l'horaire de votre train."],
      ["Un taxi peut-il aller d'une gare parisienne à l'aéroport ?", "Oui, vers Roissy-CDG, Orly ou Beauvais. Les trajets gare ↔ aéroport sont au compteur, ou sur devis pour Beauvais."],
      ["Le taxi pour la gare est-il accessible en fauteuil roulant ?", "Oui. Le van TPMR dispose d'une rampe arrière, d'un plancher surbaissé et d'un ancrage homologué 4 points."],
    ],
    related: ["taxi-aeroport-roissy-cdg", "taxi-aeroport-orly", "taxi-pmr-fauteuil-roulant"],
    magSlug: "gares-parisiennes-taxi",
  },

  // ───────────────────────────── 5. PMR / TPMR ─────────────────────────────
  {
    slug: "taxi-pmr-fauteuil-roulant",
    menuLabel: "Taxi PMR fauteuil roulant",
    title: "Taxi PMR fauteuil roulant Paris & Val-d'Oise | Seven Taxi",
    description:
      "Taxi TPMR pour passager en fauteuil roulant manuel ou électrique : rampe arrière, ancrage 4 points, jusqu'à 5 accompagnants. Paris, Val-d'Oise, aéroports.",
    h1: "Taxi PMR accessible en fauteuil roulant",
    kicker: "Taxi TPMR — Paris, Val-d'Oise, Hauts-de-Seine",
    intro:
      "Seven Taxi est un taxi adapté au transport de personnes à mobilité réduite (TPMR). Le passager reste assis dans son fauteuil roulant, manuel ou électrique, monte par une rampe arrière et voyage solidement attaché, avec jusqu'à 5 accompagnants. Rendez-vous médicaux, gares, aéroports ou sorties : un seul véhicule pour tout le monde.",
    image: "/images/van-rampe-pmr.jpg",
    imageAlt: "Rampe d'accès arrière et plancher surbaissé du van taxi TPMR",
    pmrOnly: true,
    highlights: [
      ["Rampe et plancher surbaissé", "Accès par l'arrière sur une rampe antidérapante, sans transfert du fauteuil."],
      ["Ancrage homologué 4 points", "Le fauteuil est fixé par un système 4 points et le passager porte une ceinture dédiée."],
      ["Jusqu'à 5 accompagnants", "Famille, aidant ou soignant voyagent dans le même véhicule que le passager en fauteuil."],
      ["Fauteuil manuel ou électrique", "Le van accueille les deux types de fauteuil roulant."],
    ],
    sections: [
      {
        title: "Un van pensé pour le fauteuil roulant",
        paragraphs: [
          "Le véhicule est un Peugeot e-Expert 100 % électrique, aménagé pour le transport de personnes à mobilité réduite. À l'arrière, une rampe antidérapante permet de monter directement avec le fauteuil roulant, sur un plancher surbaissé : pas besoin de quitter son fauteuil ni d'être porté.",
          "Une fois à bord, le fauteuil est immobilisé par un ancrage homologué 4 points, et le passager est attaché avec une ceinture de sécurité dédiée. Le trajet se fait en toute sécurité, dans un véhicule silencieux, sans vibration, avec climatisation multizone et vitres teintées.",
        ],
        list: [
          "Rampe arrière antidérapante",
          "Plancher surbaissé",
          "Ancrage homologué 4 points et ceinture dédiée",
          "Fauteuil roulant manuel ou électrique",
          "Portes latérales coulissantes pour les accompagnants",
          "Espace généreux pour les bagages ou le matériel médical",
        ],
      },
      {
        title: "Deux configurations selon votre besoin",
        paragraphs: [
          "Le van s'adapte à chaque trajet. En configuration fauteuil roulant, il accueille 1 passager en fauteuil (manuel ou électrique) et jusqu'à 5 accompagnants, sur les sièges rabattables latéraux et la banquette avant.",
          "En configuration classique, sièges dépliés et rampe rabattue en plancher plat, il transporte jusqu'à 7 passagers assis (hors chauffeur). Précisez simplement votre besoin à la réservation : le véhicule est préparé en conséquence.",
        ],
      },
      {
        title: "Pour quels trajets ?",
        list: [
          "Rendez-vous médicaux, consultations, examens et séances de soins",
          "Entrées et sorties d'hôpital, de clinique ou de centre de rééducation",
          "Gares parisiennes, pour un départ ou un retour en train",
          "Aéroports de Roissy-CDG, Orly et, sur devis, Beauvais",
          "Sorties en famille, visites, restaurants, événements, Disneyland Paris ou Versailles",
          "Trajets du quotidien en Val-d'Oise, dans les Hauts-de-Seine et à Paris",
        ],
      },
      {
        title: "Voyager ensemble, sans séparer le groupe",
        paragraphs: [
          "Avec un véhicule adapté classique, il arrive que les accompagnants doivent prendre un autre moyen de transport. Ici, le passager en fauteuil roulant et jusqu'à 5 proches ou aidants voyagent ensemble, dans le même véhicule, et arrivent en même temps.",
          "Le grand espace intérieur permet aussi d'emporter un fauteuil de rechange plié, un déambulateur, des bagages ou du matériel médical. Indiquez-le à la réservation pour que tout soit prévu.",
        ],
      },
      {
        title: "Tarif et réservation",
        paragraphs: [
          "Un taxi TPMR applique les mêmes règles tarifaires qu'un taxi classique : forfait réglementé entre Paris intra-muros et Roissy-CDG ({{cdgRiveDroite}} rive droite, {{cdgRiveGauche}} rive gauche) ou Orly ({{orlyRiveDroite}} rive droite, {{orlyRiveGauche}} rive gauche), et taximètre pour les autres trajets, avec une estimation gratuite à la réservation. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
          "Réservez de préférence à l'avance via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp, en précisant le type de fauteuil, le nombre d'accompagnants et l'adresse exacte de prise en charge. Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou par lien de paiement en ligne ; facture détaillée sur demande.",
        ],
      },
    ],
    faq: [
      ["Comment réserver un taxi pour fauteuil roulant à Paris ?", "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp, en précisant qu'un passager voyage en fauteuil roulant, le type de fauteuil et le nombre d'accompagnants."],
      ["Le taxi PMR accepte-t-il les fauteuils roulants électriques ?", "Oui. Le van accueille un fauteuil roulant manuel ou électrique, fixé par un ancrage homologué 4 points."],
      ["Faut-il sortir du fauteuil pour monter dans le taxi ?", "Non. Le passager monte directement dans son fauteuil par la rampe arrière, sur un plancher surbaissé."],
      ["Combien d'accompagnants peuvent voyager avec le passager en fauteuil ?", "Jusqu'à 5 accompagnants, dans le même véhicule."],
      ["Un taxi PMR est-il plus cher qu'un taxi classique ?", "Non, les mêmes règles tarifaires s'appliquent : forfait réglementé entre Paris et Roissy-CDG ou Orly, taximètre ailleurs, avec une estimation gratuite à la réservation."],
      ["Peut-on prendre un taxi PMR pour un rendez-vous à l'hôpital ?", "Oui. Les rendez-vous médicaux et les entrées ou sorties d'hôpital font partie des trajets courants ; réservez à l'avance en indiquant l'adresse exacte et l'horaire."],
      ["Existe-t-il un taxi PMR pour l'aéroport de Roissy ou d'Orly ?", "Oui. Le van TPMR assure les transferts vers Roissy-CDG et Orly, avec suivi de vol, et vers Beauvais sur devis."],
      ["Le taxi PMR intervient-il dans le Val-d'Oise ?", "Oui. Basés à Ermont, nous intervenons dans le Val-d'Oise, les Hauts-de-Seine, à La Défense et à Paris."],
    ],
    related: ["taxi-aeroport-roissy-cdg", "taxi-gares-paris", "taxi-la-defense-bezons"],
    magSlug: "taxi-pmr-paris-fauteuil-roulant",
  },

  // ───────────────────────────── 6. Disneyland ─────────────────────────────
  {
    slug: "taxi-disneyland-paris",
    menuLabel: "Disneyland Paris",
    title: "Taxi van 7 places Disneyland Paris en famille | Seven Taxi",
    description:
      "Taxi van 7 places pour Disneyland Paris depuis Paris, Roissy-CDG, Orly ou le Val-d'Oise : famille, poussettes, bagages, accès fauteuil. Devis gratuit.",
    h1: "Taxi van 7 places pour Disneyland Paris",
    kicker: "Transfert famille vers Marne-la-Vallée",
    intro:
      "Rejoindre Disneyland Paris en famille, avec des enfants, des valises et une poussette, est bien plus simple dans un seul véhicule. Seven Taxi vous conduit à Marne-la-Vallée en van 7 places depuis Paris, les aéroports ou le Val-d'Oise, et vous ramène à l'heure qui vous convient, même après le spectacle du soir.",
    image: "/images/mag/famille-resort.jpg",
    imageAlt: "Famille arrivant dans un complexe de vacances",
    highlights: [
      ["Toute la famille ensemble", "Jusqu'à 7 passagers assis (hors chauffeur) dans un seul van."],
      ["Poussettes et valises", "Un espace généreux pour les bagages d'un séjour au parc."],
      ["Direct depuis l'aéroport", "Roissy-CDG ou Orly → hôtels de Disneyland Paris, avec suivi de vol."],
      ["Devis gratuit", "Prix estimé à la réservation, au taximètre selon le tarif réglementé."],
    ],
    sections: [
      {
        title: "Disneyland Paris en taxi van : le confort d'un trajet direct",
        paragraphs: [
          "Disneyland Paris se trouve à Marne-la-Vallée, en Seine-et-Marne, à une quarantaine de kilomètres à l'est de Paris. Le RER A et les navettes y mènent, mais avec des enfants fatigués, une poussette et des valises pour plusieurs nuits, chaque correspondance compte.",
          "Le van Seven Taxi vous prend en charge à votre adresse, à votre hôtel parisien ou à l'aéroport, et vous dépose directement à votre hôtel ou à l'entrée des parcs. Toute la famille voyage ensemble, dans un véhicule électrique silencieux et climatisé en multizone.",
        ],
      },
      {
        title: "Les trajets les plus demandés",
        list: [
          "Roissy-CDG → hôtels de Disneyland Paris, dès l'atterrissage",
          "Orly → Disneyland Paris",
          "Paris (hôtel ou domicile) ↔ Disneyland Paris pour une journée",
          "Val-d'Oise et Hauts-de-Seine ↔ Disneyland Paris",
          "Disneyland Paris → gares parisiennes ou aéroports à la fin du séjour",
        ],
      },
      {
        title: "Pensé pour les familles",
        paragraphs: [
          "Un séjour à Disneyland Paris, c'est souvent une grande famille ou plusieurs familles réunies. Un taxi classique ne prend en principe que quatre passagers : avec le van, jusqu'à 7 personnes voyagent ensemble, ce qui évite de réserver deux voitures.",
          "Les sièges enfants sont disponibles sur demande, à préciser à la réservation avec l'âge des enfants. Signalez aussi le nombre de poussettes et de valises : l'espace bagages est généreux, mais nous préférons tout prévoir.",
          "Un membre de la famille se déplace en fauteuil roulant ? Le van est TPMR, avec rampe arrière et ancrage homologué 4 points, pour 1 passager en fauteuil et jusqu'à 5 accompagnants.",
        ],
      },
      {
        title: "Tarif d'un taxi pour Disneyland Paris",
        paragraphs: [
          "Les forfaits taxi réglementés ne concernent que les trajets entre Paris intra-muros et les aéroports de Roissy-CDG et d'Orly. Pour Disneyland Paris, la course est au taximètre : nous vous donnons une estimation gratuite au moment de la réservation, selon votre point de départ.",
          "À partir du 5e passager, un supplément de {{extraPassenger}} par personne s'applique. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
        ],
      },
      {
        title: "Réserver votre transfert",
        paragraphs: [
          "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp. Pour une arrivée en avion, indiquez votre numéro de vol : la prise en charge suit l'heure réelle d'atterrissage. Pour le retour, convenez d'une heure de rendez-vous à votre hôtel.",
          "Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou à l'avance par lien de paiement en ligne.",
        ],
      },
    ],
    faq: [
      ["Combien coûte un taxi de Paris à Disneyland ?", "La course est au taximètre, selon le tarif réglementé. Nous vous communiquons une estimation gratuite à la réservation, selon votre adresse de départ et le nombre de passagers."],
      ["Peut-on aller de Roissy-CDG à Disneyland Paris en taxi 7 places ?", "Oui. Le van vous prend en charge au terminal, en suivant votre vol, et vous dépose directement à votre hôtel de Disneyland Paris."],
      ["Le taxi pour Disneyland peut-il transporter une poussette ?", "Oui. Le van dispose d'un espace bagages généreux ; indiquez le nombre de poussettes et de valises à la réservation."],
      ["Avez-vous des sièges enfants pour aller à Disneyland ?", "Oui, sur demande, à préciser à la réservation avec l'âge et le nombre d'enfants."],
      ["Peut-on réserver le retour de Disneyland le soir ?", "Oui, sur réservation. Le service fonctionne 24h/24 et 7j/7 : convenez d'une heure de prise en charge à votre hôtel ou à l'entrée des parcs."],
      ["Un taxi accessible en fauteuil roulant peut-il aller à Disneyland ?", "Oui. Le van TPMR accueille 1 passager en fauteuil roulant, manuel ou électrique, et jusqu'à 5 accompagnants."],
      ["Le forfait aéroport s'applique-t-il pour Disneyland ?", "Non. Les forfaits ne concernent que Paris intra-muros ↔ Roissy-CDG ou Orly. Pour Disneyland, la course est au compteur, avec une estimation gratuite."],
    ],
    related: ["taxi-aeroport-roissy-cdg", "taxi-versailles", "taxi-aeroport-orly"],
    magSlug: "disneyland-paris-en-taxi-van",
  },

  // ───────────────────────────── 7. Versailles ─────────────────────────────
  {
    slug: "taxi-versailles",
    menuLabel: "Château de Versailles",
    title: "Taxi van 7 places Paris ↔ Versailles en groupe | Seven Taxi",
    description:
      "Taxi van 7 places pour le château de Versailles depuis Paris, La Défense, Orly ou Roissy : groupe, famille, accès fauteuil roulant. Estimation gratuite.",
    h1: "Taxi van 7 places Paris ↔ Versailles",
    kicker: "Visite du château de Versailles",
    intro:
      "Une journée au château de Versailles se prépare, surtout à plusieurs. Seven Taxi vous y conduit en van 7 places depuis Paris, La Défense ou les aéroports, vous dépose au plus près du château et vient vous rechercher à l'heure convenue, pour profiter pleinement de la visite et des jardins.",
    image: "/images/mag/versailles-jardins.jpg",
    imageAlt: "Jardins à la française du château de Versailles",
    highlights: [
      ["Trajet direct", "De votre hôtel ou domicile jusqu'à Versailles, sans correspondance."],
      ["Groupes et familles", "Jusqu'à 7 passagers assis (hors chauffeur) dans un seul véhicule."],
      ["Accessible PMR", "Rampe arrière et ancrage homologué pour un visiteur en fauteuil roulant."],
      ["Retour à l'heure choisie", "Prise en charge au retour à l'horaire convenu à la réservation."],
    ],
    sections: [
      {
        title: "Versailles depuis Paris : pourquoi le taxi van ?",
        paragraphs: [
          "Versailles se trouve dans les Yvelines, à une vingtaine de kilomètres à l'ouest de Paris. Le RER C et les trains de banlieue y mènent, mais il faut ensuite marcher jusqu'au château, et la visite elle-même — les appartements, la galerie des Glaces, les jardins, le domaine de Trianon — représente déjà beaucoup de pas.",
          "Avec le van Seven Taxi, le groupe part de votre adresse et arrive ensemble à Versailles, reposé. Les enfants, les seniors ou les visiteurs à mobilité réduite économisent leur énergie pour la visite plutôt que pour le trajet.",
        ],
      },
      {
        title: "Une journée organisée simplement",
        list: [
          "Départ de votre hôtel ou domicile à Paris, La Défense ou dans le Val-d'Oise",
          "Dépose au plus près de l'entrée du château, selon les conditions de circulation",
          "Visite libre du château et des jardins à votre rythme",
          "Retour à l'heure convenue, vers votre hôtel, une gare ou un aéroport",
        ],
        paragraphs: [
          "Pensez à réserver vos billets d'entrée et à vérifier les horaires d'ouverture directement auprès du château de Versailles, sur son site officiel.",
        ],
      },
      {
        title: "Versailles en fauteuil roulant",
        paragraphs: [
          "Le van est un taxi TPMR : un visiteur en fauteuil roulant, manuel ou électrique, monte par la rampe arrière, sur un plancher surbaissé, et voyage fixé par un ancrage homologué 4 points, avec une ceinture dédiée. Jusqu'à 5 accompagnants l'accompagnent dans le même véhicule.",
          "Précisez-le à la réservation, ainsi que tout matériel à emporter : l'espace intérieur est généreux.",
        ],
      },
      {
        title: "Tarif d'un taxi pour Versailles",
        paragraphs: [
          "Versailles étant hors de Paris intra-muros, aucun forfait aéroport ne s'applique : la course est au taximètre, selon le tarif taxi réglementé. Nous vous communiquons une estimation gratuite au moment de la réservation, selon votre point de départ.",
          "À partir du 5e passager, un supplément de {{extraPassenger}} par personne s'applique. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
        ],
      },
      {
        title: "Réserver votre taxi pour Versailles",
        paragraphs: [
          "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp, en précisant l'heure de départ souhaitée, l'heure de retour et le nombre de passagers. Sièges enfants sur demande, à préciser à la réservation.",
          "Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou à l'avance par lien de paiement en ligne.",
        ],
      },
    ],
    faq: [
      ["Combien coûte un taxi de Paris à Versailles ?", "La course est au taximètre, selon le tarif taxi réglementé. Une estimation gratuite vous est donnée à la réservation, selon votre adresse de départ."],
      ["Peut-on aller au château de Versailles en taxi à 7 ?", "Oui. Le van Seven Taxi transporte jusqu'à 7 passagers (hors chauffeur), idéal pour une famille ou un petit groupe."],
      ["Le taxi peut-il venir nous rechercher après la visite de Versailles ?", "Oui, sur réservation. Convenez d'une heure de retour : le chauffeur vous reprend à l'endroit prévu."],
      ["Peut-on aller directement d'Orly ou de Roissy à Versailles ?", "Oui. Le trajet aéroport ↔ Versailles est au compteur, avec suivi de votre vol et une estimation gratuite à la réservation."],
      ["Un taxi accessible en fauteuil roulant pour Versailles, c'est possible ?", "Oui. Le van TPMR accueille 1 passager en fauteuil roulant et jusqu'à 5 accompagnants, avec rampe arrière et ancrage homologué 4 points."],
      ["Peut-on combiner Versailles et une autre étape dans la même journée ?", "Oui. Le chauffeur peut vous déposer à Versailles puis vous conduire vers votre hôtel, une gare, un aéroport ou une autre adresse ; précisez votre programme à la réservation pour obtenir une estimation."],
      ["Le taxi achète-t-il les billets du château ?", "Non. Les billets et les horaires sont à consulter et réserver directement sur le site officiel du château de Versailles."],
    ],
    related: ["taxi-disneyland-paris", "taxi-aeroport-orly", "taxi-pmr-fauteuil-roulant"],
    magSlug: "versailles-depuis-paris",
  },

  // ───────────────────────────── 8. La Défense / Bezons / Val-d'Oise ─────────────────────────────
  {
    slug: "taxi-la-defense-bezons",
    menuLabel: "La Défense & Val-d'Oise",
    title: "Taxi van 7 places La Défense, Bezons, Val-d'Oise | Seven Taxi",
    description:
      "Taxi van 7 places à La Défense, Bezons, Ermont, Argenteuil et dans le Val-d'Oise : aéroports, gares, rendez-vous d'affaires, accès PMR. Réservez en ligne.",
    h1: "Taxi van 7 places à La Défense, Bezons et dans le Val-d'Oise",
    kicker: "Taxi local Hauts-de-Seine & Val-d'Oise",
    intro:
      "Basé à Ermont, dans le Val-d'Oise, Seven Taxi intervient au quotidien entre La Défense, Bezons, Argenteuil et tout le nord-ouest parisien. Un van électrique de 7 places pour vos trajets professionnels, vos départs en aéroport, vos rendez-vous médicaux ou vos sorties en groupe.",
    image: "/images/mag/la-defense.jpg",
    imageAlt: "Tours du quartier d'affaires de La Défense",
    highlights: [
      ["Ancrage local", "Basés à Ermont, au cœur du Val-d'Oise, proches de La Défense par Bezons."],
      ["Aéroports et gares", "Départs vers Roissy-CDG, Orly, Beauvais et les gares parisiennes."],
      ["Déplacements pros", "Équipes, clients et délégations transportés ensemble, facture détaillée."],
      ["Accessible PMR", "Van TPMR pour un passager en fauteuil roulant et ses accompagnants."],
    ],
    sections: [
      {
        title: "La Défense : vos déplacements d'affaires en groupe",
        paragraphs: [
          "Premier quartier d'affaires d'Île-de-France, La Défense s'étend sur Puteaux, Courbevoie et Nanterre. On y reçoit des clients, des partenaires et des équipes venues de loin, souvent avec des horaires serrés et des valises.",
          "Le van Seven Taxi transporte jusqu'à 7 passagers assis (hors chauffeur) : une équipe ou une délégation voyage ensemble, de l'aéroport à la tour, ou d'un rendez-vous à l'autre. Le véhicule, noir aux vitres teintées et 100 % électrique, est silencieux et discret, idéal pour échanger pendant le trajet.",
          "Une facture détaillée est fournie pour chaque course, et une facturation mensuelle est possible pour les entreprises.",
        ],
      },
      {
        title: "Bezons, Ermont, Argenteuil : votre taxi dans le Val-d'Oise",
        paragraphs: [
          "Bezons, reliée à La Défense par le pont de Bezons et le tramway T2, fait le lien entre le quartier d'affaires et le Val-d'Oise. Seven Taxi y intervient au quotidien, ainsi que dans les communes voisines.",
        ],
        list: [
          "Bezons, Argenteuil, Cormeilles-en-Parisis, Sartrouville et environs",
          "Ermont, Eaubonne, Saint-Gratien, Sannois, Franconville",
          "Enghien-les-Bains, Montmorency, Taverny et la vallée de Montmorency",
          "Cergy-Pontoise et le reste du Val-d'Oise sur réservation",
        ],
      },
      {
        title: "Aéroports et gares depuis La Défense et le Val-d'Oise",
        paragraphs: [
          "Depuis La Défense ou le Val-d'Oise, les trajets vers Roissy-CDG, Orly ou les gares parisiennes se font au taximètre, selon le tarif réglementé : les forfaits aéroport ne concernent que Paris intra-muros. Nous vous communiquons une estimation gratuite à la réservation. Pour Beauvais, le prix est établi sur devis.",
          "Avec votre numéro de vol ou de train, l'heure de prise en charge au retour s'adapte à votre arrivée réelle. À partir du 5e passager, un supplément de {{extraPassenger}} par personne s'applique ; une majoration de réservation de {{bookingFee}} peut s'appliquer.",
        ],
      },
      {
        title: "Trajets du quotidien et rendez-vous médicaux",
        paragraphs: [
          "Au-delà des aéroports, le van est sollicité pour des trajets locaux : rendez-vous médicaux, hôpitaux et cliniques, sorties en famille, événements. Le véhicule est TPMR : un passager en fauteuil roulant, manuel ou électrique, monte par la rampe arrière et voyage avec jusqu'à 5 accompagnants.",
        ],
      },
      {
        title: "Réserver votre taxi",
        paragraphs: [
          "Réservez via le formulaire en ligne, au 07 64 32 64 32 ou sur WhatsApp. Paiement à bord par carte bancaire, sans contact, Apple Pay ou espèces, ou par lien de paiement en ligne. Sièges enfants sur demande, à préciser à la réservation.",
        ],
      },
    ],
    faq: [
      ["Peut-on réserver un taxi 7 places à La Défense ?", "Oui. Seven Taxi intervient à La Défense (Puteaux, Courbevoie, Nanterre) en van 7 places, pour vos équipes, clients ou proches."],
      ["Combien coûte un taxi de La Défense à Roissy-CDG ?", "La Défense étant hors de Paris intra-muros, le forfait ne s'applique pas : la course est au taximètre, avec une estimation gratuite à la réservation."],
      ["Y a-t-il un taxi à Bezons pour aller à l'aéroport ?", "Oui. Nous assurons les trajets de Bezons et de tout le Val-d'Oise vers Roissy-CDG, Orly et, sur devis, Beauvais."],
      ["Où est basé Seven Taxi ?", "À Ermont, dans le Val-d'Oise. Nous intervenons dans le Val-d'Oise, les Hauts-de-Seine, à La Défense et à Paris."],
      ["Proposez-vous une facture pour les déplacements professionnels ?", "Oui. Une facture détaillée est fournie, et une facturation mensuelle est possible pour les entreprises."],
      ["Un taxi PMR est-il disponible à Argenteuil ou Ermont ?", "Oui. Le van TPMR accueille 1 passager en fauteuil roulant, manuel ou électrique, et jusqu'à 5 accompagnants."],
      ["Peut-on transporter une équipe de La Défense vers un séminaire en Île-de-France ?", "Oui. Jusqu'à 7 collaborateurs voyagent ensemble dans le van avec leurs bagages ; la course est au taximètre, avec une estimation gratuite à la réservation."],
      ["Peut-on réserver un taxi la nuit dans le Val-d'Oise ?", "Oui, sur réservation : le service fonctionne 24h/24 et 7j/7."],
    ],
    related: ["taxi-entreprises-hotels", "taxi-aeroport-roissy-cdg", "taxi-pmr-fauteuil-roulant"],
    magSlug: "la-defense-bezons-transport-groupe",
  },

  // ───────────────────────────── 9. Entreprises & hôtels ─────────────────────────────
  {
    slug: "taxi-entreprises-hotels",
    menuLabel: "Entreprises & hôtels",
    title: "Taxi van 7 places entreprises et hôtels Paris | Seven Taxi",
    description:
      "Taxi van 7 places pour entreprises et hôtels : séminaires, délégations, clients d'hôtel, mise à disposition, facture détaillée et facturation mensuelle.",
    h1: "Taxi van 7 places pour les entreprises et les hôtels",
    kicker: "Partenariats professionnels",
    intro:
      "Séminaires, délégations, clients à accueillir à l'aéroport ou voyageurs d'hôtel à transférer : Seven Taxi met à votre disposition un van électrique de 7 places, élégant et discret, avec facture détaillée et facturation mensuelle possible. Une seule réservation pour transporter tout un groupe.",
    image: "/images/mag/equipe-affaires.jpg",
    imageAlt: "Équipe de professionnels en déplacement d'affaires",
    highlights: [
      ["Facture détaillée", "Chaque course est facturée en détail ; facturation mensuelle possible."],
      ["Accueil pancarte", "Vos clients et invités accueillis avec une pancarte nominative, sur demande."],
      ["Mise à disposition", "Le van et son chauffeur réservés à l'heure pour une journée chargée."],
      ["Image soignée", "Van noir aux vitres teintées, 100 % électrique, silencieux et climatisé."],
    ],
    sections: [
      {
        title: "Pour les entreprises : séminaires, délégations, rendez-vous",
        paragraphs: [
          "Transporter une équipe ou une délégation dans plusieurs voitures complique tout : horaires qui se décalent, participants qui arrivent séparément, notes de frais multipliées. Le van Seven Taxi accueille jusqu'à 7 passagers assis (hors chauffeur) avec leurs bagages : le groupe arrive ensemble et à l'heure.",
          "Le véhicule est un Peugeot e-Expert 100 % électrique, noir, aux vitres teintées, avec climatisation multizone. Silencieux et sans vibration, il permet de préparer une réunion ou d'échanger en toute discrétion pendant le trajet.",
        ],
        list: [
          "Transferts aéroport et gare pour vos collaborateurs et invités",
          "Séminaires, conventions et événements d'entreprise",
          "Délégations et visiteurs étrangers, avec accueil pancarte sur demande",
          "Rendez-vous clients à La Défense, à Paris et en Île-de-France",
        ],
      },
      {
        title: "Pour les hôtels : un partenaire pour vos clients",
        paragraphs: [
          "Les réceptions d'hôtel reçoivent régulièrement des demandes de transfert pour des familles nombreuses, des groupes ou des clients avec beaucoup de bagages. Seven Taxi propose aux hôtels partenaires une réservation prioritaire pour leurs clients, vers les aéroports, les gares, Disneyland Paris ou Versailles.",
          "Le van TPMR permet aussi de répondre aux demandes des clients à mobilité réduite : 1 passager en fauteuil roulant, manuel ou électrique, et jusqu'à 5 accompagnants, grâce à la rampe arrière et à l'ancrage homologué 4 points.",
        ],
      },
      {
        title: "Mise à disposition à l'heure",
        paragraphs: [
          "Pour une journée de rendez-vous, une visite de site ou un programme chargé, le van et son chauffeur peuvent être mis à disposition à l'heure. Vous enchaînez les étapes sans attendre un nouveau véhicule entre chaque rendez-vous.",
          "Le tarif d'une mise à disposition est établi sur devis, selon la durée et le programme prévus.",
        ],
      },
      {
        title: "Facturation et paiement",
        paragraphs: [
          "Chaque course donne lieu à une facture détaillée, utile pour la comptabilité et les notes de frais. Pour les entreprises et hôtels partenaires, une facturation mensuelle est possible.",
          "Les forfaits réglementés s'appliquent entre Paris intra-muros et Roissy-CDG ({{cdgRiveDroite}} rive droite, {{cdgRiveGauche}} rive gauche) ou Orly ({{orlyRiveDroite}} rive droite, {{orlyRiveGauche}} rive gauche), avec {{extraPassenger}} par passager à partir du 5e. Les autres trajets sont au taximètre, avec une estimation gratuite. Une majoration de réservation de {{bookingFee}} peut s'appliquer.",
          "Le paiement à bord se fait par carte bancaire, sans contact, Apple Pay ou espèces ; un lien de paiement en ligne peut aussi être envoyé à l'avance.",
        ],
      },
      {
        title: "Mettre en place un partenariat",
        paragraphs: [
          "Contactez-nous au 07 64 32 64 32, sur WhatsApp ou via le formulaire de réservation pour présenter vos besoins : volume de trajets, types de destinations, modalités de facturation. Nous définissons ensemble une organisation simple pour vos équipes ou votre réception.",
        ],
      },
    ],
    faq: [
      ["Proposez-vous la facturation mensuelle pour les entreprises ?", "Oui. Pour les entreprises et hôtels partenaires, une facturation mensuelle est possible, avec une facture détaillée pour chaque course."],
      ["Peut-on réserver un taxi 7 places pour un séminaire ?", "Oui. Le van transporte jusqu'à 7 passagers (hors chauffeur) avec leurs bagages, pour vos transferts de séminaire ou d'événement."],
      ["Un hôtel peut-il réserver un taxi van pour ses clients ?", "Oui. Les hôtels partenaires bénéficient d'une réservation prioritaire pour leurs clients, vers les aéroports, les gares ou les sites touristiques."],
      ["Proposez-vous une mise à disposition de chauffeur à l'heure ?", "Oui. Le van et son chauffeur peuvent être mis à disposition à l'heure, sur devis selon la durée et le programme."],
      ["Le chauffeur peut-il accueillir nos invités avec une pancarte ?", "Oui, sur demande : vos invités sont accueillis à l'aéroport ou à la gare avec une pancarte nominative."],
      ["Le taxi suit-il les vols de nos collaborateurs ?", "Oui. Avec le numéro de vol ou de train, la prise en charge s'adapte à l'heure réelle d'arrivée."],
      ["Quels moyens de paiement acceptez-vous ?", "Carte bancaire, sans contact, Apple Pay ou espèces à bord, lien de paiement en ligne, et facturation mensuelle pour les partenaires."],
    ],
    related: ["taxi-la-defense-bezons", "taxi-aeroport-roissy-cdg", "taxi-gares-paris"],
  },
];
