import type { MagArticle } from "../types";
import { VISIT_REGION, RATP, IDFM, PARIS_AEROPORT, OT_PARIS, FRANCE_FR, PREFECTURE } from "../links";

const CHATEAU = { label: "Château de Versailles (site officiel)", href: "https://www.chateauversailles.fr", note: "horaires, billets, Grandes Eaux, accessibilité" };
const OT_VERSAILLES = { label: "Office de Tourisme de Versailles", href: "https://www.versailles-tourisme.com", note: "visites de la ville, quartiers, marchés" };
const TRANSILIEN = { label: "Transilien (SNCF Voyageurs)", href: "https://www.transilien.com", note: "lignes L, N et U vers Versailles, info trafic" };

export const article: MagArticle = {
  slug: "versailles-depuis-paris",
  category: "Excursions",
  title: "Château de Versailles depuis Paris : guide et taxi van groupe",
  description:
    "Visiter le château de Versailles depuis Paris en groupe ou en famille : horaires, que voir, Trianon, Grandes Eaux, RER C ou taxi van 7 places, conseils pratiques.",
  intro:
    "À une vingtaine de kilomètres à l'ouest de Paris, le château de Versailles est l'une des visites incontournables d'un séjour en Île-de-France. Château, jardins, Grand Canal, domaine de Trianon : le site est immense et se visite rarement en deux heures. Ce guide vous aide à préparer la journée, que vous voyagiez en couple, en famille ou en groupe : ce qu'il faut voir, à quel moment arriver, comment s'y rendre depuis Paris, La Défense, le Val-d'Oise ou les aéroports, et dans quels cas un taxi van 7 places simplifie vraiment l'excursion.",
  image: "/images/mag/versailles-jardins.jpg",
  imageAlt: "Jardins à la française et bassin devant le château de Versailles",
  readingMinutes: 17,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi Versailles Paris",
    "château de Versailles depuis Paris",
    "excursion Versailles groupe",
    "taxi van Versailles",
    "taxi van 7 places Versailles",
    "taxi 7 places Versailles",
    "visiter Versailles en famille",
    "aller à Versailles depuis Paris",
    "Paris Versailles aller-retour taxi",
    "transfert aéroport Versailles",
    "taxi Roissy CDG Versailles",
    "taxi Orly Versailles",
    "taxi La Défense Versailles",
    "taxi Bezons Versailles",
    "taxi groupe château de Versailles",
    "taxi familial Versailles",
    "Grandes Eaux musicales Versailles",
    "domaine de Trianon visite",
    "Versailles en fauteuil roulant taxi PMR",
  ],
  essentials: [
    "Le château et le domaine de Trianon sont fermés le lundi ; vérifiez les horaires du jour sur le site officiel.",
    "Réservez votre billet en ligne avec un créneau horaire et arrivez tôt, surtout le week-end et en été.",
    "Prévoyez une journée complète pour le château, les jardins, le Grand Canal et le domaine de Trianon.",
    "En train : RER C jusqu'à Versailles Château – Rive Gauche, ou Transilien L, N et U vers les autres gares de la ville.",
    "En groupe ou avec bagages, le taxi van 7 places relie l'hôtel aux abords de la place d'Armes sans correspondance.",
    "Hors forfaits Paris–aéroports, le prix d'un taxi pour Versailles est communiqué sur devis à la réservation.",
  ],
  sections: [
    {
      title: "Pourquoi le château de Versailles mérite une journée entière",
      paragraphs: [
        "Ancienne résidence des rois de France, de Louis XIV à la Révolution, le château de Versailles est inscrit au patrimoine mondial de l'UNESCO depuis 1979. On pense d'abord au palais et à sa Galerie des Glaces, mais le domaine est bien plus vaste : des jardins à la française qui s'étendent à perte de vue, un Grand Canal de plus d'un kilomètre et demi, un parc, et le domaine de Trianon avec ses deux palais et le Hameau de la Reine.",
        "Cette étendue change la façon d'organiser la visite. Entre le château et le Petit Trianon, il faut compter une bonne vingtaine de minutes de marche, davantage avec de jeunes enfants ou des personnes âgées. Beaucoup de visiteurs sous-estiment ces distances et repartent sans avoir vu Trianon, ou épuisés en fin d'après-midi.",
        "Le plus simple est donc de réserver une vraie journée à Versailles, de partir tôt de Paris et de prévoir le retour à l'avance. C'est d'autant plus vrai en groupe : à sept personnes, chaque correspondance, chaque attente au guichet ou à l'arrêt de bus prend du temps. Une excursion bien préparée permet de profiter du château le matin et des jardins l'après-midi, au calme.",
      ],
      links: [CHATEAU],
    },
    {
      title: "Que voir à Versailles : château, jardins et domaine de Trianon",
      paragraphs: [
        "Le parcours des Grands Appartements est le cœur de la visite. Il conduit à travers les salons de l'appartement du Roi, dédiés aux planètes et aux divinités antiques, jusqu'à la Galerie des Glaces, longue de plus de 70 mètres et ornée de 357 miroirs. Il se poursuit par l'appartement de la Reine et sa chambre, où naquirent plusieurs enfants royaux. La Chapelle royale et, selon les visites proposées, l'Opéra royal complètent ce panorama de l'art de cour.",
        "Dehors, les jardins dessinés par André Le Nôtre déroulent leurs parterres, bosquets, bassins et statues jusqu'au Grand Canal. On peut s'y promener des heures, et c'est là que se déroulent les Grandes Eaux musicales certains jours de la belle saison.",
        "Plus loin, le domaine de Trianon offre une autre ambiance. Le Grand Trianon, palais de marbre rose voulu par Louis XIV, était un lieu de retraite pour le roi. Le Petit Trianon et le domaine de Marie-Antoinette, avec ses jardins à l'anglaise et le Hameau de la Reine, montrent une vie de cour plus intime, presque champêtre.",
      ],
      image: { src: "/images/mag/galerie-glaces.jpg", alt: "Galerie baroque avec miroirs, lustres et dorures", caption: "Les grandes galeries du château méritent qu'on arrive tôt (image d'illustration)." },
      table: {
        caption: "Les grandes parties du domaine de Versailles",
        head: ["Espace", "À voir", "Durée conseillée"],
        rows: [
          ["Château", "Grands Appartements, Galerie des Glaces, Chapelle royale, appartement de la Reine", "2 à 3 heures"],
          ["Jardins", "Parterres, bosquets, bassins, statues, perspective vers le Grand Canal", "1 à 2 heures"],
          ["Grand Canal et parc", "Promenade, pique-nique dans les espaces autorisés, activités de loisirs", "1 heure ou plus"],
          ["Domaine de Trianon", "Grand Trianon, Petit Trianon, domaine de Marie-Antoinette, Hameau de la Reine", "2 heures environ"],
        ],
      },
      tips: ["Les durées sont indicatives : elles varient selon l'affluence, le rythme du groupe et l'âge des enfants. Mieux vaut choisir deux ou trois priorités que vouloir tout voir au pas de course."],
    },
    {
      title: "Jours et horaires d'ouverture : ce qu'il faut vérifier avant de partir",
      paragraphs: [
        "Le château de Versailles est fermé le lundi, ainsi que certains jours fériés. C'est l'erreur la plus fréquente des visiteurs : prévoir Versailles un lundi oblige à tout réorganiser. Le domaine de Trianon est lui aussi fermé le lundi et ouvre plus tard que le château, généralement à partir de midi.",
        "Les horaires changent entre la haute et la basse saison, et des fermetures anticipées ou exceptionnelles peuvent avoir lieu lors d'événements. Les jardins et le parc ont leurs propres horaires. Avant de fixer l'heure de départ de Paris et l'heure de retour, consultez donc la page des horaires sur le site officiel du château, à la date exacte de votre visite.",
        "Le mardi et le week-end sont souvent très fréquentés, notamment parce que d'autres grands musées parisiens ferment le mardi. Si vous avez le choix, un jour de semaine du mercredi au vendredi, avec une arrivée à l'ouverture, permet en général de visiter les Grands Appartements dans de meilleures conditions.",
      ],
      list: [
        "Lundi : château et domaine de Trianon fermés.",
        "Matin : ouverture du château, le meilleur moment pour la Galerie des Glaces.",
        "Midi : ouverture habituelle du domaine de Trianon.",
        "Fin d'après-midi : fermeture variable selon la saison, à vérifier le jour même.",
      ],
      links: [CHATEAU],
    },
    {
      title: "Billets et réservation : les bons réflexes pour un groupe",
      paragraphs: [
        "Pour le château, la réservation en ligne d'un créneau horaire est fortement recommandée, et souvent indispensable en période d'affluence. Plusieurs formules existent, du billet pour le château seul au billet combiné donnant accès au domaine de Trianon, et un billet spécifique est demandé pour les jardins les jours de Grandes Eaux. Les conditions de gratuité et les tarifs évoluent : référez-vous uniquement à la billetterie officielle du château.",
        "En groupe, vérifiez que tout le monde a son billet, téléchargé ou imprimé, avant de partir, et notez le créneau d'entrée. C'est ce créneau qui détermine l'heure de départ de Paris : il faut ajouter le temps de trajet, une marge pour la circulation et le temps de passage au contrôle de sécurité à l'entrée.",
        "Les groupes constitués peuvent être soumis à des règles particulières (réservation dédiée, visite avec conférencier). Si vous organisez une sortie d'entreprise, d'association ou de classe, renseignez-vous auprès du service des groupes du château.",
      ],
      tips: ["Méfiez-vous des sites de revente qui imitent la billetterie officielle : achetez vos billets directement sur chateauversailles.fr."],
    },
    {
      title: "Programme type d'une journée à Versailles en famille ou en groupe",
      paragraphs: [
        "Voici une organisation qui fonctionne bien pour la plupart des familles et des petits groupes. Elle commence par le château, quand l'énergie est intacte, et réserve l'après-midi aux espaces extérieurs, plus faciles à visiter à son rythme.",
      ],
      table: {
        caption: "Exemple de programme d'une journée Paris – Versailles – Paris",
        head: ["Moment", "Étape", "Conseil"],
        rows: [
          ["Début de matinée", "Départ de Paris, de La Défense ou du Val-d'Oise", "Partir assez tôt pour être sur place avant votre créneau d'entrée"],
          ["Matin", "Visite du château et de la Galerie des Glaces", "Commencer par les Grands Appartements avant l'affluence"],
          ["Midi", "Déjeuner au château, dans le parc ou en ville", "Les restaurants du domaine sont pris d'assaut à l'heure du déjeuner"],
          ["Début d'après-midi", "Jardins et Grand Canal", "Consulter le programme des Grandes Eaux si vous venez en saison"],
          ["Après-midi", "Domaine de Trianon et Hameau de la Reine", "Prévoir le temps de marche ou le petit train"],
          ["Fin de journée", "Retour vers Paris, l'hôtel ou l'aéroport", "Heure et point de rendez-vous convenus à l'avance avec le chauffeur"],
        ],
      },
      tips: ["Pour se déplacer dans le domaine, un petit train ainsi que des locations de vélos ou de voiturettes sont proposés aux beaux jours : renseignez-vous sur place ou sur le site du château."],
    },
    {
      title: "Grandes Eaux musicales, jardins musicaux et spectacles",
      paragraphs: [
        "Certains jours, de la fin du printemps à l'automne, les bassins des jardins sont mis en eau au son de musiques baroques : ce sont les Grandes Eaux musicales. D'autres jours, les jardins musicaux proposent une ambiance sonore dans les bosquets. En été, des soirées avec illuminations et feu d'artifice sont aussi organisées dans les jardins.",
        "Ces événements sont superbes mais attirent beaucoup de monde, et l'accès aux jardins devient alors payant. Ils influencent aussi l'heure de retour : une soirée qui se termine tard implique de prévoir un trajet de retour adapté, surtout avec des enfants. Les dates, horaires et conditions sont publiés chaque saison sur le site officiel du château.",
        "L'Opéra royal accueille par ailleurs une programmation de concerts et de spectacles tout au long de l'année. Si vous assistez à une représentation en soirée, réservez votre retour en taxi en précisant l'heure de fin annoncée.",
      ],
      links: [CHATEAU],
    },
    {
      title: "Comment aller à Versailles depuis Paris : RER C, Transilien, bus ou taxi van",
      paragraphs: [
        "Versailles est bien reliée à Paris par le train. Le RER C mène à la gare de Versailles Château – Rive Gauche, la plus proche du château, à une dizaine de minutes à pied. Le Transilien L, depuis Paris Saint-Lazare, dessert Versailles Rive Droite, et le Transilien N, depuis Paris Montparnasse, dessert Versailles Chantiers ; ces deux gares sont un peu plus éloignées du château. Depuis La Défense, le Transilien U rejoint lui aussi Versailles Chantiers. Le bus RATP 171 relie enfin le Pont de Sèvres, terminus de la ligne 9 du métro, au château.",
        "Ces solutions conviennent bien à un voyageur seul ou à un couple sans bagage. Elles deviennent moins pratiques pour une famille avec poussette, un groupe de sept personnes, des voyageurs âgés ou une personne à mobilité réduite : il faut rejoindre la bonne gare parisienne, gérer les correspondances, puis marcher jusqu'au château. Les horaires et l'état du trafic sont à vérifier avant de partir sur les sites des opérateurs.",
        "Le taxi van 7 places offre une alternative de porte à porte : prise en charge à l'hôtel, au domicile ou au bureau, et dépose aux abords de la place d'Armes, face aux grilles du château, selon les emplacements autorisés. Le retour peut être réservé à l'heure de votre choix.",
      ],
      table: {
        caption: "Paris – Versailles : comparer les modes de transport",
        head: ["Solution", "Point d'arrivée", "Avantages", "Limites"],
        rows: [
          ["RER C", "Versailles Château – Rive Gauche", "Gare la plus proche du château", "Correspondances depuis certains quartiers, affluence en saison"],
          ["Transilien L", "Versailles Rive Droite (depuis Saint-Lazare)", "Pratique depuis l'ouest et le nord de Paris", "Marche plus longue jusqu'au château"],
          ["Transilien N ou U", "Versailles Chantiers (depuis Montparnasse ou La Défense)", "Liaison directe depuis ces deux pôles", "Marche plus longue jusqu'au château"],
          ["Bus 171", "Château de Versailles (depuis Pont de Sèvres)", "Arrêt proche du château", "Trajet dépendant de la circulation, peu adapté aux bagages"],
          ["Taxi van 7 places", "Aux abords de la place d'Armes", "Porte à porte, tout le groupe ensemble, grand coffre", "Prix sur devis, à réserver à l'avance"],
        ],
      },
      links: [RATP, TRANSILIEN, IDFM],
    },
    {
      title: "Taxi van 7 places ou 7 places : pour qui est-ce le plus adapté ?",
      paragraphs: [
        "Un taxi berline classique transporte en général quatre passagers. Au-delà, il faut réserver deux voitures, coordonner deux chauffeurs et espérer arriver en même temps. Le taxi van 7 places de Seven Taxi permet de voyager ensemble : grande famille, amis venus visiter Paris, collègues en séminaire, grands-parents et petits-enfants.",
        "Le grand coffre est un autre atout. Une journée à Versailles se combine souvent avec une arrivée ou un départ : valises déposées à l'hôtel le matin, ou trajet direct vers l'aéroport le soir. Avec des poussettes, des sacs de pique-nique ou des bagages, un taxi grand coffre évite les mauvaises surprises au moment de charger.",
      ],
      table: {
        caption: "Taxi berline ou taxi van pour une excursion à Versailles",
        head: ["Situation", "Taxi berline", "Taxi van 7 places"],
        rows: [
          ["Groupe de 5 à 7 personnes", "Deux véhicules nécessaires", "Un seul véhicule, une seule réservation"],
          ["Poussettes, glacière, bagages", "Coffre vite plein", "Espace prévu pour les bagages"],
          ["Transfert aéroport le même jour", "Valises difficiles à loger", "Valises et passagers ensemble"],
          ["Passager en fauteuil roulant", "Fauteuil à plier et à ranger au coffre", "Van TPMR avec rampe arrière : 1 fauteuil + jusqu'à 5 accompagnants"],
        ],
      },
    },
    {
      title: "Taxi pour Versailles depuis Bezons, Ermont, La Défense ou les aéroports",
      paragraphs: [
        "Seven Taxi est basé autour de Bezons et d'Ermont, dans le Val-d'Oise. Depuis ce secteur, Versailles est accessible par la route sans passer par le centre de Paris, ce qui évite pour les habitants de la région de longs trajets en transports en commun avec plusieurs changements. Un taxi Bezons – Versailles ou Ermont – Versailles est une solution pratique pour une sortie en famille le week-end.",
        "Depuis La Défense, où de nombreux voyageurs d'affaires et groupes séjournent à l'hôtel, le trajet vers Versailles est court. C'est une idée d'excursion pour un séminaire ou une journée libre après un congrès : un taxi La Défense – Versailles emmène toute l'équipe ensemble et la ramène à l'heure convenue.",
        "Enfin, il est possible d'enchaîner un transfert aéroport et une visite. Vous atterrissez à Roissy-CDG ou à Orly et séjournez à Versailles ? Le taxi van vous dépose directement à votre hôtel. Vous repartez le soir ? Le chauffeur peut vous reprendre à Versailles et vous conduire au terminal, avec vos valises. Beauvais est également possible sur demande.",
      ],
      list: [
        "Taxi Roissy-CDG – Versailles : transfert direct depuis le terminal, avec bagages.",
        "Taxi Orly – Versailles : liaison directe vers l'hôtel ou le château.",
        "Taxi La Défense – Versailles : sortie de groupe ou de séminaire.",
        "Taxi Bezons ou Ermont – Versailles : excursion en famille depuis le Val-d'Oise.",
        "Gares parisiennes – Versailles : à l'arrivée d'un TGV ou d'un Eurostar.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Prix d'un taxi Paris – Versailles : forfait ou devis ?",
      paragraphs: [
        "Les forfaits taxi concernent uniquement les trajets entre Paris et les aéroports de Roissy-CDG et d'Orly. Pour mémoire, chez Seven Taxi : {{cdgRiveDroite}} entre Roissy-CDG et Paris rive droite, {{cdgRiveGauche}} rive gauche, {{orlyRiveDroite}} entre Orly et Paris rive droite et {{orlyRiveGauche}} rive gauche. Un supplément de {{extraPassenger}} par passager s'applique à partir du 5e.",
        "Versailles se trouvant hors de Paris, dans les Yvelines, ces forfaits ne s'appliquent pas. Le prix d'un taxi Paris – Versailles, d'un aller-retour dans la journée ou d'un transfert aéroport – Versailles vous est donc communiqué sous forme d'estimation ou de devis au moment de la réservation, selon le point de départ, l'horaire et le nombre de passagers.",
        "Hors forfaits, le prix est calculé au taximètre selon le tarif préfectoral, avec un minimum de course de {{minimumFare}} ; une majoration de réservation de {{bookingFee}} peut s'appliquer. Le paiement se fait en ligne ou à bord.",
      ],
      table: {
        caption: "Repères tarifaires Seven Taxi",
        head: ["Trajet", "Tarif"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}} (forfait)"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}} (forfait)"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}} (forfait)"],
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}} (forfait)"],
          ["Passager supplémentaire (à partir du 5e)", "{{extraPassenger}} par passager"],
          ["Paris, La Défense, Val-d'Oise ou aéroports ↔ Versailles", "Sur devis, communiqué à la réservation"],
        ],
      },
      tips: ["Pour un aller le matin et un retour le soir, demandez une estimation globale en précisant les deux trajets et l'heure de fin de visite prévue."],
      links: [PREFECTURE],
    },
    {
      title: "Réserver son taxi van pour Versailles : les informations à nous donner",
      paragraphs: [
        "Une réservation complète permet d'envoyer le bon véhicule, au bon endroit, avec l'équipement adapté. Réservez par téléphone au 07 64 32 64 32 ou sur seventaxi.fr, en précisant les éléments ci-dessous.",
      ],
      ordered: true,
      list: [
        "La date et l'heure de prise en charge, en tenant compte de votre créneau d'entrée au château.",
        "L'adresse exacte de départ : hôtel, domicile, bureau, terminal d'aéroport ou gare.",
        "Votre numéro de vol ou de train si le départ se fait depuis un aéroport ou une gare.",
        "Le nombre de passagers, adultes et enfants.",
        "Le nombre de valises, de sacs et de poussettes.",
        "Les sièges enfants ou rehausseurs nécessaires, avec l'âge des enfants.",
        "La présence d'un fauteuil roulant ou d'un besoin d'assistance particulier.",
        "L'heure et le lieu souhaités pour le retour, et sa destination (hôtel, gare, aéroport).",
      ],
      tips: ["Si la visite se prolonge ou se termine plus tôt que prévu, prévenez-nous dès que possible par téléphone pour ajuster l'heure du retour."],
    },
    {
      title: "Versailles avec des enfants, des seniors ou une personne en fauteuil roulant",
      paragraphs: [
        "Avec des enfants, le rythme compte plus que l'exhaustivité. Les Grands Appartements peuvent être très fréquentés : une visite ciblée sur la Galerie des Glaces et la chambre du Roi, suivie d'un après-midi dans les jardins, laisse souvent un meilleur souvenir qu'un marathon. Le parc, le Grand Canal et le Hameau de la Reine plaisent généralement beaucoup aux plus jeunes.",
        "Pour les personnes âgées ou fatiguées, les distances à pied sont le principal obstacle. Une dépose au plus près de l'entrée, un retour à heure fixe et l'usage du petit train dans le domaine aident à garder des forces pour la visite.",
        "Le château propose des aménagements pour les visiteurs en situation de handicap ; les conditions d'accès et les services disponibles sont détaillés dans la rubrique accessibilité du site officiel. Côté trajet, Seven Taxi propose le transport PMR en van aménagé, avec rampe arrière et ancrage homologué à 4 points, pour 1 passager en fauteuil roulant et jusqu'à 5 accompagnants : indiquez-le à la réservation, avec le type de fauteuil, afin que le véhicule soit préparé en conséquence.",
      ],
      tips: ["Les pavés de la cour et les allées gravillonnées des jardins peuvent être difficiles en fauteuil ou en poussette : renseignez-vous sur les itinéraires conseillés avant la visite."],
    },
    {
      title: "Au-delà du château : découvrir la ville de Versailles",
      paragraphs: [
        "La ville de Versailles mérite qu'on s'y attarde. Le quartier Notre-Dame, avec son marché, et le quartier Saint-Louis, autour de la cathédrale, ont gardé leur caractère de ville royale. Le Potager du Roi, créé pour la table de Louis XIV, se visite également, tout comme la salle du Jeu de Paume, liée aux débuts de la Révolution.",
        "Face au château, les Grandes Écuries accueillent l'Académie équestre de Versailles. Selon le temps dont vous disposez, ces visites peuvent compléter une première journée ou justifier un second passage. L'Office de Tourisme de Versailles publie les horaires et propose des visites guidées de la ville.",
      ],
      links: [OT_VERSAILLES, VISIT_REGION, OT_PARIS],
    },
    {
      title: "Check-list pour votre excursion à Versailles",
      list: [
        "Vérifier que le jour choisi n'est pas un lundi et consulter les horaires du jour.",
        "Billets achetés sur la billetterie officielle, avec le créneau d'entrée noté.",
        "Programme des Grandes Eaux ou des jardins musicaux consulté si vous venez en saison.",
        "Chaussures confortables : le domaine se parcourt surtout à pied.",
        "Eau, encas, vêtements de pluie ou protection contre le soleil selon la saison.",
        "Sacs limités au strict nécessaire pour passer plus vite le contrôle de sécurité.",
        "Batterie de téléphone chargée pour les billets et pour joindre le chauffeur.",
        "Taxi aller et retour réservés, avec l'heure et le point de rendez-vous convenus.",
      ],
      links: [FRANCE_FR],
    },
  ],
  faq: [
    ["Quel jour le château de Versailles est-il fermé ?", "Le château et le domaine de Trianon sont fermés le lundi, ainsi que certains jours fériés. Des fermetures exceptionnelles ou anticipées peuvent avoir lieu lors d'événements : vérifiez les horaires sur chateauversailles.fr avant de partir."],
    ["Combien de temps faut-il pour visiter le château de Versailles ?", "Comptez deux à trois heures pour le château seul. Pour profiter aussi des jardins, du Grand Canal et du domaine de Trianon, prévoyez une journée complète, en arrivant le matin."],
    ["Comment aller au château de Versailles depuis Paris ?", "Le RER C dessert la gare de Versailles Château – Rive Gauche, à une dizaine de minutes à pied du château. Les Transilien L et N et le bus 171 sont d'autres options. En groupe ou avec bagages, un taxi van 7 places assure un trajet direct de porte à porte."],
    ["Combien coûte un taxi de Paris à Versailles ?", "Versailles est hors de Paris : les forfaits aéroports ne s'appliquent pas. Chez Seven Taxi, le prix est communiqué sous forme d'estimation ou de devis à la réservation, selon le point de départ, l'horaire et le nombre de passagers."],
    ["Peut-on faire un aller-retour Paris – Versailles en taxi van dans la journée ?", "Oui. Réservez l'aller et le retour en indiquant l'heure de fin de visite souhaitée et le point de rendez-vous. Si votre programme change, prévenez-nous par téléphone."],
    ["Existe-t-il un taxi 7 places pour aller à Versailles en groupe ?", "Oui, Seven Taxi utilise un van 7 places qui permet à une famille nombreuse ou à un petit groupe de voyager ensemble, avec un grand coffre pour les bagages et les poussettes. Un supplément par passager s'applique à partir du 5e."],
    ["Peut-on aller directement de l'aéroport CDG ou d'Orly à Versailles en taxi ?", "Oui, le taxi van peut vous prendre à votre terminal à Roissy-CDG ou à Orly et vous déposer à votre hôtel à Versailles, avec vos bagages. Indiquez votre numéro de vol à la réservation ; le prix est établi sur devis."],
    ["À quelle heure ouvre le domaine de Trianon ?", "Le domaine de Trianon ouvre plus tard que le château, en général à partir de midi, et il est fermé le lundi. Les horaires exacts varient selon la saison : consultez le site officiel du château."],
    ["Quand ont lieu les Grandes Eaux musicales de Versailles ?", "Les Grandes Eaux musicales sont organisées certains jours, de la fin du printemps à l'automne. L'accès aux jardins est alors payant. Le calendrier de chaque saison est publié sur le site officiel du château."],
    ["Où le taxi dépose-t-il au château de Versailles ?", "Le taxi dépose aux abords de la place d'Armes, face aux grilles du château, selon les emplacements autorisés. Le point de reprise pour le retour est convenu à l'avance avec le chauffeur."],
    ["Peut-on visiter Versailles en fauteuil roulant et s'y rendre en taxi PMR ?", "Le château propose des aménagements pour les visiteurs en situation de handicap, détaillés dans sa rubrique accessibilité. Seven Taxi propose le transport PMR en van aménagé (1 fauteuil roulant, manuel ou électrique, et jusqu'à 5 accompagnants) : précisez le type de fauteuil à la réservation."],
    ["Faut-il réserver son billet pour le château de Versailles à l'avance ?", "C'est fortement recommandé, et souvent indispensable en période d'affluence. Achetez vos billets sur la billetterie officielle et calez l'heure de départ du taxi sur votre créneau d'entrée."],
    ["Peut-on aller de La Défense ou du Val-d'Oise à Versailles en taxi ?", "Oui. Seven Taxi est basé autour de Bezons et d'Ermont et dessert La Défense : le trajet vers Versailles se fait par la route, sans passer par le centre de Paris. Le prix est communiqué sur devis."],
  ],
  sources: [CHATEAU, OT_VERSAILLES, VISIT_REGION, RATP, TRANSILIEN, IDFM],
};

