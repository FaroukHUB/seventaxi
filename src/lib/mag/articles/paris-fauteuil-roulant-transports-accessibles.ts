import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "paris-fauteuil-roulant-transports-accessibles",
  category: "Pratique",
  title: "Paris en fauteuil roulant : quels transports sont vraiment accessibles ?",
  description:
    "Bus, tram, métro, RER, Transilien, PAM, taxis, aéroports : ce qui est vraiment accessible en fauteuil roulant à Paris en 2026, les démarches et délais.",
  intro:
    "Se déplacer à Paris en fauteuil roulant reste un exercice de préparation. La capitale a fait de vrais progrès, accélérés par les Jeux olympiques et paralympiques de 2024, mais l'accessibilité varie énormément d'un mode de transport à l'autre : les bus et les tramways sont très largement utilisables en autonomie, alors que le métro historique, construit à partir de 1900, reste en grande partie inaccessible. Entre les deux, le RER, les trains Transilien, les grandes gares, les aéroports, le service de transport à la demande PAM et les taxis accessibles obéissent chacun à des règles et à des délais de réservation différents. Ce guide fait le point, mode par mode, sur ce qui fonctionne réellement en décembre 2026, sur les démarches à anticiper (carte mobilité inclusion, assistance en gare ou à l'aéroport, réservation PAM), sur les tarifs pour les accompagnants et sur les outils pour préparer un itinéraire. Les chiffres cités proviennent des sites officiels (Île-de-France Mobilités, RATP, SNCF, Paris Aéroport, services de l'État) ; ils évoluent régulièrement, aussi nous vous invitons à les revérifier avant chaque déplacement important.",
  image: "/images/mag/guide-pmr-bus.jpg",
  imageAlt: "Bus urbain à plancher bas avec rampe d'accès déployée à un arrêt parisien",
  readingMinutes: 25,
  publishedAt: "2026-12-09",
  keywords: [
    "Paris fauteuil roulant transports",
    "transports accessibles Paris PMR",
    "métro Paris accessible fauteuil roulant",
    "ligne 14 accessible fauteuil",
    "bus RATP accessible fauteuil roulant",
    "tramway Paris accessible PMR",
    "RER A RER B gares accessibles",
    "Assist'enGare Transilien réservation",
    "Accès Plus Transilien",
    "assistance PMR gare SNCF Paris",
    "assistance PMR aéroport Roissy Orly",
    "PAM Île-de-France tarif réservation",
    "PAM 75 Paris",
    "taxi accessible fauteuil roulant Paris",
    "taxi chien guide obligation",
    "carte mobilité inclusion accompagnateur gratuit transport",
    "itinéraire accessible fauteuil Île-de-France Mobilités",
    "visiter Paris en fauteuil roulant",
    "label Tourisme et Handicap Paris",
  ],
  essentials: [
    "Bus : toutes les lignes de bus parisiennes de la RATP sont déclarées accessibles en fauteuil roulant (rampe à la porte du milieu), mais certains arrêts ne permettent pas encore de déployer la rampe ; en banlieue, la RATP indiquait 86 % de lignes accessibles en 2025.",
    "Tramways : le réseau de tramway est présenté par Île-de-France Mobilités et la RATP comme accessible en autonomie (plancher bas, quai de plain-pied).",
    "Métro : seule la ligne 14 est entièrement accessible de bout en bout ; au total, une trentaine de stations sur environ 300 le sont, essentiellement sur la ligne 14 et les prolongements récents.",
    "RER A et B : les 65 gares exploitées par la RATP sont déclarées accessibles ; présentez-vous au guichet pour être aidé. Sur le réseau SNCF (Transilien et RER), l'assistance se réserve via Assist'enGare, qui a remplacé Accès Plus Transilien.",
    "Grandes lignes SNCF : assistance gratuite à réserver auprès d'Assist'enGare de 90 jours à 24 heures avant le départ.",
    "Avion : prévenez la compagnie au moins 48 heures avant le départ pour que l'assistance de Paris Aéroport à Roissy-CDG et à Orly soit garantie ; ce service est gratuit.",
    "Accompagnateur : transport gratuit sur le réseau francilien si la carte porte la mention « besoin d'accompagnement », sinon réduction sur les titres à l'unité (à vérifier auprès d'Île-de-France Mobilités).",
  ],
  sections: [
    {
      title: "Paris en fauteuil roulant : le tableau d'ensemble",
      paragraphs: [
        "Pour comprendre l'accessibilité des transports parisiens, il faut garder en tête une distinction simple : les réseaux de surface (bus et tramways) ont été adaptés relativement facilement, en changeant les véhicules et en rehaussant les quais, alors que les réseaux souterrains anciens posent des difficultés techniques considérables. Les couloirs du métro historique sont étroits, souvent proches des fondations des immeubles, et l'installation d'ascenseurs y est parfois impossible sans travaux lourds. C'est pourquoi la loi de 2005 sur l'égalité des droits et des chances a admis une dérogation pour le métro parisien, au motif d'une « impossibilité technique avérée ».",
        "Le résultat est un réseau à deux vitesses. Une personne en fauteuil peut aujourd'hui traverser Paris en bus, rejoindre la banlieue proche en tramway, prendre le RER A ou B dans les gares de la RATP et emprunter la ligne 14 du métro de Saint-Denis Pleyel à l'aéroport d'Orly. En revanche, elle ne peut pas compter sur les quinze autres lignes de métro, sauf exceptions ponctuelles dans quelques stations récentes.",
        "Pour les trajets que les transports en commun ne couvrent pas, il existe des services spécialisés : le service PAM d'Île-de-France Mobilités (transport à la demande réservé aux personnes handicapées inscrites), les taxis accessibles (véhicules TPMR) et l'assistance proposée dans les gares et les aéroports. Chacun a ses conditions, que nous détaillons ci-dessous.",
      ],
      table: {
        caption: "Accessibilité en fauteuil roulant par mode de transport (situation fin 2026, à revérifier)",
        head: ["Mode de transport", "Accessibilité en fauteuil", "Réservation", "Coût pour l'usager"],
        rows: [
          ["Bus RATP dans Paris", "Toutes les lignes déclarées accessibles ; quelques arrêts non adaptés", "Non", "Tarif normal du réseau ; gratuité ou réduction possible pour l'accompagnateur"],
          ["Bus en banlieue", "Majorité des lignes accessibles (86 % des lignes RATP en 2025)", "Non", "Tarif normal du réseau"],
          ["Tramways", "Réseau présenté comme accessible en autonomie", "Non", "Tarif normal du réseau"],
          ["Métro ligne 14", "Entièrement accessible, de Saint-Denis Pleyel à Aéroport d'Orly", "Non", "Tarif normal du réseau"],
          ["Autres lignes de métro", "Très peu de stations accessibles (prolongements récents surtout)", "Non", "Tarif normal du réseau"],
          ["RER A et B (gares RATP)", "Gares déclarées accessibles ; aide d'un agent au guichet", "Non (se présenter au guichet)", "Tarif normal du réseau"],
          ["Transilien et RER (gares SNCF)", "Environ 195 gares accessibles selon Transilien", "Conseillée via Assist'enGare", "Assistance gratuite"],
          ["Trains grandes lignes", "Assistance en gare et à bord selon le train", "Assist'enGare, de 90 jours à 24 h avant", "Assistance gratuite ; billet au tarif applicable"],
          ["Service PAM", "Porte à porte, véhicules adaptés", "Oui, inscription préalable puis réservation", "De 2 € à 14 € selon la distance (grille en vigueur)"],
          ["Taxi accessible (TPMR)", "Montée en fauteuil par rampe ou élévateur", "Conseillée", "Compteur réglementé ou forfait aéroport"],
        ],
      },
      links: [
        { label: "Île-de-France Mobilités — les chiffres de l'accessibilité sur le réseau", href: "https://www.iledefrance-mobilites.fr/accessibilite-sur-le-reseau-ile-de-france-mobilites" },
        { label: "RATP — accessibilité des réseaux", href: "https://www.ratp.fr/accessibilite/accessibilite-des-reseaux" },
      ],
    },
    {
      title: "Les bus : le réseau le plus accessible, avec quelques réserves",
      paragraphs: [
        "Le bus est le mode de transport le plus pratique pour une personne en fauteuil à Paris. Selon la RATP, toutes les lignes de bus dans Paris sont déclarées accessibles aux personnes en fauteuil roulant, et Île-de-France Mobilités date cette accessibilité du réseau parisien de 2010. En banlieue, la RATP indiquait que 86 % des lignes étaient déclarées accessibles en 2025, les autres étant en cours d'aménagement. Les lignes exploitées par d'autres opérateurs en grande couronne ont leur propre calendrier.",
        "Concrètement, les bus disposent d'une rampe d'accès (souvent appelée palette) qui se déploie au niveau de la porte du milieu, ainsi que d'un emplacement réservé équipé d'une barre de maintien et d'un bouton de demande d'arrêt. Le bus peut aussi s'abaisser du côté du trottoir pour réduire la marche. On se place en principe dos à la route, frein du fauteuil serré, dans l'emplacement prévu.",
        "La principale limite tient aux arrêts. Une rampe ne peut être déployée que si le trottoir est assez large, assez haut et dégagé. La Ville de Paris a reconnu qu'en 2021 seul un arrêt sur deux permettait de déployer la rampe dans de bonnes conditions, et elle a engagé depuis un programme de diagnostic et de travaux pour rendre accessibles les arrêts « partout où c'est possible ». Les arrêts qui ne le sont pas sont signalés par un pictogramme sur les plans de ligne disponibles sur ratp.fr.",
      ],
      list: [
        "Faites signe au conducteur à l'approche du bus pour qu'il s'arrête au plus près du trottoir et déploie la rampe.",
        "Montez et descendez par la porte du milieu, où se trouve la rampe.",
        "Utilisez le bouton de demande d'arrêt placé près de l'emplacement réservé pour signaler que vous descendez au prochain arrêt.",
        "Vérifiez sur le plan de la ligne que vos arrêts de départ et d'arrivée sont bien accessibles.",
        "Évitez si possible les heures de pointe : l'emplacement réservé peut être occupé par des poussettes ou des voyageurs debout.",
        "En cas de travaux ou de déviation, l'arrêt provisoire peut ne pas être adapté : consultez l'info trafic avant de partir.",
      ],
      tips: [
        "L'Office de tourisme de Paris signale que les lignes 40 et 48 ne sont pas entièrement accessibles : si votre trajet passe par Montmartre ou par ces lignes, vérifiez l'itinéraire à l'avance ou prévoyez une alternative.",
        "Le calculateur d'itinéraire d'Île-de-France Mobilités ne repère pas encore tous les arrêts de bus non conformes : il est utile de croiser le résultat avec le plan de ligne.",
      ],
      links: [
        { label: "RATP — se déplacer en fauteuil roulant", href: "https://www.ratp.fr/accessibilite/fauteuil-roulant" },
        { label: "Ville de Paris — des arrêts de bus rendus accessibles partout où c'est possible", href: "https://www.paris.fr/pages/des-arrets-de-bus-rendus-accessibles-partout-ou-c-est-possible-26866" },
      ],
    },
    {
      title: "Les tramways : accessibles en autonomie",
      paragraphs: [
        "Les tramways franciliens ont été conçus dès l'origine, ou réaménagés, pour être utilisables en fauteuil. Les rames sont à plancher bas et les quais sont à la même hauteur que le plancher, ce qui permet de monter sans rampe ni aide. La RATP indique que toutes ses lignes de tramway sont accessibles aux personnes en fauteuil roulant en toute autonomie, et la politique d'accessibilité d'Île-de-France Mobilités présente le réseau de tramway comme entièrement accessible.",
        "Les chiffres publiés varient légèrement selon les sources et le périmètre retenu (Île-de-France Mobilités a par exemple évoqué 98 % des lignes de tramway urbaines, en signalant que le tram-train T14 n'était pas encore entièrement accessible). Pour un trajet dans Paris, les lignes T3a et T3b, qui longent les boulevards des Maréchaux tout autour de la capitale, sont particulièrement utiles : elles permettent de passer d'un quartier périphérique à l'autre et croisent de nombreuses lignes de bus.",
        "Les stations de tramway sont généralement accessibles depuis le trottoir par un passage piéton abaissé. Restez toutefois attentif à l'espace entre le quai et la rame, qui peut varier légèrement, et aux traversées de voies, partagées avec les piétons et les cyclistes.",
      ],
      list: [
        "T3a et T3b : rocade le long des boulevards des Maréchaux, du pont du Garigliano à la porte Dauphine.",
        "T1, T2, T6, T7 et autres lignes de proche banlieue : utiles pour rejoindre La Défense, Orly (T7) ou des pôles hospitaliers.",
        "Tram-trains (T4, T11, T12, T13, T14) : vérifiez l'accessibilité gare par gare, car ces lignes empruntent parfois des installations ferroviaires.",
      ],
      links: [
        { label: "Île-de-France Mobilités — politique d'accessibilité du réseau", href: "https://www.iledefrance-mobilites.fr/le-reseau/accessibilite-du-reseau-de-transport/" },
      ],
    },
    {
      title: "Le métro : la ligne 14, et presque rien d'autre",
      paragraphs: [
        "C'est le point noir de l'accessibilité parisienne. Sur un réseau d'environ 300 stations, seule une trentaine est accessible en autonomie à une personne en fauteuil roulant, soit environ une sur dix. La ligne 14, automatique et ouverte depuis 1998, est la seule ligne entièrement accessible d'un terminus à l'autre : ascenseurs dans toutes les stations, portes palières et quais au niveau des rames. Depuis ses prolongements de 2024, elle relie Saint-Denis Pleyel au nord à l'aéroport d'Orly au sud, en passant par Saint-Lazare, Madeleine, Pyramides, Châtelet, Gare de Lyon, Bercy et Bibliothèque François-Mitterrand.",
        "Les autres stations accessibles se trouvent essentiellement sur les prolongements récents : la ligne 11 jusqu'à Rosny-Bois-Perrier, ouverte en 2024, et quelques nouvelles stations en bout de ligne (ligne 4 vers Bagneux, ligne 12 vers Mairie d'Aubervilliers). Une station accessible à une extrémité ne rend pas pour autant la ligne utilisable : il faut que la station de départ, celle d'arrivée et, le cas échéant, la correspondance soient toutes adaptées.",
        "Le métro est en revanche accessible aux autres formes de handicap : Île-de-France Mobilités indique qu'il l'est sans restriction pour les personnes ayant un handicap visuel, auditif ou cognitif, grâce aux annonces sonores et visuelles, aux bandes d'éveil de vigilance et à la signalétique.",
      ],
      table: {
        caption: "Le métro en fauteuil roulant : ce sur quoi on peut compter",
        head: ["Ligne ou secteur", "Situation pour un fauteuil", "Conseil"],
        rows: [
          ["Ligne 14", "Entièrement accessible, toutes stations", "Colonne vertébrale du trajet : Saint-Lazare, Châtelet, Gare de Lyon, Orly"],
          ["Ligne 11 (prolongement 2024)", "Nouvelles stations vers Rosny accessibles ; tronçon historique non", "Vérifiez chaque station avant de partir"],
          ["Lignes 4 et 12 (prolongements)", "Quelques stations récentes accessibles", "Utile seulement si départ et arrivée sont adaptés"],
          ["Autres lignes (1 à 13, 3 bis, 7 bis)", "Stations historiques sans ascenseur dans leur très grande majorité", "Préférez le bus, le tram, le RER ou un transport adapté"],
          ["Futur Grand Paris Express (15 à 18)", "Toutes les stations sont conçues accessibles", "Mises en service progressives : vérifiez les dates officielles"],
        ],
      },
      tips: [
        "Un ascenseur en panne suffit à rendre une station inutilisable. Avant chaque trajet, consultez l'état des ascenseurs dans l'application ou sur le site de la RATP ou d'Île-de-France Mobilités, et repérez une solution de repli (bus, tram, taxi).",
      ],
      links: [
        { label: "Île-de-France Mobilités — accessibilité : le cas complexe du métro parisien", href: "https://www.iledefrance-mobilites.fr/accessibilite-du-metro-historique" },
        { label: "RATP — quelles gares et stations sont accessibles ?", href: "https://www.ratp.fr/aide-contact/questions/preparer-mon-trajet/information-trafic/gares-stations-accessibles" },
      ],
    },
    {
      title: "Après les Jeux de 2024 : où en est la mise en accessibilité du métro ?",
      paragraphs: [
        "Les Jeux paralympiques de 2024 ont remis la question du métro au premier plan. Les prolongements de la ligne 14 et de la ligne 11, ouverts cette année-là, ont ajouté des stations entièrement accessibles, et les gares et aéroports ont renforcé leurs dispositifs d'assistance. Mais le cœur du réseau historique n'a pas changé de nature : aucune ligne ancienne n'a été rendue accessible.",
        "Plusieurs chantiers de réflexion sont en cours. Île-de-France Mobilités a lancé un projet baptisé « Métro pour tous », qui étudie la mise en accessibilité d'une première ligne historique, la ligne 6. Le périmètre a été élargi à tous les types de handicap, et les études d'approfondissement devaient être rendues en 2026. Les ordres de grandeur évoqués publiquement sont importants : plusieurs centaines de millions d'euros et de nombreuses années de travaux pour cette seule ligne, et une vingtaine de milliards d'euros sur une vingtaine d'années pour l'ensemble du réseau selon une motion régionale de 2024. À la date de rédaction de ce guide, nous n'avons pas trouvé d'annonce officielle d'un calendrier de travaux.",
        "Parallèlement, la Région et Île-de-France Mobilités ont créé une instance de consultation des associations de personnes handicapées (le CIMIF) et annoncé la révision du schéma directeur d'accessibilité, adopté en 2009 et renouvelé en 2015, avec l'ajout de nouvelles gares ferroviaires à rendre accessibles. Le plan des mobilités en Île-de-France, approuvé en 2025, comporte une annexe consacrée à l'accessibilité.",
        "Enfin, les nouvelles lignes du Grand Paris Express (15, 16, 17 et 18) sont conçues accessibles dès l'origine : Île-de-France Mobilités annonce 68 stations entièrement accessibles à l'horizon 2030-2031. Leur mise en service est progressive et a déjà été plusieurs fois décalée ; la ligne 15 Sud, par exemple, est désormais annoncée pour 2027. Pour un voyage en 2026 ou 2027, considérez donc que le métro historique restera en grande partie inaccessible.",
      ],
      tips: [
        "Les annonces sur l'accessibilité du métro évoluent : pour connaître l'état réel d'une ligne, fiez-vous aux pages officielles d'Île-de-France Mobilités et de la RATP plutôt qu'aux articles de presse, qui relaient parfois des projets encore à l'étude.",
      ],
      links: [
        { label: "Île-de-France Mobilités — la loi Handicap a 20 ans : où en est-on dans les transports ?", href: "https://www.iledefrance-mobilites.fr/actualites/loi-handicap-20-ans-transports-ile-de-france" },
        { label: "Région Île-de-France — l'accessibilité des transports, une priorité", href: "https://www.iledefrance.fr/laccessibilite-des-transports-une-priorite-pour-la-region" },
      ],
    },
    {
      title: "RER A et B : des gares RATP accessibles, avec l'aide d'un agent",
      paragraphs: [
        "Les lignes A et B du RER sont exploitées en partie par la RATP et en partie par la SNCF. Sur la partie RATP, Île-de-France Mobilités et la RATP indiquent que les 65 gares des RER A et B sont désormais accessibles, avec ascenseurs et escaliers mécaniques. C'est une bonne nouvelle pour les grands axes : Châtelet-Les Halles, Gare de Lyon, Nation, La Défense, Charles de Gaulle-Étoile, Denfert-Rochereau, Cité Universitaire ou encore les gares de la branche Saint-Rémy-lès-Chevreuse du RER B.",
        "Une gare accessible ne signifie pas toujours une montée à bord en totale autonomie : selon les gares et les trains, il peut rester un écart entre le quai et la rame. La RATP recommande donc de se présenter directement au guichet à son arrivée en gare, sans réservation préalable : des agents sont présents dans les gares RER et les stations de métro du début à la fin du service et peuvent vous aider. Pensez à indiquer votre gare de destination pour que l'accueil puisse être organisé à l'arrivée.",
        "Sur les parties exploitées par la SNCF (branches nord du RER B au-delà de Gare du Nord, branches Cergy et Poissy du RER A, et l'ensemble des lignes C, D et E), ce sont les règles du réseau SNCF qui s'appliquent : vérifiez que la gare est accessible et réservez l'assistance via Assist'enGare (voir ci-dessous). Les deux gares de l'aéroport Charles-de-Gaulle sur le RER B sont accessibles, avec des ascenseurs.",
      ],
      list: [
        "Avant de partir, vérifiez que les gares de départ, d'arrivée et de correspondance sont accessibles et que les ascenseurs fonctionnent.",
        "Présentez-vous au guichet ou à un agent dès votre arrivée en gare RATP.",
        "Prévoyez du temps : la prise en charge et l'accompagnement jusqu'au train peuvent prendre plusieurs minutes.",
        "À Châtelet-Les Halles et Gare du Nord, les correspondances sont longues : comptez une marge confortable.",
      ],
      links: [
        RATP,
        { label: "RATP — se déplacer en fauteuil roulant (FAQ)", href: "https://www.ratp.fr/aide-contact/questions/preparer-mon-trajet/information-trafic/deplacer-fauteuil-roulant" },
      ],
    },
    {
      title: "Transilien et RER SNCF : Assist'enGare remplace Accès Plus Transilien",
      paragraphs: [
        "Pendant longtemps, les voyageurs handicapés réservaient leur assistance sur les trains de banlieue SNCF via le service Accès Plus Transilien. Depuis le 10 janvier 2024, ce service a été intégré à une plateforme unique, Assist'enGare, qui gère désormais les réservations d'assistance pour l'ensemble des trains SNCF : Transilien, RER exploités par la SNCF, TER, Intercités et TGV. Si vous rencontrez encore le nom « Accès Plus » sur d'anciens documents, il s'agit de ce même service sous son ancien nom.",
        "Sur le réseau Transilien, SNCF indique que 195 gares sont accessibles, ce qui permet selon elle à 91 % des voyageurs de disposer d'une gare adaptée à proximité. La réservation se fait en ligne ou par téléphone au 32 12 (service ouvert tous les jours de 8 h à 20 h). Pour une assistance garantie, réservez au moins 24 heures à l'avance ; sans réservation, l'assistance est assurée dans la mesure des possibilités sur place. L'assistance elle-même est gratuite pour le voyageur et son accompagnateur.",
        "La SNCF propose aussi en Île-de-France l'application Andilien, réservée aux titulaires d'une carte mobilité inclusion d'au moins 80 % et aux personnes en fauteuil roulant, qui permet de demander une assistance pour ses trajets franciliens. Les numéros et modalités ont évolué ces dernières années (le service client Transilien est par exemple passé au 0800 10 20 20) : vérifiez-les sur transilien.com avant de voyager.",
      ],
      tips: [
        "Si la gare d'où vous voulez partir n'est pas accessible, renseignez-vous auprès d'Assist'enGare sur les solutions de substitution possibles avant de réserver votre trajet, plutôt que de le découvrir sur place.",
      ],
      links: [
        { label: "Transilien — accessibilité et handicap", href: "https://www.transilien.com/fr/page-deplacements/accessibilite-handicap" },
        { label: "SNCF Voyageurs — services d'assistance et Assist'enGare", href: "https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/preparez-votre-voyage/accessibilite/services-dassistance-et-assistengare/" },
      ],
    },
    {
      title: "Grandes gares et trains grandes lignes : réserver l'assistance",
      paragraphs: [
        "Pour un TGV, un Intercités ou un TER au départ ou à l'arrivée d'une grande gare parisienne (Gare du Nord, Gare de l'Est, Gare de Lyon, Austerlitz, Montparnasse, Saint-Lazare, Bercy), l'assistance se réserve auprès d'Assist'enGare. Selon les conditions de SNCF Voyageurs, la réservation est possible de 90 jours avant le voyage jusqu'à 24 heures avant le départ du train. Elle n'est pas obligatoire, mais elle est vivement conseillée : sans réservation, la prise en charge se fait dans la mesure des possibilités.",
        "Le service comprend l'accueil à un point de rendez-vous, l'accompagnement jusqu'au train, l'aide à la montée (avec une rampe ou un élévateur si nécessaire) et l'accueil à l'arrivée. Il est délivré sans coût supplémentaire pour le voyageur et son éventuel accompagnateur. Les places pour fauteuil roulant dans les trains sont en nombre limité : réservez votre billet le plus tôt possible en indiquant que vous voyagez en fauteuil.",
        "Le dernier maillon, entre la gare et votre hôtel ou votre domicile, est souvent le plus délicat : les grandes gares parisiennes ne sont pas toutes reliées à une station de métro accessible. Le bus, un taxi accessible ou un transport réservé sont alors les solutions les plus simples. Notre guide sur les gares parisiennes détaille les liaisons entre elles.",
      ],
      list: [
        "Réservez votre billet avec une place adaptée au fauteuil roulant.",
        "Réservez l'assistance via Assist'enGare, idéalement dès l'achat du billet et au plus tard 24 heures avant.",
        "Notez le point de rendez-vous et l'heure de présentation indiqués dans la confirmation.",
        "Gardez le numéro d'assistance figurant dans le courriel de confirmation en cas de problème le jour du départ.",
        "Organisez à l'avance le trajet entre la gare et votre destination finale.",
      ],
      links: [
        { label: "SNCF Gares & Connexions — réserver une prestation en gare", href: "https://www.garesetconnexions.sncf/fr/service-client/service-assistance-gare-PMR/reserver" },
        { label: "Seven Taxi — guide des gares parisiennes en taxi", href: "/mag/gares-parisiennes-taxi" },
      ],
    },
    {
      title: "Aéroports Roissy-CDG et Orly : l'assistance PMR",
      paragraphs: [
        "Dans les aéroports de l'Union européenne, l'assistance aux personnes handicapées et à mobilité réduite est encadrée par un règlement européen. À Paris-Charles de Gaulle et à Paris-Orly, elle est organisée par Paris Aéroport (Groupe ADP), qui accompagne le voyageur à chaque étape : de l'arrivée à l'aéroport jusqu'à l'avion, et de l'avion jusqu'à la sortie. Ce service est gratuit, quelle que soit la classe de voyage.",
        "Pour que l'assistance soit garantie, il faut prévenir la compagnie aérienne (ou l'agence de voyages) au moment de la réservation du billet, et au plus tard 48 heures avant le départ. La compagnie transmet ensuite la demande au service d'assistance de l'aéroport. Sans ce préavis, l'aéroport doit faire des efforts raisonnables pour vous aider, mais la prestation n'est pas garantie. Le même préavis de 48 heures permet de faire transporter gratuitement votre fauteuil roulant et jusqu'à deux équipements de mobilité.",
        "Pour rejoindre ou quitter l'aéroport, plusieurs solutions sont accessibles : la ligne 14 du métro et le tramway T7 à Orly, le RER B à Roissy-CDG (gares Aéroport CDG 1 et Aéroport CDG 2, équipées d'ascenseurs). Tous les cars ne sont pas adaptés : consultez la page d'Île-de-France Mobilités consacrée à l'accès aux aéroports avant de choisir. Pour un trajet porte à porte avec bagages, un taxi accessible reste l'option la plus simple.",
      ],
      list: [
        "Signalez votre besoin d'assistance à la réservation du billet, en précisant le type de fauteuil (manuel ou électrique, dimensions, type de batterie).",
        "Confirmez la demande auprès de la compagnie au moins 48 heures avant le départ.",
        "Le jour du départ, présentez-vous à un comptoir d'assistance Paris Aéroport ou au comptoir d'enregistrement de votre compagnie, en avance.",
        "À l'arrivée, restez à bord : l'équipe d'assistance vient vous chercher.",
      ],
      tips: [
        "Si un taxi vient vous chercher à l'aéroport, indiquez-lui votre numéro de vol et prévenez-le que vous serez accompagné par l'assistance : la sortie de l'avion et le passage par les formalités prennent souvent plus de temps pour les voyageurs assistés.",
      ],
      links: [
        PARIS_AEROPORT,
        { label: "Ministère de la Transition écologique — droits des passagers aériens handicapés", href: "https://www.ecologie.gouv.fr/quels-droits-passagers-aeriens-handicapes-et-mobilite-reduite" },
        { label: "Île-de-France Mobilités — accéder aux aéroports", href: "https://www.iledefrance-mobilites.fr/acceder-aux-aeroports" },
      ],
    },
    {
      title: "Le service PAM : le transport à la demande pour les Franciliens handicapés",
      paragraphs: [
        "PAM (pour « Pour Aider à la Mobilité ») est un service public de transport à la demande, porte à porte, réservé aux personnes qui ne peuvent pas utiliser les transports en commun en raison de leur handicap ou de leur âge. Longtemps organisé département par département (PAM 75 à Paris, PAM 92, PAM 77, etc.), il a été régionalisé sous le nom de Pam francilien, piloté par Île-de-France Mobilités, avec un fonctionnement et une tarification identiques sur tout le territoire.",
        "Le service est ouvert notamment aux titulaires de certaines cartes liées au handicap (carte mobilité inclusion mention invalidité, par exemple) et aux personnes âgées évaluées en GIR 1 à 4. Il faut d'abord s'inscrire auprès de l'agence PAM de son département de résidence. Une fois inscrit, on réserve chaque trajet : pour un trajet ponctuel, la réservation se fait en principe au plus tard la veille avant midi ; pour des trajets réguliers, un formulaire spécifique existe. Le service fonctionne tous les jours de 6 h à minuit.",
        "Le prix dépend de la distance à vol d'oiseau entre l'adresse de départ et l'adresse d'arrivée. Selon le site du Pam francilien, la grille est inchangée depuis plusieurs années : de 2 € pour un trajet de moins de 15 km à 14 € pour un trajet de 50 km et plus, chaque trajet (aller ou retour) étant facturé séparément. Jusqu'à deux accompagnants peuvent voyager, s'ils sont signalés à la réservation et dans la limite des places disponibles ; un accompagnant facultatif paie le même tarif que l'usager, un accompagnant obligatoire voyage gratuitement.",
        "Le PAM est donc une solution pour les résidents d'Île-de-France qui ont des besoins réguliers (travail, soins, loisirs). Il n'est pas conçu pour les visiteurs de passage, qui ne peuvent en général pas s'inscrire : pour eux, les taxis accessibles et les transports publics adaptés sont les solutions à privilégier.",
      ],
      table: {
        caption: "Grille tarifaire du Pam francilien (distance à vol d'oiseau, par trajet — à vérifier sur le site officiel)",
        head: ["Distance", "Prix du trajet"],
        rows: [
          ["Moins de 15 km", "2,00 €"],
          ["De 15 à moins de 20 km", "3,20 €"],
          ["De 20 à moins de 25 km", "4,00 €"],
          ["De 25 à moins de 30 km", "5,00 €"],
          ["De 30 à moins de 35 km", "6,25 €"],
          ["De 35 à moins de 40 km", "7,80 €"],
          ["De 40 à moins de 45 km", "9,75 €"],
          ["De 45 à moins de 50 km", "12,20 €"],
          ["50 km et plus", "14,00 €"],
        ],
      },
      tips: [
        "Les règles du Pam francilien (délais de réservation, annulations, conditions d'accès) évoluent régulièrement. Consultez le règlement de service à jour sur le site du Pam avant de réserver.",
      ],
      links: [
        { label: "Pam francilien — site officiel", href: "https://pam.iledefrance-mobilites.fr" },
        { label: "Île-de-France Mobilités — le service PAM", href: "https://www.iledefrance-mobilites.fr/services-mobilite-alternative/pam" },
      ],
    },
    {
      title: "Taxis accessibles, chiens guides et droits des passagers",
      paragraphs: [
        "Un taxi accessible, aussi appelé véhicule TPMR (transport de personnes à mobilité réduite), permet de voyager sans quitter son fauteuil : le véhicule est équipé d'une rampe ou d'un élévateur et d'un système d'arrimage du fauteuil. Plusieurs centrales de réservation de taxis parisiens disposent de véhicules adaptés, et l'Office de tourisme de Paris en recense plusieurs sur son site. Ces véhicules étant moins nombreux que les taxis classiques, il est fortement conseillé de réserver à l'avance en précisant le type de fauteuil.",
        "Les taxis parisiens appliquent les tarifs réglementés fixés par arrêté. En 2026, à Paris, la prise en charge est de 3 €, le kilomètre est facturé 1,30 € (tarif A), 1,66 € (tarif B) ou 1,76 € (tarif C) selon l'heure et la zone, et la course minimum est de 8 €. Entre Paris et les aéroports de Roissy-CDG et d'Orly, des forfaits s'appliquent. La Ville de Paris précise que le transport d'un fauteuil roulant ne donne pas lieu à un supplément ; des frais de réservation peuvent en revanche s'ajouter lorsque l'on commande le taxi à l'avance. Pour estimer une course au compteur, utilisez un simulateur.",
        "Côté droits, les personnes aveugles ou malvoyantes accompagnées d'un chien guide, ainsi que les personnes accompagnées d'un chien d'assistance, ont accès aux transports et aux lieux ouverts au public. Un chauffeur de taxi peut refuser des animaux, mais pas un chien guide : la réglementation des taxis parisiens autorise le refus des animaux sauf pour les personnes aveugles accompagnées de leur chien guide, et le refus d'accès à un chien guide ou d'assistance est sanctionné par le code de l'action sociale et des familles (contravention pouvant aller jusqu'à 450 €).",
      ],
      list: [
        "Précisez le type de fauteuil (manuel, électrique, pliable ou non) et ses dimensions.",
        "Indiquez si la personne reste dans son fauteuil pendant le trajet ou peut se transférer sur un siège.",
        "Signalez le nombre d'accompagnants et les bagages, notamment le matériel médical.",
        "Mentionnez la présence d'un chien guide ou d'assistance.",
        "Décrivez le lieu de prise en charge (rue étroite, pente, marches) pour que la rampe puisse être déployée.",
      ],
      tips: [
        "En cas de refus de prise en charge d'un chien guide ou d'un problème avec un taxi parisien, vous pouvez signaler les faits à la Préfecture de police, qui réglemente les taxis à Paris, en notant le numéro de licence affiché dans le véhicule.",
      ],
      links: [
        PREFECTURE,
        { label: "Ville de Paris — taxis", href: "https://www.paris.fr/taxis" },
        { label: "Simulateur de prix taxi", href: "/simulateur-prix-taxi" },
      ],
    },
    {
      title: "Seven Taxi : un van TPMR pour le fauteuil et les accompagnants",
      paragraphs: [
        "Seven Taxi exploite un taxi van 100 % électrique aménagé pour le transport de personnes à mobilité réduite. Le passager monte par l'arrière, dans son fauteuil, grâce à une rampe arrière antidérapante et à un plancher surbaissé. Le fauteuil est ensuite immobilisé par un système d'ancrage homologué à 4 points, et le passager porte une ceinture de sécurité dédiée.",
        "Dans cette configuration, le van accueille 1 passager en fauteuil roulant et jusqu'à 5 accompagnants ; sans fauteuil, il transporte jusqu'à 7 passagers assis. C'est une solution parmi d'autres, qui prend tout son sens lorsque les transports en commun ne permettent pas le trajet : famille qui voyage ensemble, arrivée à l'aéroport avec des bagages, sortie le soir ou destination desservie par une station de métro inaccessible.",
        "Entre Paris intra-muros et les aéroports, les forfaits réglementés s'appliquent : {{cdgRiveDroite}} (rive droite) ou {{cdgRiveGauche}} (rive gauche) pour Roissy-CDG, {{orlyRiveDroite}} (rive droite) ou {{orlyRiveGauche}} (rive gauche) pour Orly, avec un supplément de {{extraPassenger}} par passager à partir du 5e. Pour les autres trajets, le prix est celui du compteur ; vous pouvez l'estimer avec notre simulateur avant de réserver.",
      ],
      links: [
        { label: "Taxi PMR à Paris : voyager en fauteuil roulant en van accessible", href: "/mag/taxi-pmr-paris-fauteuil-roulant" },
        { label: "Réserver un taxi", href: "/reservation" },
        { label: "Tarifs", href: "/tarifs" },
      ],
    },
    {
      title: "Carte mobilité inclusion et tarifs pour les accompagnants",
      paragraphs: [
        "La carte mobilité inclusion (CMI) a remplacé les anciennes cartes d'invalidité, de priorité et de stationnement. Elle existe avec trois mentions : « invalidité », « priorité » et « stationnement pour personnes handicapées ». On peut en cumuler deux au maximum (par exemple invalidité et stationnement). La demande se fait auprès de la maison départementale des personnes handicapées (MDPH), avec le formulaire de demande et un certificat médical ; les cartes sont gratuites.",
        "La mention « invalidité » peut être complétée par la mention « besoin d'accompagnement », voire « besoin d'accompagnement cécité ». C'est elle qui ouvre, en Île-de-France, la gratuité des transports pour l'accompagnateur. Selon Île-de-France Mobilités, l'accompagnant d'une personne titulaire d'une carte d'invalidité ou d'une CMI portant la mention « besoin d'accompagnement » voyage gratuitement sur le réseau francilien (un seul accompagnant par trajet). Sans cette mention, l'accompagnateur d'un titulaire de CMI invalidité peut bénéficier d'une réduction de 50 % sur les titres payés au voyage. Dans les deux cas, l'accompagnateur doit faire le même trajet que la personne qu'il accompagne.",
        "Certaines personnes peuvent aussi bénéficier de forfaits à tarif réduit ou gratuits au titre de la tarification solidarité transport, selon leurs ressources et leur situation. Les conditions évoluent : référez-vous à la page dédiée d'Île-de-France Mobilités ou de la RATP avant d'acheter vos titres.",
      ],
      table: {
        caption: "Les démarches à anticiper : délais et interlocuteurs",
        head: ["Démarche", "Délai conseillé", "Comment demander"],
        rows: [
          ["Carte mobilité inclusion (CMI)", "Plusieurs mois (instruction par la MDPH)", "Dossier auprès de la MDPH de votre département"],
          ["Inscription au Pam francilien", "Avant le premier trajet (instruction du dossier)", "Agence Pam de votre département"],
          ["Trajet Pam ponctuel", "Au plus tard la veille avant midi (règle à vérifier)", "Application, site ou centre de services Pam"],
          ["Assistance Transilien ou RER SNCF", "Au moins 24 h avant pour une assistance garantie", "Assist'enGare (en ligne ou au 32 12), application Andilien"],
          ["Assistance en gare RATP (RER A et B)", "Le jour même", "Se présenter au guichet de la gare"],
          ["Assistance train grandes lignes", "De 90 jours à 24 h avant le départ", "Assist'enGare"],
          ["Assistance aéroport (CDG, Orly)", "À la réservation, au plus tard 48 h avant le vol", "Compagnie aérienne ou agence de voyages"],
          ["Taxi accessible", "Le plus tôt possible, surtout pour un vol ou un train", "Centrale de réservation ou exploitant de taxi TPMR"],
          ["Gratuité de l'accompagnateur", "Avant le premier trajet", "Titre accompagnateur selon les règles Île-de-France Mobilités et RATP"],
        ],
      },
      links: [
        { label: "Mon parcours handicap — la CMI mention invalidité", href: "https://www.monparcourshandicap.gouv.fr/aides/la-carte-mobilite-inclusion-mention-invalidite" },
        { label: "Île-de-France Mobilités — tarification pour les personnes handicapées et leurs accompagnants", href: "https://www.iledefrance-mobilites.fr/tarification-personnes-handicapees-accompagnateurs" },
        { label: "RATP — tarification personnes en situation de handicap et accompagnants", href: "https://www.ratp.fr/titres-et-tarifs/tarification-personnes-handicap-et-accompagnants" },
      ],
    },
    {
      title: "Préparer son itinéraire : applis et outils utiles",
      paragraphs: [
        "La clé d'un trajet réussi en fauteuil est la vérification avant le départ. L'application et le site d'Île-de-France Mobilités proposent une option « itinéraires accessibles » : dans la rubrique Itinéraires, saisissez votre départ et votre arrivée, puis cochez l'option avant de lancer la recherche. Le détail du trajet donne accès aux informations d'accessibilité, dont l'état de fonctionnement des ascenseurs. La RATP propose une option équivalente sur son site et dans son application.",
        "Ces calculateurs ont leurs limites : ils ne repèrent pas encore tous les arrêts de bus non conformes, et l'état des ascenseurs peut changer entre le moment où vous consultez l'information et votre passage. Il est donc prudent de prévoir un plan B pour chaque trajet important.",
        "Pour la partie piétonne du trajet (trottoirs, travaux, obstacles), des applications collaboratives existent. Streetco, par exemple, est un GPS piéton collaboratif conçu pour les personnes à mobilité réduite, alimenté par les signalements de ses utilisateurs. D'autres outils recensent l'accessibilité des lieux (commerces, restaurants, musées), comme la plateforme publique Acceslibre ou l'application associative Jaccede. Leur couverture dépend des contributions : vérifiez la date des informations.",
      ],
      list: [
        "Île-de-France Mobilités (site et application) : itinéraires accessibles, état des ascenseurs.",
        "RATP (site et application) : option itinéraires accessibles, plans de lignes avec pictogrammes.",
        "Transilien et SNCF Connect : accessibilité des gares et réservation de l'assistance.",
        "Application Andilien : assistance pour les trajets franciliens (titulaires d'une CMI d'au moins 80 % et personnes en fauteuil).",
        "Streetco : signalement collaboratif des obstacles sur la voirie.",
        "Acceslibre et Jaccede : informations sur l'accessibilité des lieux.",
      ],
      image: {
        src: "/images/mag/guide-pmr-ascenseur.jpg",
        alt: "Entrée de gare avec ascenseur vitré et bandes podotactiles au sol",
        caption: "Un ascenseur en service est la condition d'un trajet accessible en gare ou en station : vérifiez-le avant de partir (image d'illustration).",
      },
      tips: [
        "Faites une capture d'écran de votre itinéraire accessible et des numéros d'assistance avant de partir : en sous-sol, le réseau mobile peut être faible au moment où vous en avez besoin.",
      ],
      links: [
        { label: "Île-de-France Mobilités — trouver un itinéraire accessible", href: "https://www.iledefrance-mobilites.fr/le-reseau/transports-faciles-d-acces" },
        { label: "Acceslibre — accessibilité des établissements", href: "https://acceslibre.beta.gouv.fr" },
      ],
    },
    {
      title: "Visiter Paris : Office de tourisme et labels d'accessibilité",
      paragraphs: [
        "L'Office de tourisme de Paris (site Paris je t'aime) consacre une rubrique entière à la visite de Paris avec un handicap : transports, hébergements, musées, sorties et services privés (taxis adaptés, location de matériel). Il dispose d'un service dédié que l'on peut contacter pour une question précise. Le Comité régional du tourisme (Visit Paris Region) publie de son côté une page sur les transports accessibles et la liste des sites labellisés en Île-de-France.",
        "Pour choisir un musée, un monument ou un hôtel, le label d'État Tourisme & Handicap est un repère utile : créé en 2001, il garantit qu'un établissement a été évalué pour au moins deux des quatre familles de handicap (moteur, visuel, auditif, mental), pour une durée de cinq ans. Un autre label d'État, Destination pour tous, distingue les territoires qui mènent une politique d'accessibilité globale (hébergements, sites, transports, voirie). Plusieurs villes françaises l'ont obtenu, comme Toulouse, Bordeaux ou Amiens ; à notre connaissance, Paris ne fait pas partie des destinations labellisées à fin 2026.",
      ],
      links: [
        OT_PARIS,
        { label: "Paris je t'aime — visiter Paris avec un handicap", href: "https://parisjetaime.com/visiter-paris-avec-un-handicap-i053" },
        { label: "Visit Paris Region — les transports accessibles", href: "https://www.visitparisregion.com/fr/en-pratique/accessibilit%C3%A9-paris-region/transports-accessibles-paris-region" },
        { label: "Visit Paris Region — label Tourisme & Handicap", href: "https://www.visitparisregion.com/fr/en-pratique/accessibilit%C3%A9-paris-region/tourisme-handicap-paris-region" },
        { label: "Direction générale des entreprises — label Destination pour tous", href: "https://entreprises.gouv.fr/fr/tourisme/tourisme-pour-tous-et-accessibilite/destination-pour-tous-marque-pour-valoriser-tourisme-accessible" },
      ],
    },
    {
      title: "Nos conseils pour un trajet sans mauvaise surprise",
      paragraphs: [
        "Avec un peu d'anticipation, la plupart des déplacements dans Paris sont possibles en fauteuil. Voici les réflexes qui font la différence, que vous habitiez la région ou que vous soyez de passage.",
      ],
      ordered: true,
      list: [
        "Construisez votre trajet autour des réseaux fiables : bus, tramway, ligne 14, RER A et B dans les gares RATP.",
        "Vérifiez la veille et le jour même l'état des ascenseurs et l'info trafic.",
        "Réservez toutes les assistances (train, avion) dès l'achat du billet, sans attendre la limite de 24 ou 48 heures.",
        "Gardez à portée de main votre carte mobilité inclusion et, le cas échéant, le titre de votre accompagnateur.",
        "Prévoyez une solution de repli : un autre bus, un taxi accessible, ou un trajet décalé hors des heures de pointe.",
        "Pour les trajets avec bagages, de nuit ou vers les aéroports, comparez le coût d'un taxi accessible avec celui de plusieurs titres de transport et d'un trajet plus long.",
        "Signalez les problèmes rencontrés (ascenseur en panne, rampe inutilisable, refus de prise en charge) aux exploitants : ces remontées alimentent les plans d'amélioration.",
      ],
      links: [
        IDFM,
        VISIT_REGION,
        { label: "Seven Taxi — Roissy-CDG ↔ Paris en groupe", href: "/mag/roissy-cdg-paris-en-groupe" },
        { label: "Seven Taxi — Orly ↔ Paris en taxi van", href: "/mag/orly-paris-taxi-van" },
      ],
    },
  ],
  faq: [
    ["Le métro parisien est-il accessible en fauteuil roulant ?", "Très partiellement. Seule la ligne 14 est entièrement accessible, de Saint-Denis Pleyel à l'aéroport d'Orly. Au total, une trentaine de stations sur environ 300 sont accessibles en autonomie, essentiellement sur la ligne 14 et sur les prolongements récents d'autres lignes. Pour la plupart des trajets, le bus, le tramway ou le RER sont plus adaptés."],
    ["Tous les bus parisiens sont-ils accessibles ?", "Selon la RATP, toutes les lignes de bus dans Paris sont déclarées accessibles, avec une rampe qui se déploie à la porte du milieu. Certains arrêts ne permettent toutefois pas encore de déployer la rampe : ils sont signalés sur les plans de ligne. En banlieue, la RATP indiquait 86 % de lignes accessibles en 2025."],
    ["Faut-il réserver pour prendre le RER en fauteuil roulant ?", "Dans les gares RER A et B exploitées par la RATP, aucune réservation n'est nécessaire : présentez-vous au guichet à votre arrivée. Sur les parties exploitées par la SNCF et sur les lignes Transilien, il est conseillé de réserver l'assistance au moins 24 heures à l'avance via Assist'enGare."],
    ["Accès Plus Transilien existe-t-il encore ?", "Le service Accès Plus Transilien a été intégré le 10 janvier 2024 à la plateforme unique Assist'enGare, qui gère l'assistance pour tous les trains SNCF, y compris en Île-de-France. On réserve en ligne ou par téléphone au 32 12, tous les jours de 8 h à 20 h."],
    ["Combien de temps à l'avance demander l'assistance à l'aéroport ?", "Il faut prévenir la compagnie aérienne au moment de la réservation et au plus tard 48 heures avant le départ. La demande est transmise à Paris Aéroport, qui assure gratuitement l'assistance à Roissy-CDG et à Orly."],
    ["Combien coûte un trajet avec le PAM en Île-de-France ?", "Le prix dépend de la distance à vol d'oiseau : selon la grille en vigueur du Pam francilien, de 2 € pour moins de 15 km à 14 € pour 50 km et plus, par trajet. Le service est réservé aux personnes inscrites auprès de l'agence PAM de leur département ; vérifiez les tarifs à jour sur le site officiel."],
    ["Un visiteur étranger peut-il utiliser le PAM ?", "En règle générale, non : le service est destiné aux résidents franciliens inscrits, qui remplissent des conditions liées au handicap ou à la perte d'autonomie. Les visiteurs se tourneront plutôt vers les transports publics accessibles et les taxis accessibles."],
    ["Mon accompagnateur voyage-t-il gratuitement ?", "Sur le réseau d'Île-de-France Mobilités, l'accompagnateur voyage gratuitement si votre carte d'invalidité ou votre CMI porte la mention « besoin d'accompagnement ». Sans cette mention, une réduction de 50 % sur les titres payés au voyage peut s'appliquer. Les conditions sont détaillées sur les sites d'Île-de-France Mobilités et de la RATP."],
    ["Un taxi peut-il refuser mon chien guide ?", "Non. Un chauffeur de taxi peut refuser certains animaux, mais pas un chien guide ou un chien d'assistance. Le refus d'accès est puni d'une contravention pouvant aller jusqu'à 450 €. À Paris, vous pouvez signaler un refus à la Préfecture de police en notant le numéro du taxi."],
    ["Y a-t-il un supplément pour un fauteuil roulant dans un taxi parisien ?", "Selon la Ville de Paris, le transport d'un fauteuil roulant ne donne pas lieu à supplément dans un taxi parisien. Des frais de réservation peuvent s'appliquer si vous commandez le taxi à l'avance. Avec Seven Taxi, le van TPMR accueille 1 fauteuil roulant et jusqu'à 5 accompagnants, au compteur ou au forfait aéroport."],
  ],
  sources: [
    { label: "Île-de-France Mobilités — chiffres de l'accessibilité", href: "https://www.iledefrance-mobilites.fr/accessibilite-sur-le-reseau-ile-de-france-mobilites" },
    { label: "Île-de-France Mobilités — accessibilité du métro historique", href: "https://www.iledefrance-mobilites.fr/accessibilite-du-metro-historique" },
    { label: "RATP — accessibilité des réseaux", href: "https://www.ratp.fr/accessibilite/accessibilite-des-reseaux" },
    { label: "RATP — se déplacer en fauteuil roulant", href: "https://www.ratp.fr/accessibilite/fauteuil-roulant" },
    { label: "Transilien — accessibilité et handicap", href: "https://www.transilien.com/fr/page-deplacements/accessibilite-handicap" },
    { label: "SNCF Voyageurs — services d'assistance et Assist'enGare", href: "https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/preparez-votre-voyage/accessibilite/services-dassistance-et-assistengare/" },
    { label: "Pam francilien — site officiel", href: "https://pam.iledefrance-mobilites.fr" },
    { label: "Île-de-France Mobilités — tarification personnes handicapées et accompagnateurs", href: "https://www.iledefrance-mobilites.fr/tarification-personnes-handicapees-accompagnateurs" },
    { label: "Ministère de la Transition écologique — passagers aériens handicapés", href: "https://www.ecologie.gouv.fr/quels-droits-passagers-aeriens-handicapes-et-mobilite-reduite" },
    PARIS_AEROPORT,
    { label: "Ville de Paris — taxis", href: "https://www.paris.fr/taxis" },
    { label: "Paris je t'aime — visiter Paris avec un handicap", href: "https://parisjetaime.com/visiter-paris-avec-un-handicap-i053" },
  ],
};
