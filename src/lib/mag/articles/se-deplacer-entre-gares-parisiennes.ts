import type { MagArticle } from "../types";
import { IDFM, RATP, PREFECTURE, OT_PARIS } from "../links";

const SNCF_CONNECT_NORD = { label: "SNCF Connect — correspondances depuis la gare du Nord", href: "https://www.sncf-connect.com/aide/correspondances-depuis-gare-du-nord", note: "itinéraires conseillés vers les autres gares" };
const SNCF_CONNECT_LYON = { label: "SNCF Connect — correspondances depuis la gare de Lyon", href: "https://www.sncf-connect.com/aide/correspondances-depuis-gare-de-lyon", note: "métro, RER et bus vers les autres gares" };
const SNCF_CONNECT_MONTPARNASSE = { label: "SNCF Connect — correspondances depuis la gare Montparnasse", href: "https://www.sncf-connect.com/aide/correspondances-depuis-gare-montparnasse", note: "itinéraires et durées indicatives" };
const SNCF_CONNECT_BERCY = { label: "SNCF Connect — correspondances depuis la gare de Bercy", href: "https://www.sncf-connect.com/aide/correspondances-depuis-gare-de-bercy", note: "accès à la gare de Bercy Bourgogne-Pays d'Auvergne" };
const IDFM_TARIFS = { label: "Île-de-France Mobilités — tarifs 2026", href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026", note: "prix officiels des tickets et forfaits" };
const RATP_BAGAGES = { label: "RATP — que puis-je emporter comme bagages ?", href: "https://www.ratp.fr/aide-contact/questions/preparer-mon-trajet/voyage-en-regle/emporter-bagages", note: "règles officielles sur les bagages et objets encombrants" };
const RATP_ACCESSIBILITE = { label: "RATP — accessibilité des réseaux", href: "https://www.ratp.fr/accessibilite/accessibilite-des-reseaux", note: "lignes et stations accessibles, registre d'accessibilité" };
const SNCF_CORRESPONDANCE = { label: "SNCF Voyageurs — voyage en correspondance", href: "https://www.sncf-voyageurs.com/fr/contactez-nous/questions-et-reponses/voyage-en-correspondance/", note: "que faire en cas de correspondance manquée" };
const SNCF_ASSISTANCE = { label: "SNCF Voyageurs — assistance aux voyageurs handicapés ou à mobilité réduite", href: "https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/preparez-votre-voyage/accessibilite/services-assistance/acces-plus/", note: "Assist'enGare et ligne Accès Plus" };
const EUROSTAR_NORD = { label: "Eurostar — Paris Gare du Nord", href: "https://www.eurostar.com/fr-fr/voyage/en-route/en-gare/paris-gare-du-nord", note: "accès, enregistrement, contrôles" };
const GARES_CONNEXIONS = { label: "SNCF Gares & Connexions", href: "https://www.garesetconnexions.sncf", note: "plans des gares, services, consignes, intermodalité" };
const PARIS_TUNNEL = { label: "Paris.fr — le tunnel piéton entre gare de l'Est et gare du Nord", href: "https://www.paris.fr/pages/un-tunnel-pieton-reliera-les-gares-de-l-est-et-du-nord-en-2027-34968", note: "projet de liaison souterraine" };
const INTERCITES_NUIT = { label: "SNCF Voyageurs — Intercités de nuit", href: "https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/en-france/intercites/voyagez-de-nuit/", note: "lignes de nuit au départ d'Austerlitz" };

export const article: MagArticle = {
  slug: "se-deplacer-entre-gares-parisiennes",
  category: "Pratique",
  title: "Se déplacer entre les gares parisiennes : itinéraires métro/RER, temps de trajet et correspondances",
  description:
    "Nord, Est, Saint-Lazare, Lyon, Austerlitz, Montparnasse, Bercy : quelle ligne de métro ou de RER prendre d'une gare à l'autre, combien de temps prévoir, quel billet.",
  intro:
    "Paris n'a pas de gare centrale. Les trains arrivent dans sept grandes gares, construites au XIXe siècle par des compagnies différentes et tournées chacune vers une partie de la France ou de l'Europe : gare du Nord, gare de l'Est, Saint-Lazare, gare de Lyon, Bercy, Austerlitz et Montparnasse. Un voyage Lille–Marseille, Londres–Bordeaux ou Strasbourg–Rennes oblige donc presque toujours à traverser la ville d'une gare à l'autre. Ce changement de gare inquiète souvent, surtout avec des valises, des enfants ou un horaire serré. Pourtant, il se prépare très bien : la plupart des trajets se font en un seul métro ou RER, certains à pied en une dizaine de minutes, d'autres demandent une correspondance. Ce guide donne, gare par gare, les lignes qui la desservent et les destinations qui en partent, puis une matrice des itinéraires les plus fréquents avec des durées indicatives, les marges à prévoir entre deux trains, le bon titre de transport en 2026, les règles pour les bagages, l'accessibilité, vos droits en cas de correspondance manquée, le taxi entre gares et les précautions contre les pickpockets. Les durées sont des ordres de grandeur : vérifiez toujours l'info trafic le jour du départ, car les travaux sont fréquents.",
  image: "/images/mag/guide-gare-hall.jpg",
  imageAlt: "Grand hall vide d'une gare parisienne historique sous une verrière",
  readingMinutes: 18,
  publishedAt: "2026-12-09",
  keywords: [
    "changer de gare à Paris",
    "correspondance entre deux gares Paris",
    "gare du Nord gare de Lyon RER D",
    "gare du Nord Montparnasse métro",
    "gare de Lyon Montparnasse itinéraire",
    "gare Saint-Lazare gare de Lyon ligne 14",
    "gare du Nord gare de l'Est à pied",
    "gare d'Austerlitz gare de Lyon à pied",
    "gare de Bercy gare de Lyon",
    "temps de trajet entre gares parisiennes",
    "combien de temps entre deux trains Paris",
    "ticket métro 2026 prix",
    "ticket métro-train-RER 2,55 €",
    "bagages dans le métro Paris",
    "consigne bagages gare Paris",
    "taxi entre deux gares Paris",
    "correspondance manquée SNCF changement de gare",
    "gares parisiennes accessibles fauteuil roulant",
    "pickpockets gares Paris conseils",
  ],
  essentials: [
    "Sept grandes gares : Nord, Est, Saint-Lazare, Lyon, Bercy, Austerlitz et Montparnasse. Le nom de la gare figure sur votre billet : c'est lui qui compte, pas seulement la ville.",
    "Trajets directs les plus utiles : Nord → Lyon en RER D, Nord ou Est → Montparnasse en métro 4, Saint-Lazare → Lyon en métro 14, Saint-Lazare → Montparnasse en métro 13, Nord ou Est → Austerlitz en métro 5.",
    "Trois liaisons se font à pied : gare du Nord ↔ gare de l'Est (environ 8 à 14 minutes), gare de Lyon ↔ Austerlitz par le pont Charles-de-Gaulle (environ 10 à 15 minutes), gare de Lyon ↔ Bercy (environ 10 minutes).",
    "En 2026, un trajet en métro, RER ou train dans Paris coûte 2,55 € avec le ticket Métro-Train-RER (valable 2 heures sans sortir du réseau), ou 2,04 € avec Navigo Liberté+.",
    "Pour changer de gare avec des bagages, comptez au minimum 1 heure entre l'arrivée et le départ, plutôt 1 h 30 en heure de pointe ou en famille, et davantage avant un Eurostar pour Londres.",
    "Le taxi entre gares est payé au compteur (tarifs réglementés 2026) : estimez le prix avec notre simulateur et privilégiez la station officielle de chaque gare.",
  ],
  sections: [
    {
      title: "Pourquoi Paris a sept gares (et pourquoi il faut souvent en changer)",
      paragraphs: [
        "Les grandes gares parisiennes sont des gares terminus : les trains y arrivent en cul-de-sac et repartent dans la même direction. Chacune a été construite par une compagnie ferroviaire privée du XIXe siècle pour desservir « sa » région, et cette logique a survécu à la création de la SNCF. La gare du Nord regarde vers Lille, la Belgique et Londres, la gare de l'Est vers la Champagne, la Lorraine, l'Alsace et l'Allemagne, la gare de Lyon vers le Sud-Est, Montparnasse vers l'Ouest et le Sud-Ouest, Saint-Lazare vers la Normandie, Austerlitz vers le Centre et le Sud-Ouest en trains classiques et de nuit, et Bercy sert d'annexe à la gare de Lyon pour certains trains vers la Bourgogne et l'Auvergne.",
        "Il existe bien des TGV qui contournent Paris par l'interconnexion (via Marne-la-Vallée–Chessy, Aéroport Charles-de-Gaulle 2 TGV ou Massy TGV), mais ils sont moins nombreux que les trains au départ des gares parisiennes. Pour beaucoup de voyages de province à province, le trajet le plus simple, le moins cher ou le seul disponible passe donc par Paris avec un changement de gare.",
        "La bonne nouvelle, c'est que les gares sont reliées par un réseau de métro et de RER très dense. Gare du Nord et gare de l'Est sont voisines, comme gare de Lyon, Bercy et Austerlitz de part et d'autre de la Seine. Le trajet le plus long, entre le nord-est et Montparnasse au sud-ouest, se fait en une seule ligne de métro. La difficulté tient moins à l'itinéraire qu'aux à-côtés : couloirs, escaliers, foule aux heures de pointe, travaux du week-end et marge de temps insuffisante.",
      ],
      tips: [
        "Une même ville peut être desservie depuis deux gares parisiennes selon le type de train : Lyon, par exemple, depuis la gare de Lyon en TGV et depuis Bercy en train classique. Relisez votre billet la veille du départ.",
      ],
      links: [OT_PARIS, GARES_CONNEXIONS],
    },
    {
      title: "Les sept gares en un coup d'œil : destinations et lignes de métro/RER",
      paragraphs: [
        "Le tableau ci-dessous résume, pour chaque gare, les grandes directions desservies et les lignes de transport en commun qui s'y arrêtent. Les destinations sont indicatives : l'offre varie selon les saisons, les opérateurs et les travaux, et quelques trains font exception. Pour les lignes de métro et de RER, le nom de la station ne correspond pas toujours exactement au nom de la gare (Magenta pour le RER E près de la gare du Nord, Haussmann–Saint-Lazare pour le RER E à Saint-Lazare, Montparnasse–Bienvenüe pour le métro à Montparnasse).",
      ],
      table: {
        caption: "Les grandes gares parisiennes : destinations principales et desserte en transports en commun (indicatif, décembre 2026)",
        head: ["Gare", "Trains au départ (exemples)", "Métro", "RER et Transilien"],
        rows: [
          ["Gare du Nord", "Eurostar (Londres, Bruxelles, Amsterdam, Cologne…), TGV et TER vers Lille et les Hauts-de-France", "Lignes 4 et 5 (ligne 2 à La Chapelle, à proximité)", "RER B, RER D, RER E (station Magenta), Transilien H et K"],
          ["Gare de l'Est", "TGV vers Reims, Metz, Nancy, Strasbourg ; ICE et TGV vers l'Allemagne ; TER Grand Est", "Lignes 4, 5 et 7", "Transilien P ; RER E à Magenta (à pied)"],
          ["Saint-Lazare", "Trains Normandie (Rouen, Le Havre, Caen, Cherbourg…)", "Lignes 3, 12, 13 et 14 (ligne 9 par les couloirs)", "RER E (Haussmann–Saint-Lazare), Transilien J et L"],
          ["Gare de Lyon", "TGV INOUI et OUIGO vers Lyon, Marseille, Nice, Montpellier, les Alpes ; TGV Lyria vers la Suisse ; Frecciarossa vers l'Italie", "Lignes 1 et 14", "RER A, RER D, Transilien R"],
          ["Bercy (Bourgogne-Pays d'Auvergne)", "TER Bourgogne-Franche-Comté, Intercités vers Nevers et Clermont-Ferrand, OUIGO Train Classique", "Lignes 6 et 14 (station Bercy)", "RER A et D à la gare de Lyon voisine"],
          ["Austerlitz", "Intercités vers Orléans, Limoges, Toulouse ; Intercités de nuit ; TER Centre-Val de Loire", "Lignes 5 et 10", "RER C"],
          ["Montparnasse", "TGV INOUI et OUIGO vers Rennes, Nantes, Bordeaux, Toulouse ; TER vers Chartres", "Lignes 4, 6, 12 et 13", "Transilien N (pas de RER)"],
        ],
      },
      tips: [
        "Montparnasse est la seule grande gare sans RER : on y accède en métro (4 entrées de lignes), en bus ou en taxi.",
        "Les noms commerciaux évoluent : l'ancien Thalys circule désormais sous la marque Eurostar, et les trains vers Londres comme vers Bruxelles ou Amsterdam partent de la gare du Nord.",
      ],
    },
    {
      title: "Gare du Nord : Eurostar, Nord de la France et RER",
      paragraphs: [
        "La gare du Nord est l'une des gares les plus fréquentées d'Europe. On y prend les Eurostar vers Londres, mais aussi vers Bruxelles, Amsterdam, Rotterdam ou Cologne depuis la fusion avec l'ancien Thalys, ainsi que les TGV et TER vers Lille, Arras, Amiens et le reste des Hauts-de-France. Elle accueille aussi un trafic de banlieue considérable : RER B (vers l'aéroport Charles-de-Gaulle au nord et vers le sud de Paris), RER D et lignes Transilien H et K.",
        "Pour le métro, les lignes 4 et 5 s'arrêtent sous la gare. La ligne 4 file vers Châtelet, Saint-Germain-des-Prés et Montparnasse ; la ligne 5 vers République, Bastille et la gare d'Austerlitz. La station Magenta du RER E, reliée à la gare du Nord par des couloirs, permet de rejoindre Haussmann–Saint-Lazare en une station.",
        "Les trains pour Londres imposent un passage par l'enregistrement, le contrôle de sécurité et les contrôles aux frontières avant l'accès au quai, à l'étage. Le délai à respecter est indiqué par Eurostar sur votre billet et sur son site : il est nettement plus long que pour un TGV, et les files peuvent s'allonger en période de vacances. Les Eurostar vers Bruxelles, Amsterdam ou Cologne, eux, ne passent pas par ces contrôles et partent des voies du hall principal.",
      ],
      list: [
        "Vers la gare de Lyon : RER D direct (environ 8 minutes de trajet selon SNCF Connect), ou RER B jusqu'à Châtelet–Les Halles puis RER A.",
        "Vers Montparnasse : métro 4 direct, sans changement.",
        "Vers Austerlitz : métro 5 direct.",
        "Vers Saint-Lazare : RER E depuis Magenta jusqu'à Haussmann–Saint-Lazare.",
        "Vers la gare de l'Est : à pied, par la rue d'Alsace ou les rues voisines.",
      ],
      tips: [
        "Le RER D entre gare du Nord et gare de Lyon est régulièrement interrompu pour travaux, notamment certains week-ends et l'été. Dans ce cas, l'alternative la plus simple est RER B jusqu'à Châtelet–Les Halles puis RER A jusqu'à la gare de Lyon.",
      ],
      links: [EUROSTAR_NORD, SNCF_CONNECT_NORD],
    },
    {
      title: "Gare de l'Est : l'Est de la France et l'Allemagne",
      paragraphs: [
        "Voisine de la gare du Nord, la gare de l'Est dessert la Champagne, la Lorraine et l'Alsace en TGV (Reims, Metz, Nancy, Strasbourg, Colmar…), ainsi que l'Allemagne avec des ICE et des TGV vers Francfort, Stuttgart ou Munich selon les horaires. Les TER Grand Est et la ligne Transilien P vers l'est francilien (Meaux, Château-Thierry, Provins…) complètent l'offre. Les liaisons de nuit internationales ont beaucoup changé ces dernières années : vérifiez la gare de départ sur votre billet, certaines ayant été déplacées entre gare de l'Est et gare du Nord.",
        "Trois lignes de métro s'y arrêtent : la 4 (vers Châtelet et Montparnasse), la 5 (vers Bastille et Austerlitz) et la 7 (vers Opéra, Palais-Royal et le sud-est). Il n'y a pas de gare RER directement sous la gare de l'Est : la station Magenta du RER E se trouve à quelques minutes à pied, entre les deux gares.",
        "Pour rejoindre la gare du Nord, le plus simple reste la marche : environ 500 mètres, soit 8 à 14 minutes selon Île-de-France Mobilités, en remontant la rue d'Alsace ou le boulevard de Strasbourg puis la rue de Dunkerque. Un tunnel piéton entre les deux gares est en projet, avec une ouverture annoncée vers 2027 par la Ville de Paris : vérifiez s'il est en service le jour de votre voyage.",
      ],
      links: [PARIS_TUNNEL, GARES_CONNEXIONS],
    },
    {
      title: "Saint-Lazare : la Normandie et la ligne 14",
      paragraphs: [
        "Saint-Lazare est la grande gare de la Normandie (Rouen, Le Havre, Évreux, Caen, Cherbourg, Deauville selon les saisons) et de l'ouest francilien, avec les lignes Transilien J et L vers Argenteuil, Mantes, Cergy, Saint-Germain-en-Laye, Versailles Rive Droite ou La Défense. Elle ne reçoit pas de TGV.",
        "C'est aussi l'une des gares les mieux connectées de Paris. Les lignes de métro 3, 12, 13 et 14 s'y arrêtent, la ligne 9 est accessible par les couloirs (stations Saint-Augustin et Havre–Caumartin), et le RER E dessert la station Haussmann–Saint-Lazare, reliée à la gare par des couloirs souterrains.",
        "Pour les correspondances, deux lignes font l'essentiel du travail. La ligne 14, automatique et rapide, relie Saint-Lazare à la gare de Lyon en quatre stations (Madeleine, Pyramides, Châtelet, Gare de Lyon), puis à Bercy. La ligne 13 relie Saint-Lazare à Montparnasse–Bienvenüe sans changement. Pour la gare du Nord et la gare de l'Est, on prend le RER E jusqu'à Magenta.",
      ],
      list: [
        "Vers la gare de Lyon et Bercy : métro 14 direct.",
        "Vers Montparnasse : métro 13 direct (la ligne 12 y va aussi, plus lentement).",
        "Vers la gare du Nord : RER E jusqu'à Magenta, puis couloirs.",
        "Vers la gare de l'Est : RER E jusqu'à Magenta, puis quelques minutes à pied.",
        "Vers Austerlitz : métro 14 jusqu'à la gare de Lyon, puis à pied par le pont Charles-de-Gaulle ou en bus.",
      ],
    },
    {
      title: "Gare de Lyon et Bercy : le Sud-Est, la Suisse et l'Italie",
      paragraphs: [
        "La gare de Lyon est la porte du Sud-Est : TGV INOUI et OUIGO vers Lyon, Marseille, Montpellier, Nice, Grenoble, les Alpes et la Côte d'Azur, TGV Lyria vers Genève, Lausanne, Bâle et Zurich, Frecciarossa de Trenitalia vers Lyon, Turin et Milan. Les TER vers la Bourgogne et le Transilien R (vers Melun, Fontainebleau, Montereau) y partent aussi. Elle est organisée en plusieurs halls : repérez sur l'écran le hall et la voie de votre train, car traverser la gare avec des bagages peut prendre plusieurs minutes.",
        "Côté transports en commun, c'est un nœud majeur : métro 1 (vers Bastille, Châtelet, Concorde, les Champs-Élysées, La Défense), métro 14 (vers Châtelet, Saint-Lazare et Bercy, et au sud jusqu'à l'aéroport d'Orly), RER A (vers Châtelet–Les Halles, La Défense, Marne-la-Vallée–Chessy) et RER D (vers Châtelet et la gare du Nord).",
        "La gare de Bercy Bourgogne-Pays d'Auvergne se trouve à environ 10 minutes à pied au sud-est de la gare de Lyon, le long de la rue de Bercy. Elle accueille surtout des TER vers Sens, Auxerre, Dijon ou Nevers, des Intercités vers Nevers et Clermont-Ferrand et des OUIGO Train Classique. Elle est desservie par la station Bercy des lignes de métro 6 et 14. Beaucoup de voyageurs confondent les deux gares : si votre billet indique « Paris Bercy », ne vous présentez pas à la gare de Lyon.",
      ],
      tips: [
        "Entre la gare de Lyon et Bercy, la marche est souvent plus rapide que le métro une fois comptés les couloirs. Avec de lourds bagages ou par mauvais temps, la ligne 14 (une station) reste une option entièrement équipée d'ascenseurs.",
      ],
      links: [SNCF_CONNECT_LYON, SNCF_CONNECT_BERCY],
    },
    {
      title: "Austerlitz et Montparnasse : le Centre, l'Ouest et le Sud-Ouest",
      paragraphs: [
        "La gare d'Austerlitz, en bord de Seine face à la gare de Lyon, dessert en trains classiques le Centre et le Sud-Ouest : Intercités vers Orléans, Limoges, Brive, Cahors et Toulouse, TER Centre-Val de Loire. Elle est surtout la gare des Intercités de nuit, qui partent tous d'Austerlitz vers les Alpes, les Pyrénées, l'Occitanie ou la Côte d'Azur selon les lignes et les périodes. Certaines lignes de nuit sont ponctuellement suspendues pour travaux ou incidents : consultez le site SNCF avant de réserver. Austerlitz est desservie par les métros 5 et 10 et par le RER C, qui longe la Seine vers Saint-Michel, le musée d'Orsay, la tour Eiffel et Versailles.",
        "La gare Montparnasse, au sud-ouest de Paris, est la gare de l'Atlantique : TGV INOUI et OUIGO vers Le Mans, Rennes, Brest, Nantes, Angers, Tours, Poitiers, Bordeaux, puis Toulouse, Hendaye ou Arcachon via Bordeaux. Les TER vers Chartres et le Transilien N vers Versailles, Rambouillet ou Dreux complètent l'offre. Les quais des grandes lignes se trouvent en hauteur, au-dessus du niveau de la rue, avec des escalators et des ascenseurs : prévoyez quelques minutes pour monter depuis le métro.",
        "Montparnasse est reliée au métro par la grande station Montparnasse–Bienvenüe (lignes 4, 6, 12 et 13), connue pour ses longs couloirs et ses trottoirs roulants. Selon la ligne d'arrivée, le cheminement jusqu'aux quais des TGV peut prendre 5 à 10 minutes à pied.",
      ],
      list: [
        "Austerlitz → gare de Lyon : à pied par le pont Charles-de-Gaulle (environ 10 à 15 minutes) ou en bus (lignes 24, 57, 61, 63 ou 91, environ 10 minutes selon SNCF Connect).",
        "Austerlitz → gare du Nord ou gare de l'Est : métro 5 direct.",
        "Montparnasse → Austerlitz : métro 12 jusqu'à Sèvres-Babylone puis métro 10 (environ 17 minutes selon SNCF Connect), ou bus 91 direct.",
        "Montparnasse → gare de Lyon : métro 4 jusqu'à Châtelet puis métro 14 (environ 20 minutes selon SNCF Connect).",
        "Montparnasse → Bercy : métro 6 direct jusqu'à la station Bercy.",
      ],
      links: [INTERCITES_NUIT, SNCF_CONNECT_MONTPARNASSE],
    },
    {
      title: "La matrice des itinéraires gare à gare",
      paragraphs: [
        "Voici les liaisons les plus demandées entre gares parisiennes, avec l'itinéraire le plus simple en transports en commun et une durée indicative. La durée « porte à porte » comprend la marche dans les couloirs et l'attente sur le quai, mais pas la recherche de votre voie de départ ni d'éventuelles perturbations. Elle est donnée à titre d'ordre de grandeur, pour un adulte valide avec un bagage roulant, hors heures de pointe et hors travaux.",
        "Ces itinéraires ont été établis d'après les plans de lignes RATP et les pages d'aide de SNCF Connect. Le jour du voyage, utilisez un calculateur d'itinéraire en temps réel (application Île-de-France Mobilités, Bonjour RATP ou SNCF Connect) : il tient compte des travaux et des interruptions.",
      ],
      table: {
        caption: "Itinéraires conseillés entre les grandes gares parisiennes (durées indicatives porte à porte, hors perturbations)",
        head: ["Trajet", "Itinéraire conseillé", "Changements", "Durée indicative"],
        rows: [
          ["Nord ↔ Est", "À pied (environ 500 m)", "Aucun", "Environ 10 à 15 min"],
          ["Nord → Lyon", "RER D direct (ou RER B + RER A via Châtelet–Les Halles)", "0 (1 en alternative)", "Environ 20 à 30 min"],
          ["Nord → Montparnasse", "Métro 4 direct jusqu'à Montparnasse–Bienvenüe", "0", "Environ 35 à 45 min"],
          ["Nord → Saint-Lazare", "RER E de Magenta à Haussmann–Saint-Lazare", "0", "Environ 20 à 25 min"],
          ["Nord → Austerlitz", "Métro 5 direct", "0", "Environ 25 à 30 min"],
          ["Est → Montparnasse", "Métro 4 direct", "0", "Environ 30 à 40 min"],
          ["Est → Lyon", "Métro 5 jusqu'à Bastille puis métro 1 (ou à pied jusqu'au Nord puis RER D)", "1", "Environ 25 à 35 min"],
          ["Est → Austerlitz", "Métro 5 direct", "0", "Environ 20 à 30 min"],
          ["Saint-Lazare → Lyon", "Métro 14 direct", "0", "Environ 15 à 20 min"],
          ["Saint-Lazare → Montparnasse", "Métro 13 direct", "0", "Environ 20 à 30 min"],
          ["Saint-Lazare → Austerlitz", "Métro 14 jusqu'à Gare de Lyon puis à pied ou bus", "1", "Environ 30 à 40 min"],
          ["Lyon ↔ Austerlitz", "À pied par le pont Charles-de-Gaulle, ou bus", "Aucun", "Environ 10 à 15 min"],
          ["Lyon ↔ Bercy", "À pied par la rue de Bercy, ou métro 14 (1 station)", "Aucun", "Environ 10 min"],
          ["Lyon → Montparnasse", "Métro 14 jusqu'à Châtelet puis métro 4", "1", "Environ 30 à 40 min"],
          ["Montparnasse → Austerlitz", "Métro 12 puis 10 via Sèvres-Babylone, ou bus 91 direct", "1 (0 en bus)", "Environ 25 à 35 min"],
          ["Montparnasse ↔ Bercy", "Métro 6 direct", "0", "Environ 30 à 35 min"],
        ],
      },
      tips: [
        "Le bus 91 relie Montparnasse, Austerlitz, la gare de Lyon, la gare de l'Est et la gare du Nord. Il est plus lent que le métro et dépend de la circulation, mais il évite les escaliers : pratique avec une poussette ou de lourds bagages si vous avez du temps.",
        "Châtelet–Les Halles est la plus grande station souterraine d'Europe : une correspondance RER B → RER A y est simple sur le papier mais peut demander plusieurs minutes de marche aux heures d'affluence.",
      ],
      links: [RATP, IDFM],
    },
    {
      title: "Les trois liaisons à pied : Nord–Est, Lyon–Austerlitz, Lyon–Bercy",
      paragraphs: [
        "Trois paires de gares sont si proches que la marche est souvent la meilleure option, même avec une valise. Elle évite les escaliers du métro, n'exige aucun ticket et donne une durée prévisible.",
        "Entre la gare du Nord et la gare de l'Est, comptez environ 500 mètres. Depuis la gare du Nord, sortez côté rue de Dunkerque / rue d'Alsace ; la rue d'Alsace descend par un escalier vers la gare de l'Est, ce qui est pénible avec des bagages lourds : le boulevard de Denain puis le boulevard de Magenta et la rue du 8-Mai-1945 offrent un itinéraire sans marches, un peu plus long. Île-de-France Mobilités estime cette liaison à 8 à 14 minutes à pied.",
        "Entre la gare de Lyon et Austerlitz, on traverse la Seine par le pont Charles-de-Gaulle, réservé aux piétons et aux véhicules, avec de larges trottoirs. Le trajet fait environ 800 mètres à 1 kilomètre selon le hall de départ, soit 10 à 15 minutes à pied. La cour de la gare d'Austerlitz est vaste : repérez à l'avance si votre train part du hall principal ou des voies situées sous le grand hall en travaux depuis plusieurs années.",
        "Entre la gare de Lyon et Bercy, il suffit de longer la rue de Bercy vers le sud-est : environ 10 minutes. C'est le trajet le plus simple de Paris, à condition de ne pas confondre les deux gares au moment de partir.",
      ],
      list: [
        "Avec une valise à roulettes, privilégiez les trottoirs larges et les passages piétons plutôt que les raccourcis avec escaliers.",
        "De nuit, préférez les axes éclairés et fréquentés, notamment autour des gares du Nord et de l'Est.",
        "Par forte pluie, la marche reste possible mais le bus ou le taxi peuvent être plus confortables.",
        "Gardez votre billet de train à portée de main : certaines gares filtrent l'accès aux quais.",
      ],
      tips: [
        "Les applications de cartographie proposent parfois un métro pour ces liaisons courtes. Une fois comptés les couloirs et l'attente, la marche est souvent aussi rapide et plus simple.",
      ],
    },
    {
      title: "Combien de temps prévoir entre deux trains ?",
      paragraphs: [
        "Il n'existe pas de durée minimale officielle unique pour changer de gare à Paris. SNCF Connect conseille simplement de prévoir une marge entre l'arrivée à la gare et le départ du train. Le temps de trajet en métro ou RER n'est qu'une partie du problème : il faut descendre du train (souvent en queue d'un long convoi), sortir du hall, trouver la bonne station, attendre la rame, puis faire le chemin inverse dans la seconde gare et trouver la voie. Le moindre retard du premier train réduit d'autant votre marge.",
        "Les repères ci-dessous sont nos recommandations pratiques, pas une règle de la SNCF. Ils supposent un premier train à l'heure : en période de travaux, de grève ou de forte affluence (vacances scolaires, veille de jours fériés), ajoutez du temps.",
      ],
      table: {
        caption: "Marge conseillée entre l'arrivée d'un train et le départ du suivant, selon votre situation (recommandations indicatives)",
        head: ["Situation", "Liaison courte (à pied ou 1 ligne directe)", "Liaison avec changement", "Avant un Eurostar pour Londres"],
        rows: [
          ["Voyageur seul, bagage léger", "Au moins 45 min à 1 h", "Au moins 1 h à 1 h 15", "Ajouter le délai d'enregistrement Eurostar"],
          ["Bagages volumineux", "Au moins 1 h", "Au moins 1 h 30", "Au moins 2 h au total"],
          ["Famille avec enfants ou poussette", "Au moins 1 h 15", "Au moins 1 h 30 à 2 h", "Au moins 2 h au total"],
          ["Personne à mobilité réduite", "Au moins 1 h 30", "Au moins 2 h", "Au moins 2 h, assistance réservée"],
          ["Heure de pointe, travaux annoncés", "Ajouter 15 à 30 min", "Ajouter 30 min ou plus", "Ajouter 30 min ou plus"],
        ],
      },
      tips: [
        "Si votre billet propose un changement de gare très serré, choisissez un train suivant plus tardif lors de la réservation : quelques euros de différence valent mieux qu'un train manqué.",
        "Pour un TGV, les portes se ferment quelques minutes avant le départ et l'accès au quai peut être contrôlé. Pour un OUIGO, le délai de présentation indiqué sur le billet est plus long : respectez-le.",
      ],
    },
    {
      title: "Quel billet prendre pour changer de gare en 2026 ?",
      paragraphs: [
        "Dans Paris, un même titre est valable dans le métro, le RER et les trains de banlieue : le ticket Métro-Train-RER. Depuis la réforme tarifaire de 2025, son prix ne dépend plus de la distance en Île-de-France (hors aéroports), et il permet un trajet avec correspondances dans la limite de 2 heures sans sortir du réseau. Le bus et le tramway utilisent un titre distinct, le ticket Bus-Tram, qui ne permet pas de passer dans le métro.",
        "Les tickets cartonnés ont disparu des distributeurs : on achète désormais ses tickets sur une carte Navigo Easy (vendue 2 € en station), sur son téléphone via l'application Île-de-France Mobilités ou Bonjour RATP, ou on paie au fil de ses trajets avec un compte Navigo Liberté+. Les tarifs ci-dessous sont ceux en vigueur au 1er janvier 2026 ; une nouvelle hausse est annoncée pour 2027, vérifiez les prix sur le site officiel avant votre voyage.",
      ],
      table: {
        caption: "Principaux titres de transport utiles entre gares parisiennes (tarifs Île-de-France Mobilités 2026, plein tarif)",
        head: ["Titre", "Prix 2026", "Validité", "Bon à savoir"],
        rows: [
          ["Ticket Métro-Train-RER", "2,55 € (1,30 € tarif réduit)", "Métro, RER, train, 2 h sans sortir du réseau", "Couvre tous les trajets entre gares parisiennes"],
          ["Ticket Métro-Train-RER via Navigo Liberté+", "2,04 €", "Idem, facturé après usage", "Nécessite un compte et une carte Navigo personnelle"],
          ["Ticket Bus-Tram", "2,05 € (1,05 € tarif réduit)", "Bus et tramway, 1 h 30 avec correspondances bus/tram", "Utile pour le bus 91, non valable dans le métro"],
          ["Forfait Navigo Jour", "12,30 €", "Illimité sur toute la région pour une journée (hors aéroports)", "Intéressant si vous faites plusieurs trajets dans la journée"],
          ["Ticket Paris Région-Aéroports", "14 €", "Trajets vers ou depuis les aéroports", "Non nécessaire entre deux gares parisiennes"],
          ["Support Navigo Easy", "2 €", "Carte rechargeable, non nominative", "Une carte par personne pour voyager ensemble"],
        ],
      },
      tips: [
        "Chaque voyageur doit avoir son propre titre validé : une seule carte Navigo Easy ne peut pas servir à plusieurs personnes en même temps.",
        "Un ticket Métro-Train-RER ne permet pas de prendre le bus. Pour le bus 91, il faut un ticket Bus-Tram (ou un forfait Navigo).",
      ],
      links: [IDFM_TARIFS],
    },
    {
      title: "Bagages, poussettes et consignes : ce qu'il faut savoir",
      paragraphs: [
        "La RATP admet dans ses transports les sacs, paquets et bagages qu'une personne peut porter seule, à condition de ne pas gêner les autres voyageurs ni la circulation. Les agents peuvent refuser ou verbaliser un objet trop encombrant, surtout aux heures de pointe. En pratique, une ou deux valises de voyage par personne passent sans difficulté, mais les portillons, les escaliers et les rames bondées rendent le trajet pénible. Les poussettes sont admises et doivent être pliées autant que possible ; les vélos non pliants ne sont acceptés que dans le RER, aux emplacements prévus.",
        "Pour faciliter le trajet, utilisez les grands portillons (signalés pour les voyageurs avec bagages ou poussettes), évitez les heures de pointe (en général 7 h 30–9 h 30 et 17 h–19 h 30 en semaine), montez en tête ou en queue de rame où il y a plus de place, et ne bloquez pas les portes.",
        "Si vous avez plusieurs heures entre deux trains, déposer ses valises permet de profiter de Paris. Plusieurs grandes gares disposent d'une consigne à bagages, souvent gérée par un prestataire, avec un contrôle des bagages aux rayons X à l'entrée et des horaires d'ouverture limités (en général du petit matin au soir). Les emplacements, horaires et tarifs varient d'une gare à l'autre et changent régulièrement : vérifiez-les sur le site SNCF Gares & Connexions, rubrique services de votre gare. Des services privés de dépôt chez des commerçants partenaires existent aussi autour des gares.",
      ],
      list: [
        "Une valise par main au maximum : gardez une main libre pour les rampes et les portillons.",
        "Étiquetez vos bagages avec nom et téléphone.",
        "Prévoyez la monnaie ou la carte pour la consigne, et le temps du contrôle aux rayons X.",
        "Ne laissez jamais un bagage sans surveillance : il peut être considéré comme suspect et entraîner l'interruption du trafic.",
        "Avec une poussette, repérez les ascenseurs sur le plan de la station avant de descendre.",
      ],
      tips: [
        "Les consignes ferment le soir : si votre train part tard, vérifiez l'heure de fermeture avant de déposer vos bagages.",
      ],
      links: [RATP_BAGAGES, GARES_CONNEXIONS],
    },
    {
      title: "Accessibilité : changer de gare en fauteuil roulant ou avec une mobilité réduite",
      paragraphs: [
        "Le métro parisien historique reste peu accessible : la plupart des stations n'ont ni ascenseur ni accès de plain-pied, et la RATP reconnaît qu'une mise en accessibilité totale du réseau ancien n'est pas possible à court terme. La grande exception est la ligne 14, accessible en autonomie sur toutes ses stations. Or elle dessert justement Saint-Lazare, la gare de Lyon et Bercy : c'est un atout précieux pour les voyageurs en fauteuil roulant.",
        "Le RER est partiellement accessible, avec des ascenseurs dans de nombreuses gares, mais une lacune parfois importante entre le quai et le train. Les bus parisiens, dont le 91 qui relie plusieurs grandes gares, sont équipés de palettes et d'emplacements pour fauteuil. Avant le voyage, consultez le registre d'accessibilité de la RATP et l'état des ascenseurs, qui peuvent être en panne.",
        "Dans les gares SNCF, un service d'assistance gratuit aide à monter et descendre du train et à cheminer dans la gare. Depuis 2026, les demandes d'assistance en gare passent par la plateforme Assist'enGare, qui remplace les anciens services régionaux ; la ligne Accès Plus reste joignable par téléphone. Réservez l'assistance dès l'achat de votre billet, et au plus tard dans le délai indiqué par la SNCF (24 heures selon les informations publiées en 2026). Sans réservation, l'assistance n'est pas garantie.",
      ],
      list: [
        "Saint-Lazare ↔ gare de Lyon ↔ Bercy : ligne 14, accessible en autonomie.",
        "Gare du Nord ↔ gare de l'Est : trottoirs, avec un itinéraire sans escalier par le boulevard de Magenta.",
        "Gare de Lyon ↔ Austerlitz : pont Charles-de-Gaulle, plat, ou bus accessibles.",
        "Montparnasse : pas de RER et métro peu accessible ; bus 91 ou taxi adapté conseillés.",
        "Liaisons longues (Nord ↔ Montparnasse, par exemple) : le taxi adapté ou le bus restent souvent les plus simples.",
      ],
      tips: [
        "Prévoyez au moins 2 heures entre deux trains en fauteuil roulant : l'assistance à l'arrivée, l'attente d'un ascenseur ou un équipement hors service allongent vite le trajet.",
      ],
      links: [RATP_ACCESSIBILITE, SNCF_ASSISTANCE, { label: "Guide : Paris en fauteuil roulant, les transports accessibles", href: "/mag/paris-fauteuil-roulant-transports-accessibles" }],
    },
    {
      title: "Correspondance manquée : quels sont vos droits ?",
      paragraphs: [
        "Il n'existe pas, à notre connaissance, de « correspondance assurée » générale qui garantirait le passage d'une gare parisienne à une autre. Tout dépend de la façon dont votre voyage a été acheté. Si vos deux trains figurent sur une même réservation SNCF, l'itinéraire a été construit avec une durée de correspondance jugée réaliste par le transporteur. En cas de retard imprévu du premier train SNCF, la SNCF indique que le personnel en gare vérifie que la correspondance était réaliste, remet une attestation de retard et indique le prochain train, que vous pouvez emprunter sans racheter de billet.",
        "Si, au contraire, vous avez acheté deux billets séparés (par exemple un TGV et un train d'un autre opérateur, ou deux réservations distinctes), chaque transporteur n'est responsable que de son propre trajet : un retard du premier train ne vous donne pas automatiquement droit à une place dans le second. C'est la principale raison de prévoir une marge confortable. Pour certains voyages internationaux, la SNCF propose un « Billet Direct » regroupant les trajets en correspondance, avec des temps minimum et maximum fixés par l'entreprise. Le règlement européen sur les droits des voyageurs ferroviaires prévoit par ailleurs des protections renforcées lorsque le voyage est vendu sous un billet unique.",
      ],
      ordered: true,
      list: [
        "Avant l'achat, vérifiez si votre voyage avec changement de gare est vendu sous une seule réservation.",
        "En cas de retard du premier train, prévenez le contrôleur et gardez votre billet.",
        "À l'arrivée, demandez une attestation de retard au guichet ou à l'accueil de la gare.",
        "Renseignez-vous immédiatement sur le prochain train possible vers votre destination.",
        "Conservez tous vos justificatifs pour une éventuelle demande de compensation.",
      ],
      tips: [
        "Les compensations pour retard (comme la garantie G30 sur les TGV INOUI et Intercités) se calculent à l'arrivée à la destination finale : gardez vos billets jusqu'au bout du voyage.",
      ],
      links: [SNCF_CORRESPONDANCE],
    },
    {
      title: "Le taxi entre deux gares : quand c'est pertinent et combien ça coûte",
      paragraphs: [
        "Pour un voyageur seul et léger, le métro ou le RER restent presque toujours plus rapides et moins chers que le taxi, surtout aux heures de pointe où la circulation est dense autour des gares. Le taxi devient intéressant dans plusieurs cas : beaucoup de bagages, des enfants en bas âge, une personne âgée ou à mobilité réduite, un trajet tard le soir quand le métro est moins fréquent, ou une liaison avec changement (Montparnasse ↔ gare de l'Est, par exemple). À plusieurs, le coût par personne se rapproche aussi de celui des transports en commun.",
        "Chaque grande gare dispose d'une station de taxis officielle, signalée par des panneaux « Taxis » dans le hall. Prenez toujours votre taxi à cette station ou réservez-le : les taxis parisiens sont reconnaissables à leur lumineux « TAXI PARISIEN » sur le toit, et le racolage dans les halls par des chauffeurs non autorisés est illégal. Aux heures d'arrivée des TGV et Eurostar, la file d'attente peut être longue.",
        "Entre deux gares parisiennes, la course est payée au compteur, selon les tarifs réglementés fixés par arrêté pour 2026 : prise en charge de 3 €, puis 1,30 € par kilomètre en tarif A, 1,66 € en tarif B et 1,76 € en tarif C selon le jour, l'heure et la zone, avec une course minimum de 8 €. À l'arrêt ou au ralenti, le compteur facture le temps passé : dans les embouteillages, le prix dépend donc davantage de la circulation que de la distance. Pour estimer une course précise, utilisez notre simulateur de prix.",
      ],
      image: { src: "/images/mag/guide-gare-taxis.jpg", alt: "Station de taxis de nuit devant une gare parisienne avec un van électrique noir", caption: "Chaque grande gare parisienne dispose d'une station de taxis officielle (image d'illustration)." },
      table: {
        caption: "Taxi entre gares parisiennes : repères tarifaires 2026 (tarifs réglementés, au compteur)",
        head: ["Élément", "Montant 2026", "Commentaire"],
        rows: [
          ["Prise en charge", "3 €", "Comptée au départ de chaque course"],
          ["Tarif A (au kilomètre)", "1,30 €", "Tarif de jour le plus courant dans Paris"],
          ["Tarif B (au kilomètre)", "1,66 €", "Notamment soirées, nuits et certains jours"],
          ["Tarif C (au kilomètre)", "1,76 €", "Cas prévus par l'arrêté (horaires et zones)"],
          ["Course minimum", "8 €", "Même pour un trajet très court, comme Lyon ↔ Austerlitz"],
          ["Taxi van Seven Taxi, supplément à partir du 5e passager", "{{extraPassenger}}", "Course minimum {{minimumFare}} ; majoration de réservation {{bookingFee}} possible"],
        ],
      },
      tips: [
        "Le prix final dépend de la circulation : estimez votre course avec le simulateur, puis comparez avec le coût des tickets pour tout le groupe.",
        "Si vous enchaînez avec un aéroport plutôt qu'une autre gare, les trajets entre Paris et Roissy ou Orly sont au forfait : {{cdgRiveDroite}} ou {{cdgRiveGauche}} pour Roissy, {{orlyRiveDroite}} ou {{orlyRiveGauche}} pour Orly selon la rive.",
      ],
      links: [
        { label: "Simulateur de prix taxi", href: "/simulateur-prix-taxi", note: "estimez une course entre deux gares" },
        { label: "Nos tarifs", href: "/tarifs" },
        { label: "Guide : les gares parisiennes en taxi", href: "/mag/gares-parisiennes-taxi" },
        PREFECTURE,
      ],
    },
    {
      title: "En groupe, en famille ou avec un fauteuil : le taxi van 7 places",
      paragraphs: [
        "Au-delà de quatre passagers, un taxi classique ne suffit plus et il faut deux voitures. Un taxi van permet de garder le groupe ensemble avec ses bagages. Seven Taxi est l'une des options possibles pour ce type de trajet : un taxi van 100 % électrique jusqu'à 7 places, avec un grand coffre, des portes coulissantes, une climatisation multizone et des vitres teintées.",
        "Le véhicule est aussi équipé pour le transport de personnes en fauteuil roulant (TPMR) : rampe arrière antidérapante et plancher surbaissé, ancrage 4 points homologué et ceinture dédiée. Il peut accueillir 1 fauteuil roulant et jusqu'à 5 accompagnants, ou jusqu'à 7 passagers assis. Pour un changement de gare avec horaire serré, réservez à l'avance en indiquant votre numéro de train d'arrivée, le nombre de passagers et de bagages, et l'heure du train suivant.",
      ],
      list: [
        "Pour qui : familles nombreuses, groupes d'amis, voyageurs très chargés, personnes en fauteuil roulant et leurs accompagnants.",
        "Avantages : un seul véhicule, pas d'escaliers ni de portillons, prise en charge à la station ou au point de rendez-vous convenu.",
        "Limites : soumis à la circulation, souvent dense autour des gares aux heures de pointe ; prévoyez la même marge qu'en transports en commun.",
        "Réservation : en ligne ou par téléphone, prix au compteur entre gares avec estimation préalable.",
      ],
      links: [
        { label: "Réserver un taxi van", href: "/reservation" },
        { label: "Guide : taxi PMR à Paris", href: "/mag/taxi-pmr-paris-fauteuil-roulant" },
      ],
    },
    {
      title: "Sécurité : pickpockets et arnaques autour des gares",
      paragraphs: [
        "Les grandes gares et les lignes de métro qui les relient figurent parmi les lieux les plus fréquentés de Paris, et donc parmi les plus exposés aux vols à la tire. Les pickpockets profitent des moments d'inattention : montée dans une rame bondée, passage des portillons, consultation d'un plan, chargement d'une valise. Quelques réflexes suffisent à réduire fortement le risque.",
        "Méfiez-vous aussi des sollicitations dans les halls : fausses pétitions, personnes proposant de vous aider à acheter un ticket au distributeur, offres de transport par des chauffeurs non identifiés. Les vrais taxis parisiens attendent à la station officielle ou viennent sur réservation ; les agents SNCF et RATP portent un uniforme et un badge.",
      ],
      list: [
        "Gardez téléphone, portefeuille et passeport dans une poche intérieure ou un sac fermé porté devant vous.",
        "Ne posez pas votre téléphone sur une table de café ou un rebord de quai.",
        "Dans la rame, gardez vos valises à portée de main et dans votre champ de vision.",
        "Achetez vos tickets uniquement aux distributeurs, aux guichets ou dans les applications officielles.",
        "Refusez l'aide spontanée d'inconnus aux distributeurs et aux portillons.",
        "En cas de vol, signalez-le aux agents ou au 31 17 (numéro d'alerte sûreté des transports SNCF et RATP), puis déposez plainte.",
      ],
      tips: [
        "Les annonces « attention aux pickpockets » diffusées dans le métro signalent souvent la présence de voleurs sur la ligne : redoublez alors de vigilance.",
      ],
      links: [OT_PARIS],
    },
  ],
  faq: [
    ["Comment aller de la gare du Nord à la gare de Lyon ?", "Le plus simple est le RER D, direct entre les deux gares, avec un trajet d'environ 8 minutes selon SNCF Connect (comptez 20 à 30 minutes porte à porte). En cas de travaux sur le RER D, prenez le RER B jusqu'à Châtelet–Les Halles puis le RER A jusqu'à la gare de Lyon. Un ticket Métro-Train-RER (2,55 € en 2026) suffit."],
    ["Comment aller de la gare du Nord à Montparnasse ?", "La ligne 4 du métro relie directement les deux gares, de Gare du Nord à Montparnasse–Bienvenüe, sans changement. Comptez environ 35 à 45 minutes porte à porte, en incluant les longs couloirs de Montparnasse jusqu'aux quais des TGV."],
    ["Comment aller de la gare de Lyon à Montparnasse ?", "Prenez la ligne 14 jusqu'à Châtelet, puis la ligne 4 jusqu'à Montparnasse–Bienvenüe. SNCF Connect estime le trajet à environ 20 minutes ; prévoyez 30 à 40 minutes porte à porte. Le bus 91 relie aussi les deux gares sans changement, plus lentement."],
    ["Peut-on aller à pied de la gare du Nord à la gare de l'Est ?", "Oui. Les deux gares sont distantes d'environ 500 mètres et Île-de-France Mobilités estime la marche à 8 à 14 minutes. Avec des bagages lourds, privilégiez l'itinéraire sans escalier par le boulevard de Magenta plutôt que l'escalier de la rue d'Alsace."],
    ["Combien de temps prévoir pour changer de gare à Paris ?", "Il n'y a pas de durée officielle. Nous conseillons au minimum 1 heure entre l'arrivée et le départ pour une liaison directe avec bagages, 1 h 30 avec un changement ou en famille, et au moins 2 heures avant un Eurostar pour Londres ou pour une personne en fauteuil roulant. Ajoutez du temps en heure de pointe ou en cas de travaux."],
    ["Quel ticket acheter pour aller d'une gare parisienne à une autre ?", "Le ticket Métro-Train-RER, au prix de 2,55 € en 2026 (2,04 € avec Navigo Liberté+), est valable 2 heures dans le métro, le RER et les trains de banlieue sans sortir du réseau. Il se charge sur une carte Navigo Easy ou sur un téléphone. Pour le bus, il faut un ticket Bus-Tram à 2,05 €."],
    ["Peut-on prendre le métro avec de grosses valises ?", "Oui, la RATP accepte les bagages qu'une personne peut porter seule, s'ils ne gênent pas les autres voyageurs. Évitez les heures de pointe, utilisez les portillons larges et gardez vos valises près de vous. Avec beaucoup de bagages ou des enfants, le taxi peut être plus confortable."],
    ["Si mon premier train est en retard et que je rate ma correspondance dans une autre gare, que se passe-t-il ?", "Si vos deux trains font partie d'une même réservation SNCF, le personnel en gare peut vous remettre une attestation de retard et vous indiquer le prochain train, que vous pourrez prendre sans racheter de billet. Avec deux billets achetés séparément, chaque transporteur n'est responsable que de son trajet : d'où l'intérêt d'une marge large."],
    ["Où trouver une consigne à bagages dans les gares parisiennes ?", "Plusieurs grandes gares disposent d'une consigne, souvent avec contrôle aux rayons X et des horaires limités. Les emplacements, horaires et tarifs changent régulièrement : consultez la page de votre gare sur le site SNCF Gares & Connexions avant de vous déplacer."],
    ["Combien coûte un taxi entre deux gares parisiennes ?", "La course est au compteur selon les tarifs réglementés 2026 : 3 € de prise en charge, puis 1,30 € à 1,76 € par kilomètre selon le tarif, avec un minimum de 8 €. Le temps passé dans les embouteillages est aussi facturé, donc le prix dépend beaucoup de la circulation. Utilisez notre simulateur pour une estimation."],
  ],
  sources: [
    IDFM_TARIFS,
    RATP_BAGAGES,
    RATP_ACCESSIBILITE,
    SNCF_CONNECT_NORD,
    SNCF_CONNECT_LYON,
    SNCF_CONNECT_MONTPARNASSE,
    SNCF_CORRESPONDANCE,
    SNCF_ASSISTANCE,
    EUROSTAR_NORD,
    PARIS_TUNNEL,
    GARES_CONNEXIONS,
    PREFECTURE,
  ],
};
