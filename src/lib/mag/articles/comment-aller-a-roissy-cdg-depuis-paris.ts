import type { MagArticle } from "../types";
import { PARIS_AEROPORT, IDFM, RATP, PREFECTURE, OT_PARIS } from "../links";

const IDFM_TARIFS_2026 = {
  label: "Île-de-France Mobilités — Tarifs 2026",
  href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026",
  note: "prix officiels des tickets et forfaits en vigueur",
};
const IDFM_TICKET_AEROPORTS = {
  label: "Île-de-France Mobilités — Ticket Paris Région ↔ Aéroports",
  href: "https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/ticket-paris-region-aeroports",
  note: "billet aéroport valable sur le RER B vers Roissy",
};
const IDFM_FIN_ROISSYBUS = {
  label: "Île-de-France Mobilités — Fin du RoissyBus et alternatives",
  href: "https://www.iledefrance-mobilites.fr/actualites/fin-roissy-bus",
  note: "annonce officielle de l'arrêt au 1er mars 2026",
};
const IDFM_9517 = {
  label: "Île-de-France Mobilités — Lancement de la ligne Express 9517",
  href: "https://www.iledefrance-mobilites.fr/en/actualites/locales/detail/lancement9517",
  note: "Argenteuil – Saint-Denis Pleyel – Roissypôle",
};
const RATP_BILLET_AEROPORT = {
  label: "RATP — Billet aéroport",
  href: "https://www.ratp.fr/titres-et-tarifs/billet-aeroport",
  note: "achat et validation du billet vers Roissy et Orly",
};
const RATP_TRAVAUX_RERB = {
  label: "RATP — Travaux du RER B",
  href: "https://www.ratp.fr/rer-b-travaux",
  note: "fermetures programmées, soirées et week-ends",
};
const RATP_NOCTILIEN = {
  label: "RATP — Les bus de nuit Noctilien",
  href: "https://www.ratp.fr/en/visiting-paris/noctiliens",
  note: "réseau de nuit, dont N140 et N143",
};
const CDG_EXPRESS = {
  label: "CDG Express (site officiel)",
  href: "https://cdgexpress.com",
  note: "date de mise en service et informations voyageurs",
};
const TRANSILIEN_AEROPORTS = {
  label: "Transilien SNCF — Les aéroports de Paris",
  href: "https://www.transilien.com/en/page-deplacements/paris-airports",
  note: "RER B et bus de nuit vers les aéroports",
};
const SNCF_CONNECT = {
  label: "SNCF Connect",
  href: "https://www.sncf-connect.com",
  note: "horaires et billets TGV depuis Aéroport CDG 2 TGV",
};
const SERVICE_PUBLIC_TAXIS = {
  label: "Service-Public.fr — Tarifs des taxis",
  href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349",
  note: "forfaits aéroports, affichage, obligations",
};
const PARIS_JE_TAIME_CDG = {
  label: "Paris je t'aime — Se rendre à Paris depuis Roissy-CDG",
  href: "https://parisjetaime.com/paris-pratique/se-rendre-a-paris/depuis-l-aeroport-paris-charles-de-gaulle",
  note: "conseils de l'Office de Tourisme",
};

export const article: MagArticle = {
  slug: "comment-aller-a-roissy-cdg-depuis-paris",
  category: "Aéroports",
  title: "Comment aller à Roissy-CDG depuis Paris (et retour) : RER B, bus, CDG Express, taxi, VTC",
  description:
    "Paris ↔ Roissy-CDG en 2026 : RER B et billet aéroport à 14 €, fin du RoissyBus, bus 9517, Noctilien, CDG Express, taxi au forfait, VTC. Prix, temps, comparatif.",
  intro:
    "Roissy-Charles de Gaulle est le premier aéroport de France et l'un des plus grands d'Europe, à environ 25 kilomètres au nord-est de Paris. Pour s'y rendre ou en revenir, le choix ne manque pas, mais il a beaucoup changé ces derniers mois : le RoissyBus au départ d'Opéra a cessé de circuler le 1er mars 2026, une nouvelle ligne express de bus (9517) a été créée, le billet aéroport du RER B est passé à un prix unique, et le CDG Express, annoncé depuis des années, n'est toujours pas en service en décembre 2026. Ce guide fait le point, transport par transport, sur ce qui existe réellement aujourd'hui : RER B, bus de jour et de nuit, train express à venir, TGV, taxi au forfait et VTC. Pour chacun, vous trouverez le prix 2026, le temps de trajet réaliste, les horaires, les pièges à éviter et les situations où il est le plus adapté — seul avec un sac à dos, en famille avec cinq valises, en fauteuil roulant ou pour un vol à 6 h du matin. Les tarifs et horaires cités proviennent des sources officielles consultées en décembre 2026 ; ils peuvent évoluer, et chaque section renvoie vers la page officielle à vérifier avant de partir.",
  image: "/images/mag/guide-roissy-quai.jpg",
  imageAlt: "Quai de gare souterraine d'aéroport avec un train à deux niveaux",
  readingMinutes: 27,
  publishedAt: "2026-12-09",
  keywords: [
    "comment aller à Roissy depuis Paris",
    "aller à l'aéroport CDG depuis Paris",
    "Paris Roissy CDG transport",
    "RER B Roissy prix 2026",
    "billet aéroport RER B 14 euros",
    "ticket Paris Région Aéroports",
    "Roissybus supprimé",
    "alternative Roissybus Opéra",
    "bus 9517 Roissy",
    "bus 350 351 Roissy",
    "Noctilien N140 N143 Roissy",
    "CDG Express date mise en service",
    "taxi Roissy Paris forfait 2026",
    "forfait taxi CDG rive droite rive gauche",
    "station taxi aéroport Charles de Gaulle",
    "faux taxis Roissy arnaque",
    "dernier RER B Roissy",
    "Roissy CDG Paris de nuit",
    "CDGVAL terminaux",
    "Roissy Paris temps de trajet heure de pointe",
  ],
  essentials: [
    "Le RER B reste le moyen le plus économique et le plus rapide hors bouchons : environ 30 à 40 minutes depuis Gare du Nord, avec le ticket Paris Région ↔ Aéroports à 14 € (7 € en tarif réduit) en 2026. Le ticket métro-train-RER à 2,55 € ne suffit pas.",
    "Les forfaits Navigo Semaine, Mois et Annuel, ainsi que le Paris Visite zones 1-5, couvrent le trajet vers l'aéroport ; le Navigo Jour, lui, ne le couvre pas.",
    "Le RoissyBus (départ Opéra) a définitivement cessé de circuler le 1er mars 2026. Les bus 350 et 351 continuent, désormais exploités par Transdev, et la ligne Express 9517 relie Argenteuil et Saint-Denis Pleyel à Roissypôle.",
    "Le CDG Express n'est pas en service en décembre 2026 : sa mise en service est annoncée pour le 28 mars 2027, depuis la gare de l'Est.",
    "La nuit, quand le RER B ne circule plus, les bus Noctilien N140 et N143 partent de Gare de l'Est vers l'aéroport.",
    "En taxi, le trajet entre Roissy-CDG et Paris intra-muros est au forfait réglementé : {{cdgRiveDroite}} pour la rive droite, {{cdgRiveGauche}} pour la rive gauche, quel que soit le trafic. Ne suivez jamais un « chauffeur » qui vous aborde dans l'aérogare.",
    "Le RER B subit régulièrement des travaux en soirée et le week-end : consultez l'info travaux avant chaque déplacement, surtout pour un vol tôt le matin ou tard le soir.",
  ],
  sections: [
    {
      title: "Roissy-CDG en bref : un aéroport, trois terminaux, deux gares",
      paragraphs: [
        "L'aéroport Paris-Charles de Gaulle s'étend sur plusieurs communes du Val-d'Oise et de Seine-et-Marne, à environ 25 kilomètres au nord-est du centre de Paris. On le désigne indifféremment par « Roissy », « CDG » ou « Roissy-Charles de Gaulle ». C'est un aéroport très étendu : entre le terminal 1 et le terminal 2G, il y a plusieurs kilomètres, et l'on ne passe pas de l'un à l'autre à pied. Avant de choisir votre moyen de transport, la première question à vous poser est donc : à quel terminal arrive ou part mon vol ?",
        "Cette information figure sur votre billet ou votre carte d'embarquement, et sur le site Paris Aéroport du gestionnaire (Groupe ADP). Une même compagnie peut changer de terminal, et certains vols d'une compagnie peuvent partir d'un hall différent des autres : vérifiez-la la veille du départ.",
        "Côté transports, l'aéroport dispose de deux gares ferroviaires. La gare « Aéroport Charles de Gaulle 1 » se trouve sous le pôle Roissypôle, à proximité du terminal 3, et sert de point d'accès au terminal 1 grâce à la navette automatique CDGVAL. La gare « Aéroport Charles de Gaulle 2 TGV » se trouve au cœur du terminal 2, entre les halls 2C-2D et 2E-2F ; elle accueille à la fois le RER B (dont c'est le terminus) et les TGV.",
      ],
      list: [
        "Terminal 1 : le bâtiment circulaire historique, accessible par le CDGVAL depuis la gare Aéroport CDG 1.",
        "Terminal 2 : un ensemble de halls nommés 2A, 2B, 2C, 2D, 2E, 2F et 2G, desservis par la gare Aéroport CDG 2 TGV ; le 2G, plus excentré, est relié au reste du terminal 2 par une navette bus gratuite.",
        "Terminal 3 : un terminal plus simple, utilisé surtout par des vols charters et certaines compagnies à bas coût, accessible à pied depuis Roissypôle et la gare Aéroport CDG 1.",
        "Roissypôle : le pôle de bureaux, d'hôtels et la gare routière, où arrivent notamment les bus 350, 351 et 9517.",
      ],
      links: [PARIS_AEROPORT, PARIS_JE_TAIME_CDG],
    },
    {
      title: "Se repérer entre les terminaux : CDGVAL et navettes",
      paragraphs: [
        "Le CDGVAL est un petit métro automatique, gratuit, qui circule en zone publique (avant les contrôles de sûreté). Il relie le terminal 1, le pôle Roissypôle avec la gare Aéroport CDG 1 et le terminal 3, les parkings PR et PX, et la gare Aéroport CDG 2 TGV au cœur du terminal 2. En journée, les rames passent environ toutes les 4 minutes. Le service s'interrompt au cœur de la nuit (approximativement entre 1 h et 4 h) et une navette bus de substitution prend le relais : vérifiez les horaires exacts sur le site Paris Aéroport si vous arrivez à ces heures-là.",
        "En pratique, si vous venez de Paris en RER B, la règle est simple : descendez à « Aéroport CDG 1 » pour les terminaux 1 et 3, et restez jusqu'au terminus « Aéroport CDG 2 TGV » pour tous les halls du terminal 2. Si vous vous trompez, le CDGVAL vous permet de corriger le trajet en quelques minutes, sans ticket supplémentaire.",
      ],
      table: {
        caption: "Quelle gare, quel accès selon votre terminal",
        head: ["Terminal", "Gare RER B la plus proche", "Accès depuis la gare", "Remarque"],
        rows: [
          ["Terminal 1", "Aéroport CDG 1", "CDGVAL (gratuit), quelques minutes", "Ne descendez pas au terminus CDG 2"],
          ["Terminal 3", "Aéroport CDG 1", "À pied via Roissypôle", "Terminal compact, moins de services"],
          ["Terminaux 2A à 2F", "Aéroport CDG 2 TGV", "À pied, de quelques minutes à un bon quart d'heure selon le hall", "Suivre la signalétique « Terminal 2 »"],
          ["Terminal 2G", "Aéroport CDG 2 TGV", "Navette bus gratuite depuis le terminal 2", "Prévoir un temps supplémentaire"],
        ],
      },
      tips: [
        "Les distances à l'intérieur du terminal 2 sont importantes : entre la gare et le hall 2A ou 2G, comptez une marge de 15 à 20 minutes avec des bagages, surtout en groupe.",
        "Le CDGVAL est gratuit et circule avant les contrôles : inutile de valider un titre de transport pour changer de terminal.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Le RER B : la solution de référence entre Paris et Roissy",
      paragraphs: [
        "Le RER B traverse Paris du nord au sud et dessert notamment, dans la capitale, Gare du Nord, Châtelet-Les Halles, Saint-Michel Notre-Dame, Luxembourg, Port-Royal, Denfert-Rochereau et Cité Universitaire. Au nord, sa branche principale mène directement à l'aéroport, avec deux arrêts : Aéroport CDG 1, puis le terminus Aéroport CDG 2 TGV. C'est, depuis la fin du RoissyBus, le moyen de transport en commun le plus direct depuis le centre de Paris.",
        "Le trajet dure environ 30 à 40 minutes depuis Gare du Nord et 40 à 50 minutes depuis Châtelet-Les Halles, selon les arrêts marqués par le train. Les correspondances sont nombreuses : métro 4 et 5 et RER D à Gare du Nord, métro 1, 4, 7, 11, 14 et RER A et D à Châtelet-Les Halles, métro 4 et RER C à Saint-Michel, métro 4 et 6 à Denfert-Rochereau. Depuis la rive gauche, on peut donc rejoindre le RER B sans changer plusieurs fois.",
        "Le RER B est aussi la ligne la plus fréquentée de la région après le RER A, et ses rames partagent la ligne avec des voyageurs du quotidien. Aux heures de pointe, les trains peuvent être bondés dans Paris et en Seine-Saint-Denis : avec de grosses valises, mieux vaut éviter les créneaux de 7 h 30 à 9 h 30 et de 17 h à 19 h 30 lorsque c'est possible.",
      ],
      list: [
        "Avantages : prix modéré, temps de trajet prévisible hors incidents, aucun embouteillage, nombreux points d'accès dans Paris.",
        "Limites : escaliers et couloirs dans certaines stations de correspondance (Châtelet-Les Halles est vaste), affluence aux heures de pointe, incidents et travaux fréquents.",
        "Pour qui : voyageurs seuls ou en couple, bagages raisonnables, hôtel ou domicile proche d'une station du RER B ou d'une correspondance simple.",
        "À éviter si : vous voyagez à plusieurs avec beaucoup de valises, avec de jeunes enfants et une poussette aux heures de pointe, ou très tôt le matin un jour de travaux.",
      ],
      tips: [
        "Montez de préférence dans les premières ou dernières voitures, souvent un peu moins chargées, et placez vos valises de manière à ne pas bloquer les portes.",
        "Gardez un œil sur vos affaires : comme dans tous les transports très fréquentés, le RER B vers l'aéroport attire des pickpockets, en particulier autour de Gare du Nord.",
      ],
      links: [RATP, TRANSILIEN_AEROPORTS],
    },
    {
      title: "Quel billet pour le RER B vers Roissy en 2026 ?",
      paragraphs: [
        "C'est la question qui piège le plus de voyageurs. Depuis la réforme tarifaire d'Île-de-France Mobilités, le prix d'un trajet vers l'aéroport ne dépend plus de la gare de départ : il existe un billet spécifique, appelé ticket « Paris Région ↔ Aéroports » (souvent appelé simplement « billet aéroport »), au prix unique de 14 € en 2026 (7 € en tarif réduit). Il permet d'aller de n'importe quelle gare ou station d'Île-de-France jusqu'à l'aéroport, correspondances métro et RER comprises, et inversement.",
        "Le ticket métro-train-RER classique, à 2,55 € en 2026, n'est pas valable pour entrer ou sortir des gares de l'aéroport : les portiques le refusent et un contrôle à bord peut entraîner une amende. Les billets s'achètent aux automates et guichets des gares, et se chargent sur un passe Navigo Easy ou sur un smartphone compatible via l'application officielle ; les billets papier ont progressivement disparu.",
        "Si vous avez déjà un forfait, vous n'avez peut-être rien à payer : les forfaits Navigo Semaine, Navigo Mois et Navigo Annuel sont valables dans toute l'Île-de-France, aéroports compris. Le Paris Visite zones 1 à 5, destiné aux visiteurs, inclut également les aéroports. Le Navigo Jour, en revanche, exclut les aéroports.",
      ],
      table: {
        caption: "Titres de transport valables sur le RER B vers Roissy-CDG (tarifs 2026 au 1er janvier, à vérifier sur le site d'Île-de-France Mobilités)",
        head: ["Titre", "Prix 2026", "Valable jusqu'à l'aéroport ?", "Pour qui ?"],
        rows: [
          ["Ticket Paris Région ↔ Aéroports", "14 € (7 € tarif réduit)", "Oui, depuis toute l'Île-de-France", "Visiteurs ponctuels, trajet simple"],
          ["Ticket métro-train-RER", "2,55 €", "Non", "Trajets dans Paris uniquement"],
          ["Navigo Semaine (toutes zones)", "32,40 €", "Oui", "Séjour de plusieurs jours avec un passe Navigo Découverte ou Navigo"],
          ["Navigo Mois (toutes zones)", "90,80 €", "Oui", "Résidents, longs séjours"],
          ["Navigo Jour (toutes zones)", "12,30 €", "Non, aéroports exclus", "Journée de visite sans trajet aéroport"],
          ["Paris Visite zones 1-5", "À partir de 30,60 € pour 1 jour", "Oui", "Touristes qui veulent un titre illimité incluant l'aéroport"],
        ],
      },
      tips: [
        "Pour un séjour d'une semaine, le Navigo Semaine (valable du lundi au dimanche) peut être plus intéressant que deux billets aéroport, puisqu'il couvre aussi tous vos trajets dans Paris. Attention : il fonctionne par semaine calendaire, pas sur sept jours glissants.",
        "Achetez votre billet retour à l'avance ou chargez-le dès votre arrivée : les files d'attente aux automates de l'aéroport peuvent être longues à l'arrivée des vols long-courriers.",
        "Les enfants de moins de 4 ans voyagent gratuitement ; le tarif réduit s'applique notamment aux enfants de 4 à 9 ans. Vérifiez les conditions exactes sur le site officiel.",
      ],
      links: [IDFM_TICKET_AEROPORTS, IDFM_TARIFS_2026, RATP_BILLET_AEROPORT],
    },
    {
      title: "Horaires du RER B : premiers et derniers trains, fréquences",
      paragraphs: [
        "Le RER B circule tous les jours, mais pas toute la nuit. En temps normal, les premiers trains vers l'aéroport partent de Gare du Nord vers 5 h en semaine (un peu plus tard le week-end), et les premiers trains depuis Aéroport CDG 2 TGV vers Paris partent vers 4 h 50. Les derniers trains partent aux alentours de minuit et demi, dans un sens comme dans l'autre. Ces horaires sont indicatifs : ils varient selon le jour et sont régulièrement modifiés par les travaux.",
        "En journée, la fréquence est généralement d'un train toutes les 10 à 15 minutes environ sur la branche de l'aéroport, davantage aux heures de pointe, moins tôt le matin et tard le soir. Certains trains marquent tous les arrêts entre Gare du Nord et l'aéroport, d'autres en sautent une partie : le temps de trajet peut donc varier de quelques minutes d'un train à l'autre. Consultez l'application officielle ou les écrans en gare pour connaître les prochains départs.",
      ],
      table: {
        caption: "Repères horaires du RER B entre Paris et Roissy-CDG (hors travaux — à vérifier le jour même)",
        head: ["Repère", "Paris → aéroport", "Aéroport → Paris"],
        rows: [
          ["Premier train", "Vers 5 h depuis Gare du Nord en semaine, un peu plus tard le week-end", "Vers 4 h 50 depuis Aéroport CDG 2 TGV"],
          ["Dernier train", "Aux alentours de minuit et demi depuis Gare du Nord", "Aux alentours de minuit depuis Aéroport CDG 2 TGV"],
          ["Fréquence en journée", "Environ toutes les 10 à 15 minutes", "Environ toutes les 10 à 15 minutes"],
          ["Durée depuis/vers Gare du Nord", "Environ 30 à 40 minutes", "Environ 30 à 40 minutes"],
          ["Durée depuis/vers Châtelet-Les Halles", "Environ 40 à 50 minutes", "Environ 40 à 50 minutes"],
        ],
      },
      tips: [
        "Pour un vol très matinal, ne comptez pas sur le premier RER B : un incident ou des travaux suffisent à le supprimer. Prévoyez un plan B (bus de nuit, taxi réservé la veille).",
        "En arrivant tard le soir, vérifiez dès l'atterrissage l'heure du dernier train : en cas de retard de livraison des bagages, il peut être déjà parti.",
      ],
      links: [TRANSILIEN_AEROPORTS, RATP],
    },
    {
      title: "Travaux et interruptions du RER B : le piège des soirées et des week-ends",
      paragraphs: [
        "Le RER B fait l'objet d'un vaste programme de modernisation (infrastructures, signalisation, arrivée progressive du nouveau train MI20 annoncée par Île-de-France Mobilités). Conséquence directe pour les voyageurs de l'aéroport : des fermetures programmées très fréquentes, en particulier en soirée à partir de 22 h 45 environ, certains week-ends complets et pendant plusieurs semaines l'été. En 2026, la gare souterraine de Gare du Nord a par exemple été fermée plusieurs semaines l'été, et de nombreuses coupures en soirée ont touché la branche de l'aéroport à l'automne et en décembre.",
        "Pendant ces interruptions, des bus de remplacement sont mis en place, mais ils sont nettement plus lents que le train, surtout avec des bagages. Il arrive aussi que le trafic soit réduit (par exemple trois trains sur quatre) en raison de mouvements sociaux. Avant tout trajet vers l'aéroport, consultez donc l'info trafic et le calendrier des travaux du RER B.",
      ],
      list: [
        "Consultez la page « travaux » du RER B sur le site de la RATP une semaine avant votre départ, puis la veille.",
        "Pour un départ en soirée ou un week-end, vérifiez spécifiquement le tronçon entre Gare du Nord (ou Aulnay-sous-Bois) et Aéroport CDG 2 TGV.",
        "En cas de bus de remplacement, ajoutez au moins 30 à 45 minutes à votre temps de trajet habituel.",
        "Surveillez aussi les préavis de grève, qui peuvent concerner les transports comme l'aéroport lui-même.",
      ],
      tips: [
        "Les fermetures sont annoncées à l'avance : un simple coup d'œil au calendrier des travaux évite de découvrir la coupure sur le quai avec ses valises.",
      ],
      links: [RATP_TRAVAUX_RERB, IDFM],
    },
    {
      title: "Bus de jour : la fin du RoissyBus, les lignes 350, 351 et 9517",
      paragraphs: [
        "Pendant plus de trente ans, le RoissyBus a relié directement le quartier de l'Opéra (rue Scribe) à l'aéroport, en une heure environ selon la circulation. Ce service n'existe plus : Île-de-France Mobilités y a mis fin le 1er mars 2026, la dernière navette ayant circulé fin février. Méfiez-vous des guides, blogs ou applications qui le mentionnent encore. Depuis Opéra, l'alternative officielle consiste à rejoindre le RER B, par exemple à Châtelet-Les Halles ou Gare du Nord.",
        "Les bus 350 et 351, eux, continuent de circuler, mais ils sont exploités depuis le 1er mars 2026 par Transdev (réseau Express Roissy) et non plus par la RATP. Ce sont des lignes lentes, qui traversent la banlieue et sont soumises aux embouteillages : elles intéressent surtout les habitants des quartiers desservis ou ceux qui veulent payer le moins possible. Le même jour a été lancée la ligne Express 9517, entre Argenteuil, Saint-Denis Pleyel et Roissypôle, pensée pour le nord-ouest de l'Île-de-France et les correspondances avec le RER D, le métro 13, la ligne 14 et le RER B.",
      ],
      table: {
        caption: "Bus de jour vers Roissy-CDG en 2026 (durées indicatives, très variables selon le trafic)",
        head: ["Ligne", "Départ côté Paris / banlieue", "Arrivée à l'aéroport", "Durée indicative", "Titre"],
        rows: [
          ["RoissyBus", "Opéra", "Supprimé depuis le 1er mars 2026", "—", "—"],
          ["350", "Porte de la Chapelle", "Roissypôle et terminaux", "Environ 1 h à 1 h 20", "Ticket bus-tram (2,05 €) ou forfait Navigo"],
          ["351", "Nation", "Roissypôle et terminaux", "Environ 1 h 10 à 1 h 30", "Ticket bus-tram (2,05 €) ou forfait Navigo"],
          ["Express 9517", "Argenteuil, Saint-Denis Pleyel", "Roissypôle (puis CDGVAL vers les terminaux)", "Environ 30 minutes depuis Saint-Denis Pleyel", "Ticket bus-tram ou forfait Navigo"],
        ],
      },
      tips: [
        "La ligne 9517 dessert Roissypôle et non directement chaque terminal : prévoyez quelques minutes de CDGVAL pour rejoindre votre hall. Elle circule tous les jours, environ de 5 h 10 à 0 h 30, avec un bus toutes les 15 à 30 minutes selon l'heure.",
        "Les bus 350 et 351 transportent aussi des voyageurs du quotidien : avec plusieurs grosses valises, ils sont peu confortables aux heures de pointe.",
      ],
      links: [IDFM_FIN_ROISSYBUS, IDFM_9517],
    },
    {
      title: "La nuit : les bus Noctilien N140 et N143",
      paragraphs: [
        "Entre le dernier RER B (vers minuit et demi) et le premier (vers 5 h), l'aéroport reste accessible en transports en commun grâce au réseau de bus de nuit Noctilien. Deux lignes relient Paris à Roissy-CDG, toutes deux au départ de la Gare de l'Est : la N143, la plus directe, avec un bus environ toutes les 30 minutes, et la N140, plus lente car elle dessert davantage de communes, avec un bus environ toutes les heures.",
        "Le trajet dure environ une heure avec la N143 et jusqu'à une heure vingt avec la N140. Les bus Noctilien acceptent le ticket bus-tram et les forfaits Navigo valables ; les horaires précis changent selon les saisons (un nouvel horaire de la N143 est entré en vigueur fin août 2026), alors vérifiez-les sur le site de la RATP ou d'Île-de-France Mobilités avant de partir.",
      ],
      list: [
        "N143 : Gare de l'Est → Roissy-CDG, environ toutes les 30 minutes la nuit, trajet d'environ une heure.",
        "N140 : Gare de l'Est → Roissy-CDG par un itinéraire plus long, environ toutes les heures.",
        "Arrêts à l'aéroport : ils desservent les terminaux et Roissypôle ; repérez à l'avance l'arrêt le plus proche de votre hall.",
        "Sécurité : attendez le bus dans un endroit éclairé et gardez vos bagages à portée de main.",
      ],
      tips: [
        "Un vol à 6 h ou 7 h du matin impose souvent d'être à l'aéroport vers 4 h ou 5 h : le Noctilien est alors la seule option en transports en commun. Avec des enfants ou des bagages lourds, un taxi réservé la veille est généralement plus serein.",
      ],
      links: [RATP_NOCTILIEN, TRANSILIEN_AEROPORTS],
    },
    {
      title: "CDG Express : où en est le train direct fin 2026 ?",
      paragraphs: [
        "Le CDG Express est une liaison ferroviaire directe, sans arrêt intermédiaire, entre la gare de l'Est et la gare Aéroport CDG 2 TGV. Initialement prévu pour les Jeux olympiques de 2024, il a été plusieurs fois reporté. En décembre 2026, il n'est pas encore ouvert aux voyageurs : les travaux d'infrastructure sont achevés et la ligne est en phase d'essais et de montée en charge. Le site officiel du projet annonce une mise en service le 28 mars 2027.",
        "Les caractéristiques annoncées sont les suivantes : un trajet d'environ 20 minutes, un train tous les quarts d'heure de 5 h à minuit, 7 jours sur 7. Selon les informations publiées dans la presse en 2026, le billet aller simple devrait coûter autour de 25 €, soit nettement plus que le RER B, et il ne sera pas inclus dans le forfait Navigo. Ces éléments restent à confirmer sur le site officiel au moment de l'ouverture de la vente des billets.",
      ],
      list: [
        "Statut en décembre 2026 : pas en service, ouverture annoncée le 28 mars 2027.",
        "Gare parisienne : gare de l'Est (et non Gare du Nord ni Châtelet).",
        "Arrivée : Aéroport CDG 2 TGV uniquement ; pour le terminal 1 ou 3, il faudra prendre le CDGVAL.",
        "Prix annoncé dans la presse : environ 25 € l'aller simple, non compris dans le Navigo — à vérifier.",
      ],
      tips: [
        "Si vous préparez un voyage après fin mars 2027, vérifiez sur le site officiel que la mise en service a bien eu lieu à la date prévue avant de bâtir votre itinéraire autour de ce train.",
      ],
      links: [CDG_EXPRESS],
    },
    {
      title: "Le TGV à Aéroport CDG 2 : utile pour la province, pas pour Paris",
      paragraphs: [
        "La gare Aéroport Charles de Gaulle 2 TGV est l'une des gares à grande vitesse de l'Île-de-France. Elle est située sur l'interconnexion des lignes à grande vitesse, qui contourne Paris par l'est : on y prend des TGV INOUI et OUIGO directs vers de nombreuses villes de province (vers le sud-est, le sud-ouest, l'ouest, le nord et l'est) ainsi que certaines liaisons internationales vers la Belgique. Les destinations et horaires varient selon les jours : consultez SNCF Connect.",
        "En revanche, aucun TGV ne relie les gares parisiennes (Gare du Nord, Gare de Lyon, Montparnasse…) à l'aéroport : pour un trajet entre Paris et Roissy, le TGV n'est pas une option. Il devient intéressant si vous arrivez à Roissy et que votre destination finale est Lyon, Lille, Bordeaux ou Marseille : vous évitez alors de traverser Paris avec vos bagages pour changer de gare.",
      ],
      tips: [
        "Si vous enchaînez un vol et un TGV, laissez une marge confortable : entre le débarquement, la récupération des bagages et le trajet jusqu'à la gare, il faut souvent plus d'une heure, davantage depuis le terminal 1 ou le hall 2G.",
      ],
      links: [SNCF_CONNECT, { label: "Gares parisiennes : se déplacer entre les gares", href: "/mag/se-deplacer-entre-gares-parisiennes" }],
    },
    {
      title: "Le taxi : un forfait fixe entre Roissy-CDG et Paris",
      paragraphs: [
        "Depuis 2016, les trajets en taxi entre l'aéroport Paris-Charles de Gaulle et Paris intra-muros sont soumis à un forfait réglementé, fixé chaque année par arrêté. Le prix dépend uniquement de la rive de destination (ou de départ) : la rive droite de la Seine, plus proche de l'aéroport, ou la rive gauche. Le forfait est identique de jour comme de nuit, le dimanche et les jours fériés ; il ne varie pas avec les embouteillages ni avec l'itinéraire choisi par le chauffeur, et les bagages sont compris.",
        "Le forfait s'applique pour un taxi transportant jusqu'à quatre passagers. À partir du cinquième passager, un supplément par personne peut s'ajouter. Hors Paris intra-muros (La Défense, Saint-Denis, Disneyland Paris, Versailles, autres aéroports…), la course est facturée au compteur selon les tarifs préfectoraux en vigueur en 2026 : prise en charge de 3 €, puis 1,30 €/km au tarif A, 1,66 €/km au tarif B et 1,76 €/km au tarif C, avec une course minimum de 8 €. Pour estimer une course hors forfait, utilisez le simulateur de prix.",
      ],
      image: {
        src: "/images/mag/guide-roissy-autoroute.jpg",
        alt: "Autoroute vers l'aéroport au crépuscule avec des panneaux indiquant la direction de l'aéroport",
        caption: "Par l'autoroute A1 ou A3, le trajet en taxi entre Paris et Roissy varie fortement selon l'heure (image d'illustration).",
      },
      table: {
        caption: "Forfaits taxi entre Roissy-CDG et Paris intra-muros (jusqu'à 4 passagers, bagages compris)",
        head: ["Trajet", "Forfait", "Par passager à partir du 5e", "Ce qui ne change pas le prix"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}", "{{extraPassenger}}", "Trafic, heure, jour, itinéraire, bagages"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}", "{{extraPassenger}}", "Trafic, heure, jour, itinéraire, bagages"],
          ["Roissy-CDG ↔ hors Paris", "Au compteur (tarifs préfectoraux)", "Selon le cas", "—"],
        ],
      },
      tips: [
        "Rive droite : arrondissements au nord de la Seine (1er à 4e, 8e à 12e, 16e à 20e). Rive gauche : 5e, 6e, 7e, 13e, 14e et 15e. En cas de doute, donnez l'adresse exacte au chauffeur avant le départ.",
        "Pour un taxi réservé à l'avance, une majoration de réservation de {{bookingFee}} peut s'ajouter selon la réglementation. Les taxis doivent accepter le paiement par carte bancaire.",
      ],
      links: [
        SERVICE_PUBLIC_TAXIS,
        PREFECTURE,
        { label: "Simulateur de prix taxi", href: "/simulateur-prix-taxi", note: "estimer une course hors forfait" },
        { label: "Tarifs Seven Taxi", href: "/tarifs" },
      ],
    },
    {
      title: "Où prendre un taxi officiel à Roissy et comment éviter les arnaques",
      paragraphs: [
        "À l'arrivée, les taxis officiels attendent aux stations matérialisées devant chaque terminal, au niveau des arrivées, après la sortie de la zone bagages. Chaque hall du terminal 2 dispose de sa propre station, de même que le terminal 1 et le terminal 3. Suivez simplement les panneaux « Taxis » : la file est organisée, souvent avec un agent régulateur aux heures d'affluence, et vous prenez le premier taxi disponible.",
        "Le principal risque à Roissy, ce sont les faux taxis et les rabatteurs. Ils abordent les voyageurs directement dans le hall des arrivées, parfois avec un badge ou une pancarte, en proposant « un taxi » ou « une voiture » sans attendre. Il s'agit de transport illégal : véhicules sans licence, tarifs exorbitants découverts à l'arrivée, assurance douteuse. Les taxis et VTC légaux n'ont pas le droit de solliciter des clients dans l'aérogare : c'est du racolage, puni par la loi.",
      ],
      list: [
        "Un vrai taxi parisien porte un lumignon « TAXI PARISIEN » sur le toit, un taximètre, et affiche à l'intérieur ses tarifs et son numéro de licence.",
        "Ne suivez jamais quelqu'un qui vous aborde dans le hall, même poliment, même s'il dit être « officiel ».",
        "Allez directement à la station de taxis signalée, à l'extérieur du terminal.",
        "Annoncez votre destination avant de partir et rappelez le forfait si vous allez à Paris intra-muros : le chauffeur doit l'appliquer.",
        "Demandez une note (reçu) : elle est obligatoire sur demande et indispensable en cas de réclamation.",
        "Si vous avez réservé un chauffeur, celui-ci vous attend avec votre nom, à l'heure convenue, et ses coordonnées vous ont été transmises à l'avance.",
      ],
      tips: [
        "En cas de litige avec un taxi parisien, notez le numéro de licence et l'heure de la course, gardez le reçu, puis adressez une réclamation au service des taxis de la Préfecture de Police.",
        "Le forfait est le même à 3 h du matin qu'à midi : un chauffeur qui annonce « un supplément de nuit » vers Paris intra-muros ne respecte pas la réglementation.",
      ],
      links: [PREFECTURE, PARIS_AEROPORT],
    },
    {
      title: "Les VTC : réservation obligatoire, prix fixé à l'avance",
      paragraphs: [
        "Les voitures de transport avec chauffeur (VTC), que l'on réserve le plus souvent via une application, sont une autre option. À la différence des taxis, elles ne sont pas soumises au forfait aéroport : le prix est fixé par la plateforme au moment de la commande et peut fortement varier selon la demande, l'heure et le type de véhicule. Il peut être inférieur au forfait taxi aux heures creuses, ou nettement supérieur lors des pics de demande (arrivées groupées de vols long-courriers, grèves, intempéries).",
        "La loi impose qu'un VTC soit réservé à l'avance : un chauffeur VTC ne peut pas prendre de client « à la volée » ni stationner devant le terminal en attendant des clients. À Roissy, les prises en charge VTC se font dans des zones dédiées, souvent situées dans les parkings ; l'application vous indique le point de rendez-vous. Comptez quelques minutes de marche depuis la sortie du terminal, ce qui est à prendre en compte avec beaucoup de bagages.",
      ],
      list: [
        "Vérifiez le prix total affiché avant de confirmer, et la capacité réelle du véhicule (berline, monospace, van).",
        "Contrôlez la plaque d'immatriculation et le modèle du véhicule avant de monter.",
        "Pour un groupe, une catégorie « van » est souvent proposée, mais le nombre de valises acceptées n'est pas toujours garanti.",
      ],
      links: [SERVICE_PUBLIC_TAXIS],
    },
    {
      title: "Comparatif : quel transport entre Paris et Roissy-CDG ?",
      paragraphs: [
        "Le tableau ci-dessous résume les options réellement disponibles en décembre 2026, pour un trajet entre le centre de Paris et l'aéroport. Les prix sont ceux de 2026 pour un adulte ; les durées sont indicatives et dépendent fortement de l'heure, du trafic et des travaux.",
      ],
      table: {
        caption: "Paris ↔ Roissy-CDG : prix, durée, confort et bagages (décembre 2026)",
        head: ["Transport", "Prix 2026 (par adulte sauf taxi)", "Durée indicative", "Confort", "Bagages"],
        rows: [
          ["RER B", "14 € (billet aéroport) ou forfait Navigo", "30 à 50 min selon la gare", "Variable, bondé aux heures de pointe", "Possible, mais escaliers et foule"],
          ["Bus 350 / 351", "2,05 € (ticket bus-tram)", "1 h à 1 h 30", "Moyen, soumis aux bouchons", "Peu pratique avec de grosses valises"],
          ["Express 9517", "2,05 € (ticket bus-tram)", "Environ 30 min depuis Saint-Denis Pleyel", "Correct", "Correct ; CDGVAL ensuite"],
          ["Noctilien N140 / N143", "Ticket bus-tram ou Navigo", "1 h à 1 h 20", "Basique, de nuit", "Possible"],
          ["RoissyBus", "Supprimé le 1er mars 2026", "—", "—", "—"],
          ["CDG Express", "Pas en service ; environ 25 € annoncé", "Environ 20 min (à partir de mars 2027)", "—", "—"],
          ["Taxi (jusqu'à 4 pers.)", "{{cdgRiveDroite}} rive droite / {{cdgRiveGauche}} rive gauche, prix par véhicule", "35 min à plus d'1 h selon le trafic", "Porte à porte", "Bagages compris dans le forfait"],
          ["VTC", "Prix fixé par l'application, variable", "Comme le taxi", "Porte à porte", "Selon le véhicule réservé"],
          ["Taxi van 7 places", "Forfait + {{extraPassenger}} par passager à partir du 5e", "Comme le taxi", "Porte à porte, groupe réuni", "Grand coffre"],
        ],
      },
      tips: [
        "À partir de trois ou quatre voyageurs, le forfait taxi, qui est un prix par véhicule, devient comparable au total de quatre billets aéroport (4 × 14 € = 56 €), sans les correspondances ni la marche jusqu'à la destination finale.",
      ],
    },
    {
      title: "Heures de pointe : combien de temps prévoir réellement ?",
      paragraphs: [
        "Sur la route, l'aéroport est relié à Paris par l'autoroute A1 (depuis la Porte de la Chapelle et le nord de Paris) et par l'A3 puis l'A1 (depuis l'est). Ce sont parmi les axes les plus chargés d'Île-de-France. Hors heures de pointe, un taxi relie le centre de Paris à l'aéroport en 35 à 50 minutes environ ; aux heures de pointe, en cas d'accident ou de forte pluie, il faut souvent compter plus d'une heure, parfois une heure et demie.",
        "Le RER B, lui, n'est pas soumis aux bouchons, mais il est sensible aux incidents (colis suspects, pannes de signalisation, personnes sur les voies) et aux travaux. Aucun mode n'est donc totalement « garanti » : la bonne stratégie consiste à choisir le mode adapté à votre horaire et à ajouter une marge.",
      ],
      table: {
        caption: "Temps de trajet indicatifs entre le centre de Paris et Roissy-CDG selon l'heure",
        head: ["Créneau", "Taxi / VTC", "RER B (hors incident)", "Conseil"],
        rows: [
          ["Tôt le matin (avant 6 h 30)", "Environ 35 à 45 min", "Premiers trains seulement, ou Noctilien", "Taxi réservé la veille ou Noctilien"],
          ["Pointe du matin (7 h–10 h)", "Souvent 1 h à 1 h 30, surtout vers Paris", "30 à 50 min, trains bondés", "Éviter de prendre la route vers Paris à ces heures"],
          ["Journée (10 h–16 h)", "Environ 40 à 60 min", "30 à 50 min", "Créneau le plus fluide"],
          ["Pointe du soir (16 h–20 h)", "Souvent 1 h à 1 h 30, surtout vers l'aéroport", "30 à 50 min, trains bondés", "Partir plus tôt ou privilégier le train"],
          ["Soirée (après 21 h)", "Environ 35 à 50 min", "Attention aux travaux après 22 h 45", "Vérifier l'info travaux"],
        ],
      },
      tips: [
        "Pour un vol international, les compagnies recommandent généralement de se présenter au moins 2 h à 3 h avant le départ. Additionnez ce délai, le temps de trajet du créneau concerné et une marge d'au moins 30 minutes.",
        "Les vendredis soir, veilles de vacances scolaires et dimanches soir de retour de week-end sont souvent les plus chargés sur l'A1.",
      ],
      links: [{ label: "Réserver un taxi à l'avance", href: "/reservation" }],
    },
    {
      title: "Conseils pour les groupes, les familles, les voyageurs PMR et les trajets de nuit",
      paragraphs: [
        "Les transports en commun vers Roissy sont pensés d'abord pour des voyageurs seuls ou en petit nombre. À partir de cinq personnes, avec des valises de soute, des enfants ou un fauteuil roulant, la logistique change : il faut acheter un billet par personne, garder tout le monde ensemble dans des rames chargées, gérer escaliers et couloirs, puis finir le trajet à pied. Un taxi classique, lui, transporte en principe quatre passagers : au-delà, il faut deux voitures et deux forfaits.",
        "C'est dans ces situations qu'un taxi van a du sens. Seven Taxi, par exemple, propose un taxi van 100 % électrique de 7 places maximum, avec un grand coffre, des portes coulissantes, la climatisation multizone et des vitres teintées, au forfait vers Paris intra-muros avec le supplément par passager à partir du 5e. Ce n'est pas la solution la moins chère pour un voyageur seul — le RER B l'est — mais elle permet à un groupe de voyager ensemble dans un seul véhicule.",
        "Pour les personnes à mobilité réduite, l'aéroport propose une assistance gratuite dans l'aérogare, à demander à la compagnie aérienne au moins 48 heures avant le vol. Côté transport terrestre, les gares de l'aéroport sont équipées d'ascenseurs, mais toutes les stations du RER B dans Paris ne sont pas accessibles en fauteuil roulant. Le véhicule de Seven Taxi est aménagé TPMR : rampe arrière antidérapante, plancher surbaissé, ancrage 4 points homologué avec ceinture dédiée, pour 1 fauteuil roulant et jusqu'à 5 accompagnants (ou jusqu'à 7 passagers assis sans fauteuil).",
      ],
      list: [
        "Groupe de 5 à 7 personnes : comparez le coût de plusieurs billets aéroport et de deux taxis avec un seul taxi van au forfait.",
        "Familles avec poussette : le RER B est faisable hors heures de pointe ; évitez Châtelet-Les Halles aux heures chargées.",
        "Bagages volumineux (skis, instruments, poussette double) : signalez-les à la réservation d'un taxi ou VTC pour avoir un coffre adapté.",
        "Fauteuil roulant : demandez l'assistance aéroport auprès de la compagnie, vérifiez l'accessibilité de vos stations, ou réservez un véhicule TPMR.",
        "Vol tôt le matin ou arrivée tardive : RER B et CDGVAL ne circulent pas toute la nuit ; Noctilien ou taxi réservé à l'avance.",
        "Arrivée avec un vol en retard : communiquez votre numéro de vol lors d'une réservation pour que la prise en charge s'adapte à l'atterrissage réel.",
      ],
      tips: [
        "Avant de réserver un taxi ou un VTC pour un groupe, indiquez toujours le nombre exact de passagers (enfants compris) et de valises : c'est le volume des bagages, plus que le nombre de sièges, qui détermine le véhicule adapté.",
        "Désignez une personne référente pour le groupe, avec un téléphone chargé, qui garde le contact avec le chauffeur à l'arrivée.",
      ],
      links: [
        { label: "Roissy-CDG ↔ Paris en groupe", href: "/mag/roissy-cdg-paris-en-groupe" },
        { label: "Taxi PMR à Paris", href: "/mag/taxi-pmr-paris-fauteuil-roulant" },
        { label: "Paris en fauteuil roulant : transports accessibles", href: "/mag/paris-fauteuil-roulant-transports-accessibles" },
        { label: "Comment aller à Orly depuis Paris", href: "/mag/comment-aller-a-orly-depuis-paris" },
        { label: "Disneyland Paris en taxi van", href: "/mag/disneyland-paris-en-taxi-van" },
        PARIS_AEROPORT,
      ],
    },
  ],
  faq: [
    [
      "Quel est le moyen le moins cher pour aller de Paris à Roissy-CDG ?",
      "Le moins cher est le bus (350, 351 ou, depuis le nord-ouest, l'Express 9517) avec un ticket bus-tram à 2,05 € en 2026, mais le trajet est long et soumis aux embouteillages. Le RER B, avec le billet aéroport à 14 €, est le meilleur compromis entre prix et rapidité. Si vous avez un Navigo Semaine ou Mois, le trajet est inclus.",
    ],
    [
      "Combien coûte le RER B pour Roissy en 2026 ?",
      "Le ticket Paris Région ↔ Aéroports coûte 14 € en plein tarif et 7 € en tarif réduit en 2026, quelle que soit la gare de départ en Île-de-France. Le ticket métro-train-RER à 2,55 € n'est pas valable jusqu'à l'aéroport. Les tarifs peuvent évoluer : vérifiez sur le site d'Île-de-France Mobilités.",
    ],
    [
      "Le pass Navigo est-il valable pour aller à l'aéroport Charles de Gaulle ?",
      "Oui pour les forfaits Navigo Semaine, Navigo Mois et Navigo Annuel, valables dans toute l'Île-de-France, aéroports compris. Non pour le Navigo Jour, qui exclut les aéroports. Le Paris Visite zones 1 à 5 inclut lui aussi les aéroports.",
    ],
    [
      "Le RoissyBus circule-t-il encore ?",
      "Non. Le RoissyBus, qui reliait Opéra à l'aéroport, a cessé de circuler le 1er mars 2026. Depuis le quartier de l'Opéra, le plus simple est de rejoindre le RER B à Châtelet-Les Halles ou Gare du Nord. Les bus 350 et 351 et la nouvelle ligne Express 9517 continuent de desservir l'aéroport.",
    ],
    [
      "Le CDG Express est-il en service ?",
      "Pas en décembre 2026. Sa mise en service est annoncée pour le 28 mars 2027, avec un trajet d'environ 20 minutes entre la gare de l'Est et Aéroport CDG 2 TGV. Le prix évoqué dans la presse est d'environ 25 € l'aller simple, hors Navigo ; il faudra le confirmer sur le site officiel.",
    ],
    [
      "À quelle heure part le dernier RER B vers Roissy ?",
      "En temps normal, les derniers trains vers l'aéroport partent de Gare du Nord aux alentours de minuit et demi. Mais des travaux interrompent souvent la ligne en soirée à partir de 22 h 45 environ : vérifiez l'info travaux le jour même. Après le dernier train, les bus de nuit Noctilien N140 et N143 prennent le relais depuis Gare de l'Est.",
    ],
    [
      "Combien coûte un taxi entre Roissy-CDG et Paris ?",
      "Le trajet est au forfait réglementé : {{cdgRiveDroite}} vers ou depuis la rive droite, {{cdgRiveGauche}} vers ou depuis la rive gauche, bagages compris, de jour comme de nuit et quel que soit le trafic. Hors Paris intra-muros, la course est au compteur ; vous pouvez l'estimer avec le simulateur de prix.",
    ],
    [
      "Comment reconnaître un vrai taxi à l'aéroport Charles de Gaulle ?",
      "Un taxi officiel attend à la station signalée devant le terminal, porte un lumignon « TAXI PARISIEN » sur le toit, dispose d'un taximètre et affiche ses tarifs à l'intérieur. Toute personne qui vous propose une voiture dans le hall des arrivées est un rabatteur : ne la suivez pas.",
    ],
    [
      "Combien de temps faut-il pour aller de Paris à Roissy en taxi aux heures de pointe ?",
      "Hors heures de pointe, comptez 35 à 50 minutes environ depuis le centre de Paris. Aux heures de pointe (le matin vers Paris, le soir vers l'aéroport), il faut souvent prévoir 1 h à 1 h 30. Le forfait, lui, ne change pas avec la durée du trajet.",
    ],
    [
      "Quelle solution pour aller à Roissy à 6 ou 7 personnes avec des valises ?",
      "Les transports en commun restent possibles, mais imposent un billet par personne, des correspondances et des rames parfois bondées. Deux taxis classiques signifient deux forfaits et un groupe séparé. Un taxi van 7 places transporte tout le groupe et ses bagages dans un seul véhicule, au forfait vers Paris intra-muros avec un supplément de {{extraPassenger}} par passager à partir du 5e.",
    ],
  ],
  sources: [
    IDFM_TARIFS_2026,
    IDFM_TICKET_AEROPORTS,
    IDFM_FIN_ROISSYBUS,
    IDFM_9517,
    RATP_BILLET_AEROPORT,
    RATP_TRAVAUX_RERB,
    RATP_NOCTILIEN,
    TRANSILIEN_AEROPORTS,
    CDG_EXPRESS,
    PARIS_AEROPORT,
    SERVICE_PUBLIC_TAXIS,
    OT_PARIS,
  ],
};
