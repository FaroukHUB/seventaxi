import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, PARIS_AEROPORT, IDFM, RATP } from "../links";

export const article: MagArticle = {
  slug: "taxi-pmr-paris-fauteuil-roulant",
  category: "Pratique",
  title: "Taxi PMR à Paris : voyager en fauteuil roulant en van accessible",
  description:
    "Taxi PMR à Paris et en Île-de-France : van TPMR avec rampe arrière, ancrage homologué 4 points, jusqu'à 5 accompagnants, aéroports, gares, réservation et conseils pratiques.",
  intro:
    "Pour une personne en fauteuil roulant, un taxi accessible change tout : pas de transfert pénible du fauteuil au siège, pas de fauteuil à plier dans un coffre, et les proches voyagent dans le même véhicule. Que vous partiez de Bezons, d'Ermont, de La Défense ou du centre de Paris, vers un aéroport, une gare, un rendez-vous ou une sortie, voici comment fonctionne un taxi PMR, ce qu'il faut préciser à la réservation et quelles ressources officielles consulter pour préparer un déplacement accessible en Île-de-France.",
  image: "/images/mag/pmr-paris.jpg",
  imageAlt: "Van noir avec rampe d'accès arrière déployée et fauteuil roulant sur un trottoir parisien",
  readingMinutes: 15,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi PMR Paris",
    "taxi PMR Bezons",
    "taxi PMR Val-d'Oise",
    "taxi fauteuil roulant Paris",
    "taxi accessible fauteuil roulant Île-de-France",
    "taxi avec rampe pour fauteuil",
    "taxi PMR aéroport Roissy-CDG",
    "taxi PMR Orly",
    "taxi accessible gare de Lyon gare du Nord",
    "transport PMR Île-de-France",
    "van accessible fauteuil roulant avec accompagnants",
    "taxi van 7 places PMR",
    "taxi PMR La Défense",
    "réserver un taxi PMR à l'avance",
    "taxi pour fauteuil électrique Paris",
    "transfert aéroport personne à mobilité réduite",
  ],
  essentials: [
    "Plancher surbaissé et rampe d'accès arrière antidérapante : on monte par l'arrière sans quitter son fauteuil, manuel ou électrique.",
    "Le fauteuil est maintenu par un système d'ancrage homologué à 4 points et le passager porte une ceinture de sécurité dédiée.",
    "Configuration PMR : 1 passager en fauteuil roulant et jusqu'à 5 accompagnants dans le même véhicule.",
    "Précisez à la réservation le type de fauteuil (manuel ou électrique) et le nombre d'accompagnants.",
    "En avion comme en train, l'assistance PMR se demande à l'avance auprès de la compagnie ou de la SNCF.",
    "Entre Paris et Roissy-CDG ou Orly, les forfaits s'appliquent ; ailleurs, le prix est donné sur estimation à la réservation.",
  ],
  sections: [
    {
      title: "Pourquoi un taxi PMR plutôt qu'un taxi classique ?",
      paragraphs: [
        "Dans une berline ou un taxi classique, une personne en fauteuil roulant doit le plus souvent se transférer sur un siège, puis le fauteuil est plié et rangé dans le coffre. Pour beaucoup de passagers, ce transfert est fatigant, parfois douloureux, et tout simplement impossible avec un fauteuil électrique, lourd et non pliable. Un taxi PMR, c'est-à-dire un véhicule spécialement aménagé pour le Transport de Personnes à Mobilité Réduite (TPMR), supprime cette étape : on monte à bord dans son propre fauteuil.",
        "Le taxi van accessible présente un autre avantage, souvent sous-estimé : la place. Notre van accueille 1 passager en fauteuil roulant et jusqu'à 5 accompagnants, avec un espace généreux pour les bagages ou le matériel médical, ce qui évite de devoir commander deux véhicules pour une même famille ou un petit groupe.",
        "Enfin, le taxi PMR offre un trajet porte à porte. Pas de correspondance, pas de station sans ascenseur, pas de quai à franchir : le véhicule vient vous chercher à l'adresse indiquée et vous dépose au plus près de votre destination, que ce soit un terminal d'aéroport, une gare, un hôpital, un hôtel ou le domicile d'un proche.",
      ],
    },
    {
      title: "Comment se déroule la montée à bord d'un taxi accessible",
      paragraphs: [
        "La montée dans un van PMR suit toujours les mêmes étapes. Elles prennent quelques minutes : mieux vaut les intégrer à votre horaire, surtout avant un train ou un vol.",
      ],
      list: [
        "Le van se gare de façon à laisser assez de place derrière le véhicule pour déployer la rampe.",
        "La rampe arrière antidérapante est dépliée jusqu'au sol.",
        "Le passager monte par l'arrière dans son fauteuil, manuel ou électrique, grâce au plancher surbaissé.",
        "Le fauteuil est immobilisé par le système d'ancrage homologué à 4 points.",
        "La ceinture de sécurité dédiée du passager est bouclée, les accompagnants s'installent sur les sièges rabattables latéraux et la banquette avant.",
        "À l'arrivée, les mêmes opérations sont faites en sens inverse, sans précipitation.",
      ],
      ordered: true,
      image: { src: "/images/mag/pmr-fixation.jpg", alt: "Fauteuil roulant maintenu par un système d'ancrage dans un van accessible", caption: "Le fauteuil est maintenu par un ancrage homologué à 4 points avant le départ (image d'illustration)." },
      tips: [
        "Pensez au lieu de prise en charge : une rue très étroite, un stationnement en épi ou une pente forte peuvent compliquer le déploiement de la rampe. Si vous connaissez un endroit plus dégagé à proximité, indiquez-le à la réservation.",
      ],
    },
    {
      title: "Quel fauteuil roulant peut-on transporter ?",
      paragraphs: [
        "Le van accueille les fauteuils roulants manuels comme électriques. Grâce au plancher surbaissé et à la rampe arrière antidérapante, le passager embarque directement par l'arrière sans quitter son fauteuil, qui est ensuite maintenu par un système d'ancrage homologué à 4 points, avec une ceinture de sécurité dédiée.",
        "Quelques informations nous aident tout de même à préparer la course. Le tableau ci-dessous résume ce qu'il est utile de nous indiquer selon votre situation : mieux vaut une question en amont qu'une surprise sur le trottoir.",
      ],
      table: {
        caption: "Informations à communiquer selon le type de fauteuil",
        head: ["Type de fauteuil", "À préciser à la réservation", "Remarque"],
        rows: [
          ["Fauteuil manuel", "Besoin ou non d'être poussé, nombre d'accompagnants", "Montée par la rampe arrière, ancrage 4 points"],
          ["Fauteuil manuel pliant", "Souhait de voyager dans le fauteuil ou sur un siège", "Si le passager préfère un siège, indiquez-le à la réservation"],
          ["Fauteuil électrique", "Type de fauteuil, autonomie ou besoin d'aide", "Accepté : montée par la rampe arrière, ancrage 4 points"],
          ["Fauteuil coquille ou de confort", "Type de fauteuil et besoins particuliers du passager", "Décrivez-le à la réservation, nous vous répondons"],
          ["Scooter de mobilité", "Modèle et dimensions", "Contactez-nous avant de réserver"],
        ],
      },
    },
    {
      title: "Réserver un taxi PMR : les informations à nous donner",
      paragraphs: [
        "Pour que le véhicule soit prêt et que le trajet se passe sereinement, plus la demande est précise, mieux c'est. Vous pouvez réserver en ligne sur seventaxi.fr ou nous appeler au 07 64 32 64 32. Le paiement se fait en ligne ou à bord.",
        "Réserver à l'avance est fortement conseillé pour un taxi PMR : le van accessible doit être disponible au bon moment, et certaines vérifications (type de fauteuil, nombre d'accompagnants, accès au lieu de prise en charge) demandent un peu de temps.",
      ],
      list: [
        "le type de fauteuil (manuel, électrique, coquille) ;",
        "si le passager reste dans son fauteuil ou peut s'installer sur un siège ;",
        "le nombre d'accompagnants, en précisant les enfants et leur âge (siège enfant ou rehausseur) ;",
        "les bagages : valises, sac médical, déambulateur, matériel respiratoire, etc. ;",
        "l'adresse exacte, l'étage, la présence d'un ascenseur et les éventuelles marches au départ comme à l'arrivée ;",
        "pour un vol : numéro de vol, aéroport et terminal, et si une assistance aéroport a été demandée ;",
        "pour un train : gare, numéro du train et heure de départ ou d'arrivée ;",
        "la présence d'un chien guide ou d'assistance.",
      ],
      tips: [
        "Si l'horaire change (vol retardé, rendez-vous déplacé), prévenez-nous dès que possible : pour un vol, le numéro de vol permet de suivre l'heure d'arrivée réelle.",
      ],
    },
    {
      title: "Accompagnants, bagages, famille : un taxi van pour tout le monde",
      paragraphs: [
        "C'est l'un des points forts d'un taxi van TPMR : la personne en fauteuil ne voyage pas seule dans un véhicule tandis que la famille suit dans un autre. Conjoint, parents, enfants, aidant ou auxiliaire de vie peuvent monter dans le même taxi familial, par les portes latérales coulissantes. Climatisation multizone et vitres teintées rendent le trajet confortable pour tous.",
        "En configuration PMR, le van accueille 1 passager en fauteuil roulant et jusqu'à 5 accompagnants, installés sur les sièges rabattables latéraux et la banquette avant. Sans fauteuil, sièges dépliés et rampe rabattue en plancher plat, il transporte jusqu'à 7 passagers assis, hors chauffeur. Indiquez-nous le nombre total de personnes : si le groupe est trop nombreux pour un seul véhicule, nous vous le dirons dès la réservation.",
        "Le van offre aussi un espace généreux pour les bagages ou le matériel médical : valises pour un départ en vacances, fauteuil de secours, déambulateur, poussette, matériel respiratoire. Décrivez vos bagages à la réservation pour que nous préparions le trajet en conséquence.",
      ],
      tips: [
        "À partir du 5e passager, un supplément de {{extraPassenger}} par passager s'applique, comme pour tout trajet en taxi van.",
      ],
    },
    {
      title: "Taxi PMR aéroport : Roissy-CDG, Orly et Beauvais",
      paragraphs: [
        "Le transfert aéroport est l'un des trajets les plus demandés en taxi PMR. Entre les valises, l'heure d'enregistrement et l'assistance à coordonner, un trajet direct en van accessible jusqu'au terminal simplifie beaucoup la journée. Nous desservons Roissy-Charles-de-Gaulle et Orly, ainsi que Beauvais sur demande.",
        "Dans les aéroports européens, les personnes handicapées et à mobilité réduite bénéficient d'une assistance gratuite, prévue par le règlement européen (CE) n° 1107/2006. Cette assistance se demande auprès de la compagnie aérienne (ou de l'agence qui a vendu le billet), au moins 48 heures avant le vol. C'est l'aéroport qui la met en œuvre : accueil à un point de rendez-vous, accompagnement à l'enregistrement, aux contrôles et jusqu'à l'avion.",
        "Au retour, l'assistance vous accompagne de l'avion jusqu'à la sortie. Donnez-nous votre numéro de vol et votre terminal : nous suivons l'heure d'arrivée et vous retrouvons à la sortie convenue. Prévoyez que le passage des formalités et la récupération des bagages peuvent prendre plus de temps avec une assistance.",
      ],
      list: [
        "Demandez l'assistance PMR à votre compagnie au moins 48 heures avant le vol.",
        "Réservez le taxi PMR en indiquant numéro de vol, aéroport et terminal.",
        "Prévoyez une marge confortable : l'embarquement des passagers assistés commence souvent avant les autres.",
        "Gardez à portée de main les documents de voyage et les informations sur votre fauteuil (type, batterie pour un fauteuil électrique) demandées par la compagnie.",
      ],
      ordered: true,
      tips: [
        "Pour un fauteuil électrique, la compagnie aérienne demande généralement des informations sur la batterie avant le vol. Renseignez-vous auprès d'elle lors de la demande d'assistance.",
        "Orly est également desservi par la ligne 14 du métro, entièrement accessible ; pour Roissy-CDG, le RER B reste la liaison ferroviaire principale. Le taxi évite les correspondances, les bagages à porter et les attentes sur les quais.",
      ],
      links: [
        { ...PARIS_AEROPORT, note: "terminaux, accès et informations sur l'assistance PMR" },
        { label: "Ministère de la Transition écologique — droits des passagers aériens handicapés", href: "https://www.ecologie.gouv.fr", note: "règlement européen et assistance PMR" },
        { label: "Mon Parcours Handicap", href: "https://www.monparcourshandicap.gouv.fr", note: "voyager en avion ou en train avec un handicap" },
      ],
    },
    {
      title: "Gares parisiennes en fauteuil roulant : taxi et assistance SNCF",
      paragraphs: [
        "Gare de Lyon, gare du Nord, gare de l'Est, gare Montparnasse, gare Saint-Lazare, gare d'Austerlitz : les grandes gares parisiennes sont vastes, et rejoindre le bon quai avec un fauteuil et des bagages demande de l'organisation. Le taxi PMR vous dépose devant la gare, au plus près de l'entrée.",
        "Pour la suite, SNCF Gares & Connexions propose un service d'assistance en gare pour les personnes handicapées ou à mobilité réduite, appelé Assist'enGare. Il se réserve à l'avance ; selon les conditions publiées par la SNCF, la demande peut être faite jusqu'à 24 heures avant le départ du train. Le service accompagne le voyageur du point de rendez-vous jusqu'à sa place dans le train, et inversement à l'arrivée.",
        "Indiquez-nous la gare, le numéro du train et l'heure : nous calculons l'horaire de prise en charge en tenant compte du temps nécessaire pour la montée à bord, du trafic et du délai de présentation au point d'accueil de l'assistance.",
      ],
      links: [
        { label: "SNCF Gares & Connexions — Assist'enGare", href: "https://www.garesetconnexions.sncf", note: "réserver une assistance en gare" },
        { label: "SNCF Voyageurs — accessibilité", href: "https://www.sncf-voyageurs.com", note: "services pour les voyageurs handicapés" },
      ],
    },
    {
      title: "Tarifs d'un taxi PMR : forfaits aéroport et devis",
      paragraphs: [
        "Un taxi PMR se réserve comme un autre trajet Seven Taxi. Entre Paris et les aéroports de Roissy-CDG et d'Orly, les forfaits s'appliquent, selon que l'adresse se trouve sur la rive droite ou la rive gauche de la Seine. Pour tous les autres trajets (Val-d'Oise, Hauts-de-Seine, banlieue, Beauvais, hôpitaux, Versailles, Disneyland), le prix vous est communiqué sur estimation au moment de la réservation.",
      ],
      table: {
        caption: "Repères tarifaires Seven Taxi",
        head: ["Trajet", "Prix", "Remarque"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}", "Forfait"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}", "Forfait"],
          ["Orly ↔ Paris rive droite", "{{orlyRiveDroite}}", "Forfait"],
          ["Orly ↔ Paris rive gauche", "{{orlyRiveGauche}}", "Forfait"],
          ["Passager supplémentaire", "{{extraPassenger}}", "Par passager à partir du 5e"],
          ["Autres trajets", "Sur estimation", "Minimum de course : {{minimumFare}}"],
          ["Réservation", "{{bookingFee}}", "Majoration de réservation éventuelle"],
        ],
      },
      tips: [
        "Si votre trajet relève d'un transport médical prescrit et pris en charge par l'Assurance Maladie, renseignez-vous avant auprès de votre caisse : ce remboursement passe par des transporteurs spécifiques (ambulance, VSL, taxi conventionné).",
      ],
    },
    {
      title: "Taxi PMR, PAM, VSL, ambulance : quelle différence ?",
      paragraphs: [
        "En Île-de-France, plusieurs solutions existent pour une personne en fauteuil roulant, et elles ne répondent pas aux mêmes besoins. Le taxi PMR est un transport à la demande, réservable par tous, pour tout motif : vacances, rendez-vous, visite, aéroport ou gare. D'autres services sont réservés à certains publics ou à certains motifs.",
        "Le service PAM (Pour Aider à la Mobilité), organisé par Île-de-France Mobilités avec les départements, propose un transport à la demande pour les personnes handicapées, sur inscription préalable et selon des conditions d'éligibilité. Le VSL et l'ambulance relèvent du transport sanitaire, sur prescription médicale. Le tableau suivant donne des repères généraux ; les conditions exactes sont à vérifier auprès des organismes concernés.",
      ],
      table: {
        caption: "Repères généraux sur les solutions de transport en fauteuil",
        head: ["Solution", "Pour qui ?", "Comment ?"],
        rows: [
          ["Taxi PMR (van avec rampe)", "Tout passager en fauteuil, avec ou sans accompagnants", "Réservation directe, tout motif de trajet"],
          ["PAM (Île-de-France)", "Personnes handicapées éligibles", "Inscription préalable, conditions fixées par le service"],
          ["VSL / taxi conventionné", "Patients en transport assis", "Prescription médicale, prise en charge possible"],
          ["Ambulance", "Patients nécessitant d'être allongés ou surveillés", "Prescription médicale"],
          ["Transports en commun", "Selon l'accessibilité de la ligne", "Voir l'information accessibilité d'IDFM et de la RATP"],
        ],
      },
      links: [
        { ...IDFM, note: "service PAM et accessibilité des transports" },
        { label: "Ameli (Assurance Maladie)", href: "https://www.ameli.fr", note: "transports médicaux et remboursement" },
      ],
    },
    {
      title: "Se déplacer en fauteuil à Paris : ce qu'il faut savoir sur les transports",
      paragraphs: [
        "Le réseau de transports en commun parisien progresse en accessibilité, mais reste inégal pour un usager en fauteuil roulant. La plupart des stations historiques du métro ne disposent pas d'ascenseur, alors que la ligne 14 a été conçue accessible de bout en bout. Les bus et les tramways sont, dans leur grande majorité, équipés pour accueillir des fauteuils. Côté RER et Transilien, l'accessibilité dépend des gares.",
        "Pour un trajet du quotidien, ces lignes peuvent suffire. En revanche, dès qu'il y a des bagages, une correspondance, un horaire à respecter ou un trajet de banlieue à banlieue, comme entre Bezons et Orly, le taxi PMR redevient souvent la solution la plus simple. Avant de partir, consultez l'information accessibilité et l'état des ascenseurs sur les sites officiels.",
      ],
      list: [
        "Infomobi, le service d'Île-de-France Mobilités dédié à l'accessibilité, renseigne sur les lignes et les gares accessibles.",
        "Les sites de la RATP et d'Île-de-France Mobilités signalent les ascenseurs hors service et les perturbations.",
        "Les applications officielles permettent souvent de filtrer les itinéraires accessibles.",
      ],
      links: [
        { label: "Infomobi (Île-de-France Mobilités)", href: "https://www.infomobi.com", note: "accessibilité des transports franciliens" },
        RATP,
      ],
    },
    {
      title: "Sorties et visites accessibles à Paris et en Île-de-France",
      paragraphs: [
        "Un taxi accessible ouvre aussi la porte aux sorties : musées, monuments, spectacles, restaurants, promenades au bord de la Seine. De nombreux grands sites parisiens publient des informations détaillées sur leur accessibilité : entrées adaptées, ascenseurs, prêt de fauteuils, places réservées. Consultez la page accessibilité du site officiel de chaque lieu avant de vous déplacer, car les conditions peuvent évoluer, notamment en cas de travaux.",
        "Le label d'État Tourisme & Handicap identifie des lieux de visite, hébergements et restaurants qui ont fait l'objet d'une évaluation de leur accessibilité. Les offices de tourisme le mentionnent souvent dans leurs listes de visites.",
        "Pour une excursion plus longue, au château de Versailles, à Disneyland Paris ou dans un autre site d'Île-de-France, le taxi van permet de voyager avec toute la famille et de prendre le temps nécessaire à l'arrivée comme au départ. Le prix de ces trajets est donné sur estimation à la réservation.",
      ],
      links: [
        { ...OT_PARIS, note: "sites et visites accessibles à Paris" },
        { ...VISIT_REGION, note: "idées de sorties en Île-de-France" },
        { label: "Château de Versailles", href: "https://www.chateauversailles.fr", note: "informations pratiques et accessibilité" },
      ],
    },
    {
      title: "Taxi PMR à Bezons, Ermont, La Défense et dans le Val-d'Oise",
      paragraphs: [
        "Seven Taxi est basé autour de Bezons et d'Ermont, dans le Val-d'Oise. Nous assurons des trajets en taxi PMR au départ de ces communes et des villes voisines vers Paris, La Défense, les aéroports, les gares parisiennes ou les établissements de santé de la région.",
        "Un départ depuis la banlieue est souvent le cas où le taxi accessible fait la plus grande différence : les transports en commun y imposent fréquemment plusieurs correspondances, et toutes les gares ne sont pas équipées pour les fauteuils. Avec un van PMR, le trajet se fait d'une seule traite, de votre porte à votre destination.",
        "Pour un trajet régulier (rendez-vous hebdomadaire, séances, trajets domicile-travail), parlez-nous de votre besoin : nous vous indiquerons ce qu'il est possible d'organiser.",
      ],
    },
    {
      title: "Le jour du trajet : nos conseils pratiques",
      list: [
        "Soyez prêt quelques minutes avant l'heure convenue, surtout si un ascenseur ou un trajet dans un hall est nécessaire.",
        "Pour un fauteuil électrique, vérifiez que la batterie est chargée et que le fauteuil est en mode débrayé si besoin.",
        "Gardez à portée de main les médicaments, papiers et objets utiles pendant le trajet.",
        "Signalez au chauffeur toute sensibilité particulière : douleur, besoin de rouler doucement, pause éventuelle sur un long trajet.",
        "En cas de retard ou d'imprévu, appelez-nous au 07 64 32 64 32.",
      ],
      tips: [
        "Prévoyez toujours un peu plus de temps qu'avec un taxi classique : la montée et l'ancrage du fauteuil prennent quelques minutes, au départ comme à l'arrivée.",
      ],
    },
    {
      title: "Ressources officielles pour un voyage accessible",
      paragraphs: [
        "Pour préparer une sortie, un séjour ou un voyage accessible en Île-de-France, ces sites officiels donnent des informations fiables et à jour :",
      ],
      links: [
        { label: "Infomobi (Île-de-France Mobilités)", href: "https://www.infomobi.com", note: "accessibilité des transports franciliens" },
        { label: "Mon Parcours Handicap", href: "https://www.monparcourshandicap.gouv.fr", note: "portail public d'information sur le handicap" },
        { label: "Service-Public.fr", href: "https://www.service-public.fr", note: "carte mobilité inclusion et droits" },
        { label: "Paris Aéroport — assistance PMR", href: "https://www.parisaeroport.fr" },
        { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf", note: "assistance en gare" },
        OT_PARIS,
      ],
    },
  ],
  faq: [
    ["Peut-on rester dans son fauteuil roulant pendant le trajet en taxi ?", "Oui, c'est tout l'intérêt d'un van avec rampe. Le passager monte par l'arrière dans son fauteuil, qui est ensuite maintenu par un système d'ancrage homologué à 4 points, et il porte une ceinture de sécurité dédiée pendant tout le trajet."],
    ["Les taxis PMR acceptent-ils les fauteuils électriques ?", "Oui. Le van accueille les fauteuils roulants manuels comme électriques : grâce au plancher surbaissé et à la rampe arrière, le passager embarque directement par l'arrière, et le fauteuil est maintenu par un ancrage homologué à 4 points. Précisez simplement le type de fauteuil à la réservation."],
    ["Combien d'accompagnants peuvent voyager dans un taxi PMR ?", "En configuration PMR, le van accueille 1 passager en fauteuil roulant et jusqu'à 5 accompagnants. Sans fauteuil, il transporte jusqu'à 7 passagers assis, hors chauffeur. Un supplément de {{extraPassenger}} par passager s'applique à partir du 5e."],
    ["Comment réserver un taxi PMR à Paris ?", "Vous pouvez réserver en ligne sur seventaxi.fr ou par téléphone au 07 64 32 64 32. Donnez le type de fauteuil, le nombre de passagers, les bagages et l'adresse exacte, ainsi que le numéro de vol ou de train si besoin."],
    ["Faut-il réserver un taxi PMR à l'avance ?", "C'est fortement conseillé. Le véhicule accessible doit être disponible à l'heure voulue, et certaines vérifications, comme l'accès au lieu de prise en charge, demandent un peu de temps."],
    ["Combien coûte un taxi PMR entre Paris et Roissy-CDG ?", "Le forfait Seven Taxi est de {{cdgRiveDroite}} pour Paris rive droite et de {{cdgRiveGauche}} pour Paris rive gauche. Un supplément de {{extraPassenger}} par passager s'applique à partir du 5e."],
    ["Quel est le prix d'un taxi PMR entre Paris et Orly ?", "Le forfait Seven Taxi est de {{orlyRiveDroite}} pour Paris rive droite et de {{orlyRiveGauche}} pour Paris rive gauche. Pour un départ hors de Paris, par exemple depuis le Val-d'Oise, le prix est donné sur estimation à la réservation."],
    ["Comment demander une assistance PMR à l'aéroport de Roissy ou d'Orly ?", "L'assistance est gratuite et se demande auprès de votre compagnie aérienne, ou de l'agence qui a vendu le billet, au moins 48 heures avant le vol. Elle est ensuite mise en œuvre par l'aéroport, du point d'accueil jusqu'à l'avion."],
    ["Existe-t-il une assistance pour les personnes en fauteuil dans les gares parisiennes ?", "Oui, SNCF Gares & Connexions propose le service Assist'enGare, à réserver à l'avance. Il accompagne le voyageur du point de rendez-vous jusqu'à sa place dans le train. Les modalités sont détaillées sur le site officiel."],
    ["Un taxi PMR est-il remboursé par la Sécurité sociale ?", "Une course de taxi PMR classique se règle comme une course de taxi. Le remboursement d'un transport médical concerne les transports prescrits et réalisés par des transporteurs agréés ou conventionnés : renseignez-vous auprès de l'Assurance Maladie."],
    ["Quelle différence entre un taxi PMR et le service PAM en Île-de-France ?", "Le PAM est un service public de transport à la demande pour les personnes handicapées, sur inscription et selon des conditions d'éligibilité. Le taxi PMR se réserve directement, pour tout motif de déplacement, avec vos accompagnants."],
    ["Peut-on prendre un taxi PMR depuis Bezons ou le Val-d'Oise ?", "Oui, Seven Taxi est basé autour de Bezons et d'Ermont. Nous assurons des trajets PMR vers Paris, La Défense, les aéroports et les gares, avec un prix donné sur estimation hors forfaits."],
    ["Comment payer un taxi PMR ?", "Le paiement se fait en ligne au moment de la réservation ou à bord du véhicule, comme pour tous les trajets Seven Taxi."],
    ["Le métro parisien est-il accessible en fauteuil roulant ?", "La plupart des stations historiques ne sont pas équipées d'ascenseurs, mais la ligne 14 est entièrement accessible, et les bus et tramways le sont très largement. Consultez Infomobi avant de partir pour connaître les lignes et gares accessibles."],
  ],
  sources: [
    { label: "Infomobi", href: "https://www.infomobi.com" },
    OT_PARIS,
    PARIS_AEROPORT,
    IDFM,
    RATP,
    { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf" },
    { label: "Mon Parcours Handicap", href: "https://www.monparcourshandicap.gouv.fr" },
    { label: "Ministère de la Transition écologique", href: "https://www.ecologie.gouv.fr" },
  ],
};
