import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, PARIS_AEROPORT, IDFM, RATP } from "../links";

export const article: MagArticle = {
  slug: "taxi-pmr-paris-fauteuil-roulant",
  category: "Pratique",
  title: "Taxi PMR à Paris : un van spacieux pour les personnes à mobilité réduite",
  description:
    "Taxi PMR à Paris et dans le Val-d'Oise : seniors, béquilles, fauteuil roulant pliant dans le coffre, accompagnants à bord, aéroports, gares et rendez-vous médicaux.",
  intro:
    "Se déplacer quand on a des difficultés à marcher demande de l'organisation : un senior qui ne peut plus prendre le métro, une personne en béquilles après une opération, une future maman fatiguée, ou un passager en fauteuil roulant qui peut s'installer sur un siège. Un taxi van spacieux simplifie beaucoup ces trajets : on s'assoit sur un siège confortable, le fauteuil pliant, le déambulateur ou le rollator voyage dans le grand coffre, et les proches montent dans le même véhicule. Que vous partiez de Bezons, d'Ermont, de La Défense ou du centre de Paris, vers un aéroport, une gare, un rendez-vous médical ou une sortie, voici comment se passe un trajet, ce qu'il faut préciser à la réservation et quelles ressources officielles consulter.",
  image: "/images/mag/pmr-coffre.jpg",
  imageAlt: "Van noir à portes arrière ouvertes avec un fauteuil roulant plié dans le coffre, dans une rue de Paris",
  readingMinutes: 14,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi PMR Paris",
    "taxi personne à mobilité réduite",
    "taxi fauteuil roulant pliant",
    "taxi senior",
    "taxi senior Paris",
    "transport mobilité réduite Val-d'Oise",
    "taxi PMR Bezons",
    "taxi PMR Ermont",
    "taxi personne âgée Val-d'Oise",
    "taxi avec grand coffre pour déambulateur",
    "taxi après opération",
    "taxi rendez-vous médical Paris",
    "taxi mobilité réduite aéroport Roissy-CDG",
    "taxi mobilité réduite Orly",
    "taxi van 7 places avec accompagnants",
    "taxi PMR La Défense",
  ],
  essentials: [
    "Le passager s'installe sur un siège du van ; le fauteuil roulant pliant, le déambulateur ou le rollator voyage dans le grand coffre.",
    "Le chauffeur peut aider à charger le fauteuil plié dans le coffre.",
    "Les accompagnants voyagent dans le même véhicule : le van compte 7 à 8 places.",
    "Précisez vos besoins à la réservation (mobilité, matériel, accompagnants) pour que nous nous organisions.",
    "Le fauteuil voyage plié dans le coffre : pour un fauteuil non pliable, il faut un véhicule spécialisé.",
    "Entre Paris et Roissy-CDG ou Orly, les forfaits s'appliquent ; ailleurs, le prix est donné sur estimation à la réservation.",
  ],
  sections: [
    {
      title: "Un taxi pour qui ? Les personnes à mobilité réduite au sens large",
      paragraphs: [
        "On associe souvent « PMR » au seul fauteuil roulant. En réalité, une personne à mobilité réduite, c'est aussi un senior qui marche lentement ou avec une canne, une personne en béquilles ou avec une attelle après une intervention, une femme enceinte, un patient fatigué par un traitement, ou quelqu'un qui se déplace avec un déambulateur. Pour tous ces passagers, les transports en commun deviennent vite compliqués : escaliers, correspondances, attente debout, foule aux heures de pointe.",
        "Notre van s'adresse à ces situations. Le passager s'assoit sur un siège classique du véhicule, et le matériel qui l'aide à se déplacer (fauteuil roulant pliant, déambulateur, rollator, cannes) est rangé dans le coffre. Les personnes en fauteuil roulant capables de passer du fauteuil au siège, seules ou avec l'aide d'un proche, peuvent ainsi voyager avec leur fauteuil plié à l'arrière.",
        "Soyons clairs dès le départ : le van n'est pas un véhicule aménagé pour voyager en restant assis sur son fauteuil roulant. Si c'est votre besoin, la section consacrée aux autres solutions de transport vous oriente vers les services adaptés.",
      ],
      list: [
        "seniors et personnes âgées qui ne souhaitent plus prendre le métro ou le RER ;",
        "personnes en béquilles, avec une attelle ou en convalescence après une opération ;",
        "femmes enceintes, notamment pour un rendez-vous médical ou le jour de la maternité ;",
        "passagers en fauteuil roulant manuel pliant, capables de s'installer sur un siège ;",
        "personnes qui se déplacent avec un déambulateur ou un rollator ;",
        "familles qui accompagnent un proche fragile et veulent voyager ensemble.",
      ],
    },
    {
      title: "Pourquoi un taxi van plutôt qu'une berline ?",
      paragraphs: [
        "Dans une berline, tout est plus serré : des sièges bas dans lesquels il faut se laisser tomber, un coffre où un fauteuil plié prend presque toute la place, et rarement assez de sièges pour la famille. Un van de 7 ou 8 places offre davantage de volume, à la fois pour les passagers et pour le matériel.",
        "Le grand coffre permet de ranger un fauteuil roulant pliant et des bagages en même temps, ce qui est précieux pour un départ en vacances ou un retour d'hospitalisation. Et comme le van accueille plusieurs passagers, la personne à mobilité réduite ne voyage pas seule pendant que la famille suit dans un autre véhicule.",
        "Enfin, le taxi offre un trajet porte à porte. Pas de correspondance, pas de station sans ascenseur, pas de quai à franchir : le véhicule vient vous chercher à l'adresse indiquée et vous dépose au plus près de votre destination, que ce soit un terminal d'aéroport, une gare, un hôpital, un cabinet médical, un hôtel ou le domicile d'un proche.",
      ],
      table: {
        caption: "Berline ou van : ce qui change pour un passager à mobilité réduite",
        head: ["Critère", "Berline classique", "Taxi van Seven Taxi"],
        rows: [
          ["Places passagers", "Généralement 4", "7 à 8 places"],
          ["Coffre", "Fauteuil plié et peu de bagages", "Grand coffre : fauteuil pliant, déambulateur et valises"],
          ["Accompagnants", "Souvent un second véhicule nécessaire", "Toute la famille dans le même véhicule"],
          ["Accès à bord", "Portières classiques", "Large porte latérale coulissante"],
        ],
      },
    },
    {
      title: "Monter à bord : comment se passe la prise en charge",
      paragraphs: [
        "Le van dispose d'une large porte latérale coulissante qui dégage bien l'accès aux sièges. La prise en charge se déroule simplement, à votre rythme. Prévoyez quelques minutes de plus qu'avec un taxi classique, surtout avant un train ou un vol.",
      ],
      list: [
        "Le van se gare au plus près de votre porte, en fonction de la configuration de la rue.",
        "La porte latérale coulissante est ouverte pour dégager l'accès au siège.",
        "Le passager s'installe sur le siège, à son rythme, seul ou avec l'aide d'un proche.",
        "Le fauteuil roulant est plié, puis rangé dans le coffre avec le déambulateur ou les bagages ; le chauffeur peut aider à le charger.",
        "Chacun boucle sa ceinture de sécurité, les accompagnants s'installent sur les autres sièges.",
        "À l'arrivée, le matériel est sorti du coffre et le fauteuil déplié avant que le passager ne descende.",
      ],
      ordered: true,
      image: {
        src: "/images/mag/pmr-portiere.jpg",
        alt: "Porte latérale coulissante ouverte d'un van noir le long d'un trottoir parisien",
        caption: "Une large porte coulissante pour s'installer sur le siège (image d'illustration).",
      },
      tips: [
        "Pensez au lieu de prise en charge : une rue très étroite ou un stationnement difficile peuvent compliquer l'arrêt devant votre porte. Si vous connaissez un endroit plus dégagé à proximité, indiquez-le à la réservation.",
        "Si le passager a besoin d'un proche pour passer du fauteuil au siège, prévoyez que cette personne soit présente au départ comme à l'arrivée.",
      ],
    },
    {
      title: "Quel matériel peut voyager dans le coffre ?",
      paragraphs: [
        "Le coffre du van accueille le matériel de mobilité le plus courant, à condition qu'il puisse être plié ou qu'il soit de taille raisonnable. Le tableau ci-dessous résume ce qu'il est utile de nous indiquer. Dans le doute, posez la question avant le jour du trajet : mieux vaut vérifier en amont qu'avoir une surprise sur le trottoir.",
      ],
      table: {
        caption: "Matériel de mobilité : ce qu'il faut préciser à la réservation",
        head: ["Matériel", "À préciser", "Dans le van"],
        rows: [
          ["Fauteuil roulant manuel pliant", "Qu'il est pliable, et si le passager peut s'installer sur un siège", "Voyage plié dans le coffre"],
          ["Déambulateur ou rollator", "Modèle pliant ou non", "Voyage dans le coffre"],
          ["Cannes, béquilles", "Rien de particulier", "À l'intérieur ou dans le coffre"],
          ["Matériel médical (sac, appareil portable)", "Nature et encombrement", "Avec le passager ou dans le coffre selon le besoin"],
          ["Fauteuil électrique non pliable", "—", "Non adapté : voir les solutions spécialisées"],
          ["Passager qui doit rester sur son fauteuil", "—", "Non adapté : voir les solutions spécialisées"],
        ],
      },
    },
    {
      title: "Réserver : les informations à nous donner",
      paragraphs: [
        "Plus la demande est précise, plus le trajet se passe sereinement. Vous pouvez réserver en ligne sur seventaxi.fr ou nous appeler au 07 64 32 64 32. Le paiement se fait en ligne ou à bord. Précisez vos besoins à la réservation pour que nous nous organisions.",
        "Réserver à l'avance est fortement conseillé, en particulier pour un vol, un train ou un rendez-vous médical à heure fixe : cela nous permet de prévoir le temps nécessaire à la prise en charge.",
      ],
      list: [
        "la situation du passager : difficulté à marcher, béquilles, fauteuil roulant, capacité à s'installer sur un siège ;",
        "le matériel à transporter : fauteuil roulant pliant, déambulateur, rollator, cannes ;",
        "le nombre d'accompagnants, en précisant les enfants et leur âge (siège enfant ou rehausseur) ;",
        "les bagages : valises, sac médical, etc. ;",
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
        "C'est l'un des points forts d'un taxi van 7 places : la personne à mobilité réduite voyage avec ses proches. Conjoint, parents, enfants, aidant ou auxiliaire de vie peuvent monter dans le même véhicule, ce qui rassure le passager et simplifie l'organisation à l'arrivée.",
        "Indiquez-nous simplement le nombre total de personnes et le matériel à emporter : nous vous répondrons clairement sur ce qui tient dans le van. Si le groupe est trop nombreux pour un seul véhicule, nous vous le dirons dès la réservation.",
        "Le grand coffre est également précieux pour un voyage : valises pour un départ en vacances, fauteuil roulant pliant, déambulateur, poussette ou sac médical. Là encore, décrivez vos bagages pour que nous puissions vérifier que tout tient en même temps.",
      ],
      tips: [
        "À partir du 5e passager, un supplément de {{extraPassenger}} par passager s'applique, comme pour tout trajet en taxi van.",
      ],
    },
    {
      title: "Taxi mobilité réduite pour l'aéroport : Roissy-CDG, Orly et Beauvais",
      paragraphs: [
        "Le transfert aéroport est l'un des trajets les plus demandés par les personnes à mobilité réduite. Entre les valises, l'heure d'enregistrement et l'assistance à coordonner, un trajet direct jusqu'au terminal simplifie beaucoup la journée. Nous desservons Roissy-Charles-de-Gaulle et Orly, ainsi que Beauvais sur demande.",
        "Dans les aéroports européens, les personnes handicapées et à mobilité réduite bénéficient d'une assistance gratuite, prévue par le règlement européen (CE) n° 1107/2006. Cette assistance se demande auprès de la compagnie aérienne (ou de l'agence qui a vendu le billet), au moins 48 heures avant le vol. C'est l'aéroport qui la met en œuvre : accueil à un point de rendez-vous, accompagnement à l'enregistrement, aux contrôles et jusqu'à l'avion.",
        "Au retour, l'assistance vous accompagne de l'avion jusqu'à la sortie. Donnez-nous votre numéro de vol et votre terminal : nous suivons l'heure d'arrivée et vous retrouvons à la sortie convenue. Prévoyez que le passage des formalités et la récupération des bagages peuvent prendre plus de temps avec une assistance.",
      ],
      list: [
        "Demandez l'assistance PMR à votre compagnie au moins 48 heures avant le vol.",
        "Réservez le taxi en indiquant numéro de vol, aéroport, terminal et matériel à transporter.",
        "Prévoyez une marge confortable : l'embarquement des passagers assistés commence souvent avant les autres.",
        "Gardez à portée de main les documents de voyage et les informations sur votre fauteuil ou votre matériel demandées par la compagnie.",
      ],
      ordered: true,
      tips: [
        "Orly est également desservi par la ligne 14 du métro, entièrement accessible ; pour Roissy-CDG, le RER B reste la liaison ferroviaire principale. Le taxi évite les correspondances, les bagages à porter et les attentes sur les quais.",
      ],
      links: [
        { ...PARIS_AEROPORT, note: "terminaux, accès et informations sur l'assistance PMR" },
        { label: "Ministère de la Transition écologique — droits des passagers aériens handicapés", href: "https://www.ecologie.gouv.fr", note: "règlement européen et assistance PMR" },
        { label: "Mon Parcours Handicap", href: "https://www.monparcourshandicap.gouv.fr", note: "voyager en avion ou en train avec un handicap" },
      ],
    },
    {
      title: "Gares parisiennes : taxi et assistance SNCF",
      paragraphs: [
        "Gare de Lyon, gare du Nord, gare de l'Est, gare Montparnasse, gare Saint-Lazare, gare d'Austerlitz : les grandes gares parisiennes sont vastes, et rejoindre le bon quai avec des difficultés à marcher et des bagages demande de l'organisation. Le taxi vous dépose devant la gare, au plus près de l'entrée, et le chauffeur peut sortir le fauteuil plié du coffre.",
        "Pour la suite, SNCF Gares & Connexions propose un service d'assistance en gare pour les personnes handicapées ou à mobilité réduite, appelé Assist'enGare. Il se réserve à l'avance ; selon les conditions publiées par la SNCF, la demande peut être faite jusqu'à 24 heures avant le départ du train. Le service accompagne le voyageur du point de rendez-vous jusqu'à sa place dans le train, et inversement à l'arrivée.",
        "Indiquez-nous la gare, le numéro du train et l'heure : nous calculons l'horaire de prise en charge en tenant compte du temps nécessaire pour s'installer, du trafic et du délai de présentation au point d'accueil de l'assistance.",
      ],
      links: [
        { label: "SNCF Gares & Connexions — Assist'enGare", href: "https://www.garesetconnexions.sncf", note: "réserver une assistance en gare" },
        { label: "SNCF Voyageurs — accessibilité", href: "https://www.sncf-voyageurs.com", note: "services pour les voyageurs handicapés" },
      ],
    },
    {
      title: "Rendez-vous médicaux, hôpital, convalescence",
      paragraphs: [
        "Consultation chez un spécialiste, séance de kinésithérapie, examen à l'hôpital, sortie après une intervention : ces trajets tombent souvent au moment où l'on est le moins à l'aise pour marcher. Le taxi vous dépose devant l'entrée de l'établissement et vous reprend à l'heure convenue.",
        "Pour un retour après une opération, pensez à prévenir à la réservation si le passager a une jambe immobilisée, des béquilles ou un fauteuil pliant prêté par l'établissement : nous en tenons compte pour l'organisation du trajet. Un proche peut bien sûr voyager avec le patient.",
      ],
      tips: [
        "Si votre trajet relève d'un transport médical prescrit et pris en charge par l'Assurance Maladie, renseignez-vous avant auprès de votre caisse : ce remboursement passe par des transporteurs spécifiques (ambulance, VSL, taxi conventionné).",
      ],
    },
    {
      title: "Tarifs : forfaits aéroport et estimation",
      paragraphs: [
        "Un trajet pour une personne à mobilité réduite se réserve comme un autre trajet Seven Taxi. Entre Paris et les aéroports de Roissy-CDG et d'Orly, les forfaits s'appliquent, selon que l'adresse se trouve sur la rive droite ou la rive gauche de la Seine. Pour tous les autres trajets (Val-d'Oise, Hauts-de-Seine, banlieue, Beauvais, hôpitaux, Versailles, Disneyland), le prix vous est communiqué sur estimation au moment de la réservation.",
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
          ["Autres trajets", "Sur estimation", "Prix communiqué à la réservation"],
        ],
      },
    },
    {
      title: "Taxi van, PAM, VSL, ambulance : quelle solution choisir ?",
      paragraphs: [
        "En Île-de-France, plusieurs solutions existent pour les personnes à mobilité réduite, et elles ne répondent pas aux mêmes besoins. Notre taxi van convient aux passagers qui peuvent s'asseoir sur un siège, avec leur matériel pliant dans le coffre. Il se réserve directement, par tous, pour tout motif : vacances, rendez-vous, visite, aéroport ou gare.",
        "Le service PAM (Pour Aider à la Mobilité), organisé par Île-de-France Mobilités avec les départements, propose un transport à la demande pour les personnes handicapées, sur inscription préalable et selon des conditions d'éligibilité, avec des véhicules adaptés. Le VSL et l'ambulance relèvent du transport sanitaire, sur prescription médicale. Le tableau suivant donne des repères généraux ; les conditions exactes sont à vérifier auprès des organismes concernés.",
      ],
      table: {
        caption: "Repères généraux sur les solutions de transport",
        head: ["Solution", "Pour qui ?", "Comment ?"],
        rows: [
          ["Taxi van Seven Taxi", "Passagers capables de s'installer sur un siège, matériel pliant dans le coffre, avec ou sans accompagnants", "Réservation directe, tout motif de trajet"],
          ["PAM et transporteurs spécialisés", "Personnes handicapées éligibles, y compris celles qui ne peuvent pas quitter leur fauteuil", "Inscription préalable ou réservation auprès du service"],
          ["VSL / taxi conventionné", "Patients en transport assis", "Prescription médicale, prise en charge possible"],
          ["Ambulance", "Patients nécessitant d'être allongés ou surveillés", "Prescription médicale"],
          ["Transports en commun", "Selon l'accessibilité de la ligne", "Voir l'information accessibilité d'IDFM et de la RATP"],
        ],
      },
      links: [
        { ...IDFM, note: "service PAM et accessibilité des transports" },
        { label: "Infomobi (Île-de-France Mobilités)", href: "https://www.infomobi.com", note: "orientation vers les services de transport adaptés" },
        { label: "Ameli (Assurance Maladie)", href: "https://www.ameli.fr", note: "transports médicaux et remboursement" },
      ],
    },
    {
      title: "Se déplacer à Paris avec une mobilité réduite : les transports en commun",
      paragraphs: [
        "Le réseau de transports en commun parisien progresse en accessibilité, mais reste inégal pour une personne qui marche difficilement. La plupart des stations historiques du métro ne disposent pas d'ascenseur et imposent de nombreux escaliers, alors que la ligne 14 a été conçue accessible de bout en bout. Les bus et les tramways sont, dans leur grande majorité, plus faciles d'accès. Côté RER et Transilien, l'accessibilité dépend des gares.",
        "Pour un trajet du quotidien, ces lignes peuvent suffire. En revanche, dès qu'il y a des bagages, une correspondance, un horaire à respecter ou un trajet de banlieue à banlieue, comme entre Bezons et Orly, le taxi redevient souvent la solution la plus simple. Avant de partir, consultez l'information accessibilité et l'état des ascenseurs sur les sites officiels.",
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
        "Un taxi spacieux ouvre aussi la porte aux sorties : musées, monuments, spectacles, restaurants, promenades au bord de la Seine. De nombreux grands sites parisiens publient des informations détaillées sur leur accessibilité : entrées adaptées, ascenseurs, prêt de fauteuils, places réservées. Consultez la page accessibilité du site officiel de chaque lieu avant de vous déplacer, car les conditions peuvent évoluer, notamment en cas de travaux.",
        "Le label d'État Tourisme & Handicap identifie des lieux de visite, hébergements et restaurants qui ont fait l'objet d'une évaluation de leur accessibilité. Les offices de tourisme le mentionnent souvent dans leurs listes de visites.",
        "Pour une excursion plus longue, au château de Versailles, à Disneyland Paris ou dans un autre site d'Île-de-France, le taxi van permet de voyager avec toute la famille, d'emporter le fauteuil pliant pour la visite et de prendre le temps nécessaire à l'arrivée comme au départ. Le prix de ces trajets est donné sur estimation à la réservation.",
      ],
      links: [
        { ...OT_PARIS, note: "sites et visites accessibles à Paris" },
        { ...VISIT_REGION, note: "idées de sorties en Île-de-France" },
        { label: "Château de Versailles", href: "https://www.chateauversailles.fr", note: "informations pratiques et accessibilité" },
      ],
    },
    {
      title: "Transport mobilité réduite dans le Val-d'Oise : Bezons, Ermont, La Défense",
      paragraphs: [
        "Seven Taxi est basé autour de Bezons et d'Ermont, dans le Val-d'Oise. Nous assurons des trajets pour les personnes à mobilité réduite au départ de ces communes et des villes voisines vers Paris, La Défense, les aéroports, les gares parisiennes ou les établissements de santé de la région.",
        "Un départ depuis la banlieue est souvent le cas où le taxi fait la plus grande différence : les transports en commun y imposent fréquemment plusieurs correspondances, et toutes les gares ne sont pas équipées d'ascenseurs. Avec le van, le trajet se fait d'une seule traite, de votre porte à votre destination.",
        "Pour un trajet régulier (rendez-vous hebdomadaire, séances de soins, visites à un proche), parlez-nous de votre besoin : nous vous indiquerons ce qu'il est possible d'organiser.",
      ],
    },
    {
      title: "Le jour du trajet : nos conseils pratiques",
      list: [
        "Soyez prêt quelques minutes avant l'heure convenue, surtout si un ascenseur ou un trajet dans un hall est nécessaire.",
        "Préparez le fauteuil roulant ou le déambulateur pour qu'il puisse être plié rapidement (coussin, sacoche ou accessoires retirés).",
        "Gardez à portée de main les médicaments, papiers et objets utiles pendant le trajet, plutôt que dans le coffre.",
        "Signalez au chauffeur toute sensibilité particulière : douleur, besoin de rouler doucement, pause éventuelle sur un long trajet.",
        "En cas de retard ou d'imprévu, appelez-nous au 07 64 32 64 32.",
      ],
      tips: [
        "Prévoyez toujours un peu plus de temps qu'avec un taxi classique : s'installer et ranger le matériel prend quelques minutes, au départ comme à l'arrivée.",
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
    ["Peut-on voyager assis dans son fauteuil roulant dans votre van ?", "Non. Le van n'est pas équipé pour voyager assis dans son fauteuil roulant : le passager s'installe sur un siège et le fauteuil, s'il est pliable, voyage dans le coffre. Pour un fauteuil électrique non pliable ou un trajet en restant dans son fauteuil, il faut un véhicule TPMR spécialisé (renseignez-vous auprès d'Infomobi ou du service PAM en Île-de-France)."],
    ["Pouvez-vous transporter un fauteuil roulant pliant ?", "Oui. Le fauteuil roulant manuel pliant voyage plié dans le grand coffre du van, et le chauffeur peut aider à le charger. Le passager s'installe sur un siège pendant le trajet."],
    ["Votre taxi convient-il aux seniors et aux personnes âgées ?", "Oui. Le van permet de voyager assis confortablement, avec un déambulateur ou un rollator dans le coffre et un proche à bord. Précisez vos besoins à la réservation pour que nous nous organisions."],
    ["Puis-je prendre le taxi en béquilles ou après une opération ?", "Oui. Indiquez à la réservation que le passager est en béquilles, porte une attelle ou sort d'une intervention : nous en tenons compte pour l'organisation du trajet."],
    ["Combien d'accompagnants peuvent voyager avec la personne à mobilité réduite ?", "Le van compte 7 à 8 places. Indiquez le nombre total de personnes et le matériel à emporter à la réservation, nous vous dirons clairement ce qui est possible. Un supplément de {{extraPassenger}} par passager s'applique à partir du 5e."],
    ["Comment réserver un taxi PMR à Paris ?", "Vous pouvez réserver en ligne sur seventaxi.fr ou par téléphone au 07 64 32 64 32. Précisez la situation du passager, le matériel, le nombre de passagers, les bagages et l'adresse exacte, ainsi que le numéro de vol ou de train si besoin."],
    ["Combien coûte un taxi entre Paris et Roissy-CDG ?", "Le forfait Seven Taxi est de {{cdgRiveDroite}} pour Paris rive droite et de {{cdgRiveGauche}} pour Paris rive gauche. Un supplément de {{extraPassenger}} par passager s'applique à partir du 5e."],
    ["Quel est le prix d'un taxi entre Paris et Orly ?", "Le forfait Seven Taxi est de {{orlyRiveDroite}} pour Paris rive droite et de {{orlyRiveGauche}} pour Paris rive gauche. Pour un départ hors de Paris, par exemple depuis le Val-d'Oise, le prix est donné sur estimation à la réservation."],
    ["Comment demander une assistance PMR à l'aéroport de Roissy ou d'Orly ?", "L'assistance est gratuite et se demande auprès de votre compagnie aérienne, ou de l'agence qui a vendu le billet, au moins 48 heures avant le vol. Elle est ensuite mise en œuvre par l'aéroport, du point d'accueil jusqu'à l'avion."],
    ["Existe-t-il une assistance pour les personnes à mobilité réduite dans les gares parisiennes ?", "Oui, SNCF Gares & Connexions propose le service Assist'enGare, à réserver à l'avance. Il accompagne le voyageur du point de rendez-vous jusqu'à sa place dans le train. Les modalités sont détaillées sur le site officiel."],
    ["Un taxi pour personne à mobilité réduite est-il remboursé par la Sécurité sociale ?", "Une course Seven Taxi se règle comme une course de taxi. Le remboursement d'un transport médical concerne les transports prescrits et réalisés par des transporteurs agréés ou conventionnés : renseignez-vous auprès de l'Assurance Maladie."],
    ["Proposez-vous le transport de personnes à mobilité réduite dans le Val-d'Oise ?", "Oui, Seven Taxi est basé autour de Bezons et d'Ermont. Nous assurons des trajets vers Paris, La Défense, les aéroports, les gares et les établissements de santé, avec un prix donné sur estimation hors forfaits."],
    ["Comment payer la course ?", "Le paiement se fait en ligne au moment de la réservation ou à bord du véhicule, comme pour tous les trajets Seven Taxi."],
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
