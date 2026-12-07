import type { MagArticle } from "../types";
import { RATP, IDFM, OT_PARIS, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "gares-parisiennes-taxi",
  category: "Pratique",
  title: "Gares de Paris : laquelle pour quelle destination, et en taxi van ?",
  description:
    "Gare du Nord, Gare de Lyon, Montparnasse, Est, Saint-Lazare, Austerlitz : quelle gare pour quelle destination, et comment y aller en taxi van 7 places avec bagages.",
  intro:
    "Paris compte six grandes gares, chacune tournée vers une partie de la France ou de l'Europe, sans compter quelques gares plus discrètes et les gares TGV de banlieue. Se tromper de gare arrive plus souvent qu'on ne le croit, et avec des valises, des enfants ou un groupe, l'erreur coûte cher en temps. Ce guide fait le point : quelle gare pour quelle direction, comment passer d'une gare à l'autre, combien de temps prévoir, et comment organiser un transfert en taxi van 7 ou 8 places entre votre domicile, votre hôtel, l'aéroport et le train.",
  image: "/images/mag/gare-parisienne.jpg",
  imageAlt: "Grand hall d'une gare parisienne avec verrière et trains",
  readingMinutes: 17,
  publishedAt: "2026-12-07",
  keywords: [
    "quelle gare à Paris pour quelle destination",
    "taxi gare de Lyon groupe",
    "taxi gare du Nord van",
    "taxi Eurostar gare du Nord",
    "taxi Montparnasse 7 places",
    "taxi gare Saint-Lazare bagages",
    "taxi gare de l'Est",
    "taxi gare d'Austerlitz train de nuit",
    "taxi gare Paris bagages",
    "taxi van 7 places gare",
    "taxi 8 places Paris gare",
    "taxi grand coffre gare",
    "transfert gare aéroport Paris",
    "taxi entre deux gares Paris",
    "taxi familial gare Paris",
    "taxi Bezons gare Saint-Lazare",
    "taxi Val-d'Oise gare de Lyon",
    "taxi gare Marne-la-Vallée Chessy",
  ],
  essentials: [
    "Six grandes gares, six grandes directions : vérifiez toujours le nom de la gare sur votre billet, pas seulement la ville.",
    "Gare du Nord pour Londres, Bruxelles, Amsterdam et le Nord ; Gare de Lyon pour le Sud-Est ; Montparnasse pour l'Ouest et le Sud-Ouest.",
    "Arrivez au moins 30 minutes avant un train classique ou un TGV, et nettement plus tôt pour l'Eurostar (contrôles de sécurité et passeports).",
    "Changer de gare avec des valises prend du temps : prévoyez une large marge entre deux trains arrivant et partant de gares différentes.",
    "À l'arrivée, donnez-nous votre numéro de train : nous suivons son horaire et adaptons la prise en charge.",
    "Un taxi van 7/8 places transporte un groupe ou une famille et ses bagages en un seul véhicule ; hors forfaits aéroport, le prix est au compteur, avec estimation à la réservation.",
  ],
  sections: [
    {
      title: "Quelle gare pour quelle destination : le tableau récapitulatif",
      paragraphs: [
        "Contrairement à beaucoup de capitales européennes, Paris n'a pas de gare centrale unique. Le réseau ferré s'est construit au XIXe siècle autour de gares terminus, chacune appartenant à l'origine à une compagnie différente et desservant sa propre région. Résultat : la gare de départ dépend de la direction de votre train, et deux trains pour deux villes voisines peuvent partir de gares différentes.",
        "Le tableau ci-dessous donne les grandes orientations. Il reste indicatif : certains trains font exception, et l'offre évolue selon les saisons et les opérateurs. Le nom de la gare figure toujours sur votre billet ou dans votre application : c'est lui qui fait foi.",
      ],
      table: {
        caption: "Les grandes gares parisiennes et leurs directions principales (indicatif)",
        head: ["Gare", "Directions principales", "Exemples de villes"],
        rows: [
          ["Gare du Nord", "Nord de la France, Belgique, Pays-Bas, Royaume-Uni", "Lille, Bruxelles, Amsterdam, Londres (Eurostar)"],
          ["Gare de l'Est", "Est de la France, Luxembourg, Allemagne", "Reims, Metz, Nancy, Strasbourg, Francfort"],
          ["Gare de Lyon", "Sud-Est, Alpes, Méditerranée, Suisse, Italie", "Lyon, Marseille, Nice, Montpellier, Genève, Milan"],
          ["Montparnasse", "Ouest et Sud-Ouest", "Rennes, Nantes, Tours, Bordeaux, Toulouse (via Bordeaux)"],
          ["Saint-Lazare", "Normandie et ouest de l'Île-de-France", "Rouen, Le Havre, Caen, Cherbourg"],
          ["Austerlitz", "Centre de la France, trains de nuit", "Orléans, Limoges, trains de nuit vers le Sud"],
        ],
      },
      image: { src: "/images/mag/train-quai.jpg", alt: "Train à grande vitesse à quai", caption: "Les TGV partent notamment des gares du Nord, de l'Est, de Lyon et Montparnasse (image d'illustration)." },
      tips: ["Une même ville peut être desservie par deux gares selon le type de train ou l'opérateur. Ne vous fiez jamais à l'habitude : relisez votre billet la veille du départ."],
    },
    {
      title: "Gare du Nord : Eurostar, Belgique, Pays-Bas et Nord de la France",
      paragraphs: [
        "La Gare du Nord est l'une des gares les plus fréquentées d'Europe. On y prend l'Eurostar pour Londres, ainsi que les trains à grande vitesse vers Bruxelles et Amsterdam, et les TGV et TER vers Lille et les Hauts-de-France. Elle accueille aussi des RER (dont le RER B vers l'aéroport Roissy-Charles de Gaulle) et plusieurs lignes de métro.",
        "Pour l'Eurostar à destination de Londres, il faut passer un contrôle de sécurité et les contrôles de passeports avant d'accéder au quai : c'est une procédure comparable à celle d'un aéroport. Eurostar publie sur son site le délai recommandé avant le départ ; respectez-le, surtout en période de vacances où les files peuvent être longues.",
        "Les abords de la Gare du Nord sont souvent animés et la circulation y est dense aux heures de pointe. Pour une prise en charge en taxi van à l'arrivée d'un Eurostar ou d'un train de Bruxelles, convenir à l'avance d'un point de rendez-vous précis évite de chercher le véhicule avec ses bagages.",
      ],
      list: [
        "Londres : Eurostar, avec contrôles de sécurité et passeports avant l'embarquement.",
        "Bruxelles, Amsterdam : trains à grande vitesse internationaux.",
        "Lille et Hauts-de-France : TGV et TER.",
        "Roissy-CDG : RER B, ou taxi pour un groupe avec bagages.",
      ],
      links: [
        { label: "Eurostar", href: "https://www.eurostar.com", note: "horaires, délais d'enregistrement, documents de voyage" },
      ],
    },
    {
      title: "Gare de l'Est : Champagne, Lorraine, Alsace et Allemagne",
      paragraphs: [
        "Toute proche de la Gare du Nord, la Gare de l'Est dessert l'est de la France par la ligne à grande vitesse Est européenne : Reims, Metz, Nancy, Strasbourg, ainsi que le Luxembourg et plusieurs villes d'Allemagne. Elle accueille aussi des trains régionaux vers la Champagne et l'est francilien.",
        "Les deux gares ne sont séparées que par quelques minutes de marche. C'est pratique pour une correspondance légère, beaucoup moins avec une famille, une poussette et plusieurs grosses valises, surtout par mauvais temps : dans ce cas, un court trajet en taxi peut rester plus confortable.",
      ],
    },
    {
      title: "Gare de Lyon : Lyon, la Méditerranée, les Alpes, la Suisse et l'Italie",
      paragraphs: [
        "La Gare de Lyon est la porte du Sud-Est. Les TGV y partent vers Lyon, Marseille, Nice, Montpellier, Avignon, mais aussi vers les Alpes (Grenoble, Annecy, Chambéry, et les gares desservant les stations de ski en hiver), vers la Suisse (Genève, Lausanne) et vers l'Italie. Elle est desservie par les RER A et D et par les lignes de métro 1 et 14.",
        "En période de vacances scolaires, et tout particulièrement les samedis d'hiver, la gare de Lyon voit partir de nombreux voyageurs vers les stations de montagne avec des bagages volumineux : housses de ski, sacs de chaussures, valises. Le métro aux heures de pointe devient alors difficile avec ce type de chargement, et un taxi grand coffre ou un taxi van prend tout son sens.",
        "La gare est vaste et organisée en plusieurs halls. Les numéros de voie sont annoncés peu avant le départ : repérez à l'avance le hall de départ indiqué sur les écrans et gardez de la marge pour traverser la gare avec vos bagages.",
      ],
      tips: ["Pour un départ au ski en groupe, précisez à la réservation le nombre de housses de skis ou de snowboards : cela nous permet de vérifier que tout tient dans le coffre avec les valises."],
    },
    {
      title: "Montparnasse, Saint-Lazare et Austerlitz : l'Ouest, la Normandie et le Centre",
      paragraphs: [
        "La gare Montparnasse dessert l'Ouest et le Sud-Ouest : Bretagne (Rennes, Brest, Quimper), Pays de la Loire (Nantes, Angers), Touraine, Bordeaux et, au-delà, le Pays basque et Toulouse. Elle est reliée à plusieurs lignes de métro mais pas au RER, ce qui rend les liaisons vers les aéroports moins directes en transports en commun.",
        "La gare Saint-Lazare, près des grands magasins, est la gare de la Normandie (Rouen, Le Havre, Caen, Cherbourg, Deauville) et de nombreuses lignes Transilien vers l'ouest et le nord-ouest de l'Île-de-France, dont La Défense et une partie du Val-d'Oise. C'est donc une gare familière pour les habitants de notre secteur.",
        "La gare d'Austerlitz, en bord de Seine, dessert principalement le Centre de la France (Orléans, Limoges, la ligne vers Toulouse par le Limousin) et accueille les trains de nuit. Prendre un train de nuit implique souvent une arrivée tardive à la gare ou un retour très matinal à Paris : deux situations où les transports en commun sont moins fréquents.",
      ],
      table: {
        caption: "Repères pratiques pour ces trois gares",
        head: ["Gare", "Particularité", "Point d'attention"],
        rows: [
          ["Montparnasse", "Gare de l'Ouest et du Sud-Ouest, pas de RER", "Liaison aéroport moins directe en transports en commun"],
          ["Saint-Lazare", "Normandie et nombreuses lignes Transilien de l'ouest francilien", "Très grande affluence aux heures de pointe"],
          ["Austerlitz", "Centre de la France et trains de nuit", "Départs du soir et arrivées très matinales"],
        ],
      },
    },
    {
      title: "Les autres gares utiles : Bercy, Marne-la-Vallée, Roissy et Massy",
      paragraphs: [
        "À côté des six grandes gares, Paris compte une gare plus discrète, Paris-Bercy, utilisée selon les périodes par certains trains Intercités et régionaux, notamment vers la Bourgogne. Si votre billet indique « Paris Bercy », ne vous présentez pas à la Gare de Lyon par erreur : les deux gares sont proches, mais distinctes.",
        "Plusieurs gares TGV situées hors de Paris permettent aussi d'éviter de traverser la capitale. La gare de Marne-la-Vallée – Chessy, au pied de Disneyland Paris, et la gare Aéroport Charles de Gaulle 2 TGV, au cœur de l'aéroport de Roissy, accueillent des TGV qui relient directement les régions entre elles. La gare de Massy TGV joue un rôle comparable au sud de Paris.",
        "Pour un voyageur arrivant en avion à Roissy et poursuivant en TGV vers une autre région, ou pour une famille qui enchaîne Disneyland et un TGV, ces gares évitent un changement de gare dans Paris. Vérifiez simplement sur votre billet la gare exacte de départ.",
      ],
      list: [
        "Paris-Bercy : certains trains Intercités et régionaux, selon les périodes.",
        "Marne-la-Vallée – Chessy : TGV au pied de Disneyland Paris.",
        "Aéroport Charles de Gaulle 2 TGV : TGV directement depuis l'aéroport.",
        "Massy TGV : TGV au sud de Paris.",
      ],
    },
    {
      title: "Changer de gare à Paris : combien de temps prévoir ?",
      paragraphs: [
        "C'est la situation la plus délicate : vous arrivez dans une gare et repartez d'une autre, par exemple de Montparnasse à la Gare du Nord pour enchaîner une Bretagne – Londres, ou de la Gare de Lyon à Montparnasse. Il n'existe pas de durée universelle : tout dépend des deux gares, de l'heure, du trafic et surtout de votre chargement.",
        "En transports en commun, il faut compter la marche dans la première gare, le trajet en métro ou en RER avec ses éventuelles correspondances, puis la marche jusqu'au quai dans la seconde gare. Avec des valises, des enfants ou une personne à mobilité réduite, chaque escalier et chaque couloir rallonge le temps. Pour connaître l'itinéraire et l'état du trafic le jour même, les sites de la RATP et d'Île-de-France Mobilités sont les références.",
        "En taxi, le trajet est direct de dépose-minute à dépose-minute, sans porter les bagages dans les escaliers, mais il reste soumis à la circulation parisienne, qui peut être dense aux heures de pointe et les veilles de vacances. Dans les deux cas, gardez une marge confortable entre l'arrivée du premier train et le départ du second, d'autant qu'un retard du premier train est toujours possible.",
      ],
      table: {
        caption: "Transports en commun ou taxi pour changer de gare : quels critères ?",
        head: ["Critère", "Métro / RER", "Taxi van 7/8 places"],
        rows: [
          ["Bagages volumineux", "Escaliers, couloirs, rames bondées aux heures de pointe", "Bagages chargés au coffre, porte à porte"],
          ["Groupe de 5 à 8 personnes", "Risque de se séparer dans la foule", "Tout le groupe dans un seul véhicule"],
          ["Enfants, poussette", "Portage dans les escaliers", "Siège enfant sur demande à la réservation"],
          ["Fauteuil roulant", "Accessibilité variable selon les stations", "Fauteuil pliable dans le coffre, à signaler à la réservation"],
          ["Coût", "Prix d'un titre de transport par personne (voir site officiel)", "Au compteur, estimation à la réservation"],
        ],
      },
      links: [RATP, IDFM],
    },
    {
      title: "Arriver à l'heure à la gare avec ses bagages",
      paragraphs: [
        "Les abords des gares sont souvent encombrés, surtout le vendredi soir, le dimanche soir et les veilles de vacances scolaires. Le numéro de voie n'est en général affiché que peu avant le départ : il faut donc être sur place, bagages en main, et garder un œil sur les écrans.",
        "Pour un TGV, l'accès au quai se ferme quelques minutes avant le départ. Pour un groupe, il faut aussi le temps de se retrouver, de trouver la bonne voiture sur un quai souvent très long et de ranger les bagages. Les recommandations ci-dessous sont des ordres de grandeur prudents ; les règles précises figurent sur les sites des opérateurs.",
      ],
      list: [
        "Trains classiques et TGV : au moins 30 minutes avant le départ, davantage en groupe ou avec beaucoup de bagages.",
        "Eurostar : contrôle de sécurité et des passeports, arrivez nettement plus tôt (voir les recommandations sur le site d'Eurostar).",
        "En groupe : prévoyez un point de rendez-vous précis dans la gare et désignez une personne qui garde les billets.",
        "Avec des enfants : repérez les ascenseurs et prévoyez le temps de rejoindre la bonne voiture sur le quai.",
        "Bagages : étiquetez-les avec vos coordonnées et ne les laissez jamais sans surveillance.",
      ],
      tips: ["Indiquez votre numéro de train à l'arrivée : nous suivons son horaire et vous attendons même en cas de retard."],
    },
    {
      title: "Taxi van 7 places à la gare : pour qui et pourquoi ?",
      paragraphs: [
        "Une berline classique transporte quatre passagers, et son coffre se remplit vite avec plusieurs grandes valises. Dès que l'on voyage à cinq ou plus, ou à quatre avec beaucoup de bagages, il faut souvent deux taxis : deux attentes, deux paiements, et un groupe séparé à l'arrivée.",
        "Le taxi van de Seven Taxi accueille jusqu'à 7 ou 8 passagers selon la configuration des sièges, avec leurs bagages. Il convient aux familles qui partent en vacances, aux groupes d'amis, aux équipes en déplacement professionnel, aux voyageurs chargés (skis, instruments, matériel) et aux personnes en fauteuil roulant, pour lesquelles le transport PMR est possible sur réservation.",
        "Basé autour de Bezons et Ermont, dans le Val-d'Oise, nous assurons les trajets vers toutes les gares parisiennes, vers La Défense, les aéroports de Roissy-CDG et d'Orly (Beauvais sur demande), Disneyland Paris et Versailles. Un trajet type : prise en charge à domicile à Bezons, Argenteuil ou Ermont, dépose à la gare de Lyon pour un TGV vers le Sud, et retour en fin de séjour avec suivi de l'horaire du train.",
      ],
      list: [
        "Familles : enfants, poussette, valises et siège enfant sur demande.",
        "Groupes de 5 à 8 personnes : un seul véhicule, un seul trajet.",
        "Voyageurs d'affaires : liaison gare – La Défense ou gare – hôtel.",
        "Départs au ski : housses de skis et gros sacs, à préciser à la réservation.",
        "Personnes à mobilité réduite pouvant s'installer sur un siège : fauteuil pliable rangé dans le coffre, à signaler à la réservation.",
      ],
    },
    {
      title: "Tarifs du taxi vers les gares parisiennes",
      paragraphs: [
        "Les forfaits taxi fixés par la réglementation concernent uniquement les trajets entre Paris et les aéroports de Roissy-CDG et d'Orly. Pour une course vers ou depuis une gare, le prix est calculé au taximètre selon le tarif réglementé en vigueur, qui varie selon l'heure, le jour et la zone. Nous vous communiquons une estimation à la réservation.",
        "Chez Seven Taxi, un minimum de course de {{minimumFare}} s'applique hors forfaits, et une majoration de réservation de {{bookingFee}} peut s'ajouter. À partir du 5e passager, un supplément de {{extraPassenger}} par passager s'applique, conformément à la réglementation : c'est ce qui permet de transporter un groupe dans un seul véhicule plutôt que dans deux taxis.",
        "Si votre voyage combine un train et un avion, par exemple une arrivée en TGV à Paris suivie d'un vol au départ de Roissy, le trajet entre Paris et l'aéroport relève des forfaits rappelés ci-dessous, et le trajet entre deux gares ou entre une gare et la banlieue reste au compteur.",
      ],
      table: {
        caption: "Repères tarifaires Seven Taxi (prix mis à jour automatiquement)",
        head: ["Trajet", "Prix", "Supplément groupe"],
        rows: [
          ["Gare parisienne ↔ domicile, hôtel ou autre gare", "Au compteur, estimation à la réservation", "{{extraPassenger}} par passager à partir du 5e"],
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}} (forfait)", "{{extraPassenger}} par passager à partir du 5e"],
          ["Minimum de course (hors forfaits)", "{{minimumFare}}", "—"],
        ],
      },
      links: [PREFECTURE],
    },
    {
      title: "Réserver un taxi pour la gare : les informations à nous donner",
      paragraphs: [
        "Pour qu'un transfert en gare se passe bien, quelques informations suffisent. Elles nous permettent de prévoir le bon horaire de prise en charge, de vérifier que tout le monde et tous les bagages tiennent dans le véhicule, et de vous retrouver facilement à l'arrivée.",
      ],
      ordered: true,
      list: [
        "La gare exacte (et non seulement la ville) et l'heure de départ ou d'arrivée du train.",
        "Le numéro de train à l'arrivée, pour que nous puissions suivre son horaire.",
        "Le nombre de passagers, adultes et enfants.",
        "Le nombre et le type de bagages : valises, poussette, skis, instruments, matériel.",
        "Les sièges enfants nécessaires, avec l'âge ou le poids des enfants.",
        "La présence d'une personne en fauteuil roulant ou à mobilité réduite.",
        "Un numéro de téléphone joignable le jour du trajet.",
      ],
      tips: [
        "Réservez en ligne sur seventaxi.fr ou par téléphone au 07 64 32 64 32. Le paiement se fait en ligne ou à bord.",
        "Pour un départ très matinal ou un retour de train de nuit, réservez à l'avance plutôt que de compter sur la file de taxis.",
      ],
    },
    {
      title: "Se repérer dans une gare : conseils pratiques",
      paragraphs: [
        "Les grandes gares parisiennes sont des lieux vastes, sur plusieurs niveaux, où se croisent trains grandes lignes, RER, métro et bus. Pour un visiteur, et a fortiori pour un groupe, quelques réflexes simplifient beaucoup les choses.",
        "Pour les informations pratiques de chaque gare (services, accessibilité, bagages, commerces), le site officiel des gares SNCF est la référence. Pour vos horaires et billets, consultez SNCF Connect ou le site de votre opérateur ferroviaire. Pour l'organisation de votre séjour à Paris, l'Office de Tourisme de Paris propose idées de sorties et informations d'accueil.",
      ],
      list: [
        "Repérez à l'avance la sortie la plus proche de votre point de rendez-vous.",
        "Consultez l'accessibilité de la gare si vous voyagez avec une personne à mobilité réduite : un service d'assistance peut être réservé auprès de l'opérateur ferroviaire.",
        "Gardez vos billets accessibles : des contrôles ont lieu à l'entrée des quais dans de nombreuses gares.",
        "En cas de perturbation, suivez les annonces et l'application de l'opérateur plutôt que les rumeurs du quai.",
      ],
      links: [
        { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf", note: "informations pratiques et accessibilité des gares" },
        { label: "SNCF Connect", href: "https://www.sncf-connect.com", note: "horaires, billets, état du trafic" },
        OT_PARIS,
      ],
    },
  ],
  faq: [
    ["De quelle gare part l'Eurostar pour Londres ?", "L'Eurostar pour Londres part de la Gare du Nord. Il faut passer un contrôle de sécurité et les contrôles de passeports avant l'embarquement : consultez le site d'Eurostar pour le délai recommandé et arrivez en avance."],
    ["Quelle gare pour aller à Marseille ou Nice depuis Paris ?", "La plupart des TGV vers Marseille, Nice et la Méditerranée partent de la Gare de Lyon. Vérifiez toutefois le nom de la gare sur votre billet, car certains trains peuvent faire exception."],
    ["Quelle gare à Paris pour la Bretagne ou Bordeaux ?", "Les trains vers la Bretagne, Nantes et Bordeaux partent de la gare Montparnasse. Cette gare n'est pas desservie par le RER, ce qui compte si vous arrivez d'un aéroport avec des bagages."],
    ["Quelle gare pour aller en Normandie depuis Paris ?", "Les trains vers la Normandie (Rouen, Le Havre, Caen, Cherbourg) partent principalement de la gare Saint-Lazare. Elle dessert aussi de nombreuses lignes Transilien de l'ouest francilien."],
    ["De quelle gare partent les trains pour Strasbourg et l'Allemagne ?", "Ils partent de la Gare de l'Est, qui dessert la Champagne, la Lorraine, l'Alsace, le Luxembourg et plusieurs villes allemandes. Elle se trouve à quelques minutes à pied de la Gare du Nord."],
    ["De quelle gare partent les trains de nuit à Paris ?", "Les trains de nuit vers le Sud partent en général de la gare d'Austerlitz. Comme les départs sont tardifs et les arrivées très matinales, réserver un taxi à l'avance évite de dépendre des transports en commun à ces heures-là."],
    ["Combien de temps faut-il pour aller d'une gare à l'autre à Paris ?", "Cela dépend des deux gares, de l'heure, du trafic et de vos bagages. Prévoyez toujours une large marge entre l'arrivée d'un train et le départ du suivant, car un retard est toujours possible et le changement de gare prend du temps avec des valises."],
    ["Peut-on aller d'une gare à l'autre en taxi van avec ses bagages ?", "Oui, c'est souvent plus simple qu'en métro avec des valises, surtout entre gares éloignées comme Montparnasse et Gare du Nord. Le taxi van 7/8 places transporte le groupe et ses bagages en un seul véhicule ; le trajet reste soumis à la circulation."],
    ["Combien coûte un taxi pour la Gare de Lyon ou la Gare du Nord ?", "Vers ou depuis une gare, le prix est calculé au taximètre selon le tarif réglementé, avec une estimation communiquée à la réservation. Chez Seven Taxi, un minimum de course de {{minimumFare}} s'applique et un supplément de {{extraPassenger}} par passager s'ajoute à partir du 5e."],
    ["Existe-t-il un taxi 7 ou 8 places pour aller à la gare en famille ?", "Oui, le taxi van de Seven Taxi accueille jusqu'à 7 ou 8 passagers selon la configuration, avec leurs bagages. Indiquez à la réservation le nombre de personnes, de valises et les sièges enfants nécessaires."],
    ["Le chauffeur attend-il si mon train est en retard ?", "Oui : en nous donnant votre numéro de train, nous suivons son horaire et vous attendons même en cas de retard. Gardez votre téléphone joignable pour faciliter la prise en charge."],
    ["Peut-on réserver un taxi pour la gare depuis Bezons, Argenteuil ou Ermont ?", "Oui, Seven Taxi est basé autour de Bezons et Ermont, dans le Val-d'Oise, et dessert toutes les gares parisiennes. Réservez en ligne sur seventaxi.fr ou au 07 64 32 64 32."],
    ["Un taxi peut-il transporter une personne en fauteuil roulant jusqu'à la gare ?", "Oui, si la personne peut s'installer sur un siège : le passager s'installe sur un siège et son fauteuil, s'il est pliable, voyage dans le coffre. Le van n'est pas équipé pour voyager assis dans son fauteuil. Signalez-le à la réservation. Pour l'assistance en gare et à bord du train, renseignez-vous auprès de l'opérateur ferroviaire."],
    ["Faut-il arriver longtemps à l'avance pour un TGV ?", "Comptez au moins 30 minutes avant le départ, davantage en groupe ou avec beaucoup de bagages. Le numéro de voie est affiché peu avant le départ et l'accès au quai ferme quelques minutes avant."],
  ],
  sources: [
    { label: "SNCF Connect", href: "https://www.sncf-connect.com", note: "horaires et billets" },
    { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf", note: "infos pratiques des gares" },
    { label: "Eurostar", href: "https://www.eurostar.com" },
    RATP,
    IDFM,
    PREFECTURE,
  ],
};
