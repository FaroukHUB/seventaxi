import type { MagArticle } from "../types";
import { OT_PARIS, VISIT_REGION, PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

const SNCF = { label: "SNCF Connect", href: "https://www.sncf-connect.com", note: "trains, TGV et gares, dont la gare de Roissy-CDG 2" };

export const article: MagArticle = {
  slug: "roissy-cdg-paris-en-groupe",
  category: "Aéroports",
  title: "Roissy-CDG → Paris en groupe : taxi van 7 places, RER ou bus ?",
  description:
    "Roissy-CDG vers Paris à plusieurs avec bagages : RER B, bus ou taxi van 7 places au forfait. Tableaux comparatifs, terminaux, réservation et conseils.",
  intro:
    "Vous atterrissez à Roissy-Charles de Gaulle à 5, 6, 7 personnes, avec des valises, des enfants ou une poussette ? L'aéroport se trouve à environ 25 km au nord-est de Paris, et le trajet jusqu'à votre hôtel ou votre domicile peut vite devenir la partie la plus fatigante du voyage. Ce guide compare honnêtement les solutions pour rejoindre Paris, La Défense ou le Val-d'Oise en groupe — RER B, bus, taxis classiques et taxi van 7 places — et vous explique comment préparer une arrivée sereine, du hall des arrivées jusqu'à la porte.",
  image: "/images/mag/aeroport-arrivees.jpg",
  imageAlt: "Hall des arrivées d'un aéroport avec un chariot de valises",
  readingMinutes: 15,
  publishedAt: "2026-12-07",
  keywords: [
    "taxi groupe Roissy CDG",
    "taxi van CDG Paris",
    "taxi 7 places aéroport Charles de Gaulle",
    "taxi 7 places Roissy",
    "transfert aéroport CDG famille",
    "forfait taxi Roissy Paris rive droite",
    "forfait taxi Roissy Paris rive gauche",
    "RER B ou taxi Roissy en groupe",
    "taxi grand coffre aéroport CDG",
    "taxi familial Roissy Charles de Gaulle",
    "navette aéroport CDG groupe",
    "taxi Roissy La Défense",
    "taxi Roissy Bezons Val-d'Oise",
    "taxi CDG Disneyland en groupe",
    "taxi PMR aéroport Roissy",
    "réserver taxi van Roissy à l'avance",
    "accueil pancarte aéroport CDG",
  ],
  essentials: [
    "Taxi entre Roissy-CDG et Paris intra-muros : forfait de {{cdgRiveDroite}} (rive droite) ou {{cdgRiveGauche}} (rive gauche), bagages inclus, quel que soit le trafic.",
    "Supplément de {{extraPassenger}} par passager à partir du 5e : un seul taxi van 7 places remplace deux berlines et le groupe reste ensemble.",
    "Le RER B et les bus restent les options les plus économiques pour voyager léger, mais deviennent contraignants avec enfants et grosses valises.",
    "Hors Paris intra-muros (La Défense, Bezons, Ermont, Disneyland, Versailles…), le prix est donné sur estimation à la réservation.",
    "Donnez votre numéro de vol, votre terminal, le nombre exact de passagers et de bagages : la prise en charge suit l'heure réelle d'atterrissage.",
    "Siège enfant, fauteuil roulant, poussette : signalez-le dès la réservation pour que le véhicule soit adapté.",
  ],
  sections: [
    {
      title: "Arriver à Roissy-CDG en groupe : ce qui change",
      paragraphs: [
        "Seul avec un sac à dos, rejoindre Paris depuis Roissy-Charles de Gaulle est simple : on suit les panneaux, on prend un train ou un bus, et on s'adapte. À plusieurs, l'équation est différente. Il faut regrouper tout le monde après le contrôle et le retrait des bagages, compter les valises, surveiller les enfants, puis faire entrer l'ensemble dans un même moyen de transport — et recommencer à chaque correspondance.",
        "Les solutions qui semblent les plus avantageuses sur le papier ne le sont pas toujours une fois multipliées par le nombre de voyageurs et de bagages. Un ticket de transport en commun par personne, plus l'effort de porter des valises dans les escaliers, plus le dernier trajet entre la gare et l'hôtel : le calcul mérite d'être fait honnêtement avant le départ.",
        "À l'inverse, un taxi classique ne transporte en principe que quatre passagers, avec un coffre limité. Pour un groupe de cinq à sept personnes, cela signifie souvent deux voitures, deux courses à payer et un groupe séparé. C'est précisément le cas de figure pour lequel un taxi van 7 places, avec un grand coffre, a été pensé.",
      ],
    },
    {
      title: "Comparatif : RER B, bus, taxis classiques ou taxi van 7 places",
      paragraphs: [
        "Voici une vue d'ensemble des principales solutions pour aller de Roissy-CDG à Paris. Les tarifs des transports en commun évoluent régulièrement : consultez les sites officiels de la RATP et d'Île-de-France Mobilités pour les prix à jour.",
      ],
      table: {
        caption: "Rejoindre Paris depuis Roissy-CDG : avantages et limites selon votre groupe",
        head: ["Option", "Arrivée dans Paris", "Avec bagages", "En groupe de 5 à 7"],
        rows: [
          ["RER B", "Gare du Nord, Châtelet-Les Halles, Saint-Michel, Denfert-Rochereau…", "Escaliers, affluence aux heures de pointe", "Économique, mais un titre par personne et des correspondances"],
          ["Bus 350, 351 et Express 9517", "Gare de l'Est, Nation ou Saint-Denis Pleyel selon la ligne", "Place limitée, trajet soumis au trafic", "Long avec un groupe ; le Roissybus Opéra n'existe plus depuis mars 2026"],
          ["Bus de nuit Noctilien", "Plusieurs gares parisiennes", "Peu adapté aux grosses valises", "Solution de dépannage la nuit"],
          ["2 taxis classiques", "Porte à porte", "Coffres limités", "Groupe séparé, deux forfaits à payer"],
          ["1 taxi van 7 places", "Porte à porte", "Grand coffre", "Tout le monde ensemble, un forfait + suppléments passagers"],
        ],
      },
      tips: [
        "Le CDG Express, liaison ferroviaire directe entre Roissy et la gare de l'Est, n'est pas encore en service : ne le prévoyez pas dans votre itinéraire.",
      ],
    },
    {
      title: "Le RER B depuis l'aéroport Charles de Gaulle",
      paragraphs: [
        "Le RER B relie l'aéroport au centre de Paris avec deux gares à Roissy : « Aéroport Charles de Gaulle 1 », accessible depuis les terminaux 1 et 3, et « Aéroport Charles de Gaulle 2 TGV », située au cœur du terminal 2. Les trains desservent ensuite notamment Gare du Nord, Châtelet-Les Halles, Saint-Michel Notre-Dame et Denfert-Rochereau.",
        "Pour une personne seule ou un couple qui voyage léger, c'est souvent la solution la moins chère. En groupe, quelques points deviennent vite pénibles : l'achat d'un titre par voyageur, les tourniquets à franchir avec des valises, des rames parfois bondées aux heures de pointe, et surtout la correspondance à la sortie, avec escaliers et couloirs dans les grandes gares parisiennes.",
        "Le RER B connaît aussi, comme toute ligne très fréquentée, des travaux le week-end ou des perturbations. Avant de partir, consultez l'info trafic sur le site de la RATP ou d'Île-de-France Mobilités : un trajet de substitution en bus avec sept valises et des enfants fatigués n'a rien d'agréable.",
      ],
      links: [RATP, IDFM],
    },
    {
      title: "Les bus : lignes 350, 351, 9517 et Noctilien",
      paragraphs: [
        "Le Roissybus, qui reliait directement les terminaux au quartier de l'Opéra, a cessé de circuler le 1er mars 2026. De jour, il reste les bus 350 et 351, plus lents car ils marquent de nombreux arrêts, et la ligne Express 9517 vers Saint-Denis Pleyel. Ils évitent les escaliers du RER, mais il faudra le plus souvent reprendre un métro ou un taxi à l'arrivée. Le détail est dans notre guide « Comment aller à Roissy-CDG depuis Paris ».",
        "La nuit, quand le RER ne circule plus, les bus Noctilien desservent l'aéroport et rejoignent plusieurs gares parisiennes. Ils rendent service, mais le trajet est long, les arrêts nombreux et la place pour les grosses valises limitée. Les horaires, fréquences et tarifs de ces lignes sont publiés sur les sites de la RATP et d'Île-de-France Mobilités.",
      ],
      list: [
        "Avantage : pas de changement jusqu'au terminus.",
        "Limite : un seul point d'arrivée dans Paris, à compléter par un autre trajet.",
        "Limite : temps de parcours dépendant du trafic, comme pour la route.",
        "Pour les groupes : chacun porte ses bagages, et il faut parfois patienter pour monter tous ensemble.",
      ],
      links: [RATP, { label: "Guide complet : comment aller à Roissy-CDG depuis Paris", href: "/mag/comment-aller-a-roissy-cdg-depuis-paris" }],
    },
    {
      title: "Le forfait taxi Roissy-CDG ↔ Paris : prix fixe, bagages inclus",
      paragraphs: [
        "Entre l'aéroport Roissy-Charles de Gaulle et Paris intra-muros, les taxis appliquent un forfait fixé par arrêté : un prix pour Paris rive droite, un autre pour Paris rive gauche. Le côté de la Seine retenu est celui de votre adresse de destination (ou de départ, dans le sens Paris → Roissy). Le forfait s'applique quel que soit le trafic et l'heure de la journée, bagages compris.",
        "Pour un groupe, Seven Taxi applique ce forfait jusqu'à 4 passagers, puis un supplément par passager à partir du 5e. Vous savez donc à l'avance ce que coûtera le trajet, même si l'autoroute A1 ou A3 est chargée à votre arrivée.",
        "Au-delà de Paris intra-muros — La Défense, la petite et la grande couronne, Disneyland Paris ou Versailles — la course n'est pas au forfait : le prix vous est communiqué sous forme d'estimation au moment de la réservation.",
      ],
      table: {
        caption: "Forfaits en vigueur appliqués par Seven Taxi",
        head: ["Trajet", "Prix (jusqu'à 4 passagers)", "Par passager à partir du 5e"],
        rows: [
          ["Roissy-CDG ↔ Paris rive droite", "{{cdgRiveDroite}}", "{{extraPassenger}}"],
          ["Roissy-CDG ↔ Paris rive gauche", "{{cdgRiveGauche}}", "{{extraPassenger}}"],
          ["Roissy-CDG ↔ hors Paris intra-muros", "Sur estimation à la réservation", "Selon estimation"],
        ],
      },
      image: { src: "/images/mag/van-bagages.jpg", alt: "Van noir chargé de valises devant un terminal d'aéroport", caption: "Un seul véhicule pour le groupe et toutes les valises (image d'illustration)." },
      links: [PREFECTURE],
    },
    {
      title: "Pourquoi un taxi van 7 places pour un groupe ou une famille",
      paragraphs: [
        "Un taxi van 7 places ou 7 places réunit dans un seul véhicule ce qui demanderait autrement deux berlines. Le groupe voyage ensemble, arrive en même temps à la même adresse, et il n'y a qu'une seule réservation à gérer. Pour une famille avec grands-parents et enfants, une équipe en déplacement professionnel ou un groupe d'amis, c'est un vrai confort.",
        "Le grand coffre du van est l'autre argument. Les valises de soute, les bagages cabine, une poussette pliée ou un équipement encombrant trouvent plus facilement leur place que dans le coffre d'une voiture classique. Indiquez néanmoins toujours le nombre et la taille des bagages : un van a lui aussi ses limites, et il vaut mieux le savoir avant l'atterrissage que sur le trottoir.",
        "Enfin, le taxi van permet de rejoindre directement des destinations moins bien desservies en transports en commun depuis l'aéroport : un quartier d'affaires, une commune de banlieue, un parc de loisirs ou un hôtel excentré.",
      ],
      table: {
        caption: "Deux taxis classiques ou un taxi van : la comparaison pour 6 passagers",
        head: ["Critère", "2 taxis classiques", "1 taxi van 7 places"],
        rows: [
          ["Nombre de véhicules", "2", "1"],
          ["Prix Roissy ↔ Paris", "Deux forfaits", "Un forfait + {{extraPassenger}} par passager à partir du 5e"],
          ["Groupe", "Séparé pendant le trajet", "Ensemble du terminal à l'arrivée"],
          ["Bagages", "Répartis entre deux coffres", "Un grand coffre commun"],
          ["Organisation", "Deux réservations, deux rendez-vous", "Une seule réservation"],
        ],
      },
    },
    {
      title: "Bien connaître les terminaux de Roissy-Charles de Gaulle",
      paragraphs: [
        "Roissy-CDG est un aéroport très étendu, organisé en trois terminaux : le terminal 1, le terminal 2 — lui-même divisé en plusieurs halls, de 2A à 2G — et le terminal 3. Ils sont éloignés les uns des autres, et passer de l'un à l'autre à pied n'est pas toujours possible. Le CDGVAL, métro automatique gratuit, relie les terminaux 1, 2 et 3 ainsi que les gares RER.",
        "Pour un rendez-vous avec un taxi, connaître votre terminal et votre hall exact est essentiel : c'est l'information qui permet au chauffeur de vous attendre au bon endroit. Elle figure sur votre billet ou votre carte d'embarquement, mais peut changer : vérifiez-la la veille sur le site de Paris Aéroport ou de votre compagnie.",
      ],
      list: [
        "Terminal 1 : bâtiment circulaire historique, relié à la gare RER « Aéroport CDG 1 » par le CDGVAL.",
        "Terminal 2 (2A à 2G) : le plus vaste, avec la gare « Aéroport CDG 2 TGV » où s'arrêtent RER B et TGV.",
        "Terminal 3 : situé près de Roissypôle et de la gare « Aéroport CDG 1 ».",
      ],
      tips: [
        "Le hall 2G est plus éloigné du reste du terminal 2 : si votre vol y arrive, prévoyez un peu plus de temps et signalez-le lors de la réservation.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Au-delà de Paris : La Défense, Bezons, Ermont, Disneyland, Versailles",
      paragraphs: [
        "Tous les voyageurs ne vont pas dans Paris intra-muros. Basé autour de Bezons et Ermont, dans le Val-d'Oise, Seven Taxi assure aussi les transferts entre Roissy-CDG et l'ouest parisien, le quartier d'affaires de La Défense, les communes du Val-d'Oise et des Hauts-de-Seine, ainsi que les grandes destinations touristiques d'Île-de-France.",
        "Pour ces trajets, il n'existe pas de forfait réglementé : le prix dépend de la distance et vous est communiqué sous forme d'estimation au moment de la réservation. N'hésitez pas à demander cette estimation avant de choisir entre taxi et transports en commun.",
      ],
      table: {
        caption: "Principales destinations au départ de Roissy-CDG",
        head: ["Destination", "Tarif Seven Taxi", "Pourquoi le taxi van"],
        rows: [
          ["Paris rive droite", "{{cdgRiveDroite}} (forfait)", "Porte à porte, prix fixe"],
          ["Paris rive gauche", "{{cdgRiveGauche}} (forfait)", "Porte à porte, prix fixe"],
          ["La Défense", "Sur estimation", "Arrivée directe au pied de la tour ou de l'hôtel"],
          ["Bezons, Ermont, Val-d'Oise", "Sur estimation", "Évite plusieurs correspondances en transports"],
          ["Disneyland Paris", "Sur estimation", "Familles, poussettes et valises dans un seul véhicule"],
          ["Versailles", "Sur estimation", "Trajet direct sans traverser Paris en transports"],
          ["Aéroport d'Orly ou gares parisiennes", "Sur estimation", "Correspondance entre deux voyages avec bagages"],
        ],
      },
      links: [VISIT_REGION],
    },
    {
      title: "Comment réserver un taxi van à Roissy-CDG",
      paragraphs: [
        "Pour un groupe, réserver à l'avance est fortement recommandé : un van 7 places n'est pas un véhicule que l'on trouve à coup sûr à la station de taxis, et l'attente avec toute une famille après un long vol est la dernière chose que l'on souhaite. Vous pouvez réserver en ligne sur seventaxi.fr ou par téléphone au 07 64 32 64 32.",
        "Le paiement se fait en ligne ou à bord, selon ce qui vous convient le mieux. Pour le trajet retour vers l'aéroport, la même démarche s'applique : indiquez l'heure de votre vol et votre terminal, et prévoyez une marge confortable pour l'enregistrement des bagages et les contrôles.",
      ],
      list: [
        "Choisissez la date, l'heure d'atterrissage prévue et l'adresse de destination.",
        "Indiquez votre numéro de vol et votre terminal.",
        "Précisez le nombre exact de passagers, adultes et enfants.",
        "Détaillez les bagages : valises de soute, bagages cabine, poussette, équipements encombrants.",
        "Signalez tout besoin particulier : siège enfant, fauteuil roulant, aide à la montée.",
        "Confirmez le mode de paiement : en ligne ou à bord.",
      ],
      ordered: true,
    },
    {
      title: "Les informations à nous transmettre",
      paragraphs: [
        "Plus votre réservation est précise, plus l'accueil est fluide. Ces quelques informations permettent de prévoir le bon véhicule, de suivre votre vol et de vous retrouver rapidement dans le hall des arrivées.",
      ],
      table: {
        caption: "Ce qu'il faut préciser et pourquoi",
        head: ["Information", "Pourquoi c'est utile"],
        rows: [
          ["Numéro de vol", "Suivre l'heure réelle d'atterrissage en cas d'avance ou de retard"],
          ["Terminal et hall", "Attendre au bon endroit dans un aéroport très étendu"],
          ["Nombre de passagers", "Prévoir le van adapté et calculer le supplément à partir du 5e"],
          ["Nombre et taille des bagages", "Vérifier que tout tient dans le coffre"],
          ["Âge des enfants", "Anticiper les sièges ou rehausseurs nécessaires"],
          ["Fauteuil roulant ou mobilité réduite", "Organiser un transport PMR adapté"],
          ["Numéro de téléphone joignable", "Vous contacter dès l'atterrissage"],
        ],
      },
    },
    {
      title: "Voyager avec des enfants, une poussette ou un fauteuil roulant",
      paragraphs: [
        "Les familles représentent une grande partie des voyageurs qui choisissent un taxi familial à l'aéroport. Avec de jeunes enfants, l'essentiel est d'anticiper : indiquez leur âge lors de la réservation et précisez si vous avez besoin d'un siège auto ou d'un rehausseur, afin que nous en tenions compte. Si vous voyagez avec votre propre siège, signalez-le également pour prévoir la place dans le coffre.",
        "Une poussette pliée se range dans le coffre avec les valises ; mieux vaut toutefois la mentionner, car elle occupe autant de place qu'un bagage de soute. Pour les longs vols, prévoyez aussi un sac accessible avec de l'eau, des couches ou un change, plutôt que de devoir rouvrir une valise sur le trottoir.",
        "Seven Taxi propose également un transport adapté aux personnes à mobilité réduite (PMR), y compris en fauteuil roulant. Le van, avec plancher surbaissé et rampe arrière, accueille 1 passager dans son fauteuil, manuel ou électrique, maintenu par un ancrage homologué à 4 points, et jusqu'à 5 accompagnants. Précisez dès la réservation le type de fauteuil et le nombre d'accompagnants. Les aéroports parisiens proposent par ailleurs un service d'assistance pour les passagers à mobilité réduite, à demander auprès de votre compagnie aérienne avant le vol.",
      ],
      tips: [
        "L'assistance PMR dans l'aéroport (de l'avion jusqu'au hall) se réserve auprès de la compagnie aérienne, idéalement au moins 48 heures avant le départ : renseignez-vous sur le site de Paris Aéroport.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Accueil dans le hall et suivi de vol",
      paragraphs: [
        "À l'arrivée, après la livraison des bagages, vous pouvez demander à être accueilli avec une pancarte à votre nom dans le hall des arrivées. C'est particulièrement pratique en groupe : une seule personne repère le chauffeur, le reste du groupe suit, et personne ne se disperse dans un terminal inconnu.",
        "Grâce à votre numéro de vol, l'heure de prise en charge s'adapte à l'atterrissage réel. Si votre vol a du retard, inutile de nous rappeler en urgence depuis la passerelle ; si les bagages tardent à arriver, gardez simplement votre téléphone allumé pour être joint.",
        "Dans les halls d'arrivée, il peut arriver d'être abordé par des personnes proposant un transport non officiel. Ne suivez pas ces sollicitations : utilisez la station de taxis officielle signalée dans l'aéroport ou le véhicule que vous avez réservé.",
      ],
      list: [
        "Gardez votre téléphone allumé et chargé à l'atterrissage.",
        "Désignez une personne du groupe pour repérer le chauffeur pendant que les autres récupèrent les bagages.",
        "Vérifiez que toutes les valises sont bien sur les chariots avant de quitter la zone de livraison.",
        "En cas de bagage perdu, signalez-le au comptoir de votre compagnie avant de sortir et prévenez-nous.",
      ],
    },
    {
      title: "Durée du trajet et conseils pour le retour vers Roissy",
      paragraphs: [
        "Entre Roissy-CDG et Paris, la route passe principalement par les autoroutes A1 ou A3, parmi les plus fréquentées d'Île-de-France. La durée du trajet varie donc fortement selon l'heure, le jour et les éventuels incidents. Pour un trajet vers Paris, le forfait vous protège de cette incertitude côté prix ; pour un vol retour, c'est le temps qu'il faut anticiper.",
        "Pour aller prendre l'avion, partez avec une marge large, surtout aux heures de pointe du matin et du soir, en période de vacances scolaires ou de grands départs. En groupe, l'enregistrement des bagages prend aussi plus de temps. Les compagnies aériennes et Paris Aéroport indiquent les délais recommandés avant le départ selon les destinations.",
      ],
      tips: [
        "Pour un vol tôt le matin, réservez votre taxi van dès la veille : à cette heure-là, les transports en commun ne fonctionnent pas toujours.",
        "Les vacances scolaires et les week-ends prolongés sont les périodes où réserver tôt est le plus utile.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Taxi ou transports en commun : comment choisir ?",
      paragraphs: [
        "Il n'y a pas de réponse unique. Si vous voyagez à deux, léger, et que votre hôtel est près d'une station du RER B, le train reste une option logique et économique.",
        "Dès que le groupe dépasse quatre personnes, que les bagages s'accumulent, que des enfants ou une personne âgée font partie du voyage, ou que la destination est mal desservie, le taxi van au forfait devient souvent la solution la plus simple. Faites le calcul en multipliant le prix des titres de transport par le nombre de voyageurs, et ajoutez-y la fatigue des correspondances : la différence est parfois moins grande qu'on ne l'imagine.",
        "Pour préparer la suite de votre séjour — visites, musées, événements —, les sites de l'Office de Tourisme de Paris et de Visit Paris Region sont de bonnes sources officielles.",
      ],
      links: [OT_PARIS, VISIT_REGION],
    },
  ],
  faq: [
    ["Combien coûte un taxi de Roissy-CDG à Paris ?", "Le forfait est de {{cdgRiveDroite}} pour Paris rive droite et {{cdgRiveGauche}} pour Paris rive gauche, bagages compris. Chez Seven Taxi, un supplément de {{extraPassenger}} s'applique par passager à partir du 5e."],
    ["Le prix du taxi Roissy-Paris change-t-il s'il y a des bouchons ?", "Non. Entre l'aéroport et Paris intra-muros, le forfait est le même quel que soit le trafic et l'heure. C'est l'un des grands avantages du taxi pour un trajet vers Paris."],
    ["Existe-t-il un taxi 7 places à l'aéroport Charles de Gaulle ?", "Oui, Seven Taxi utilise un van 7 places avec grand coffre, adapté aux groupes et aux familles. Il est préférable de le réserver à l'avance, car ce type de véhicule n'est pas toujours disponible à la station de taxis."],
    ["Faut-il prendre deux taxis quand on est 6 à Roissy ?", "Pas forcément. Un taxi van 7 places transporte tout le groupe dans un seul véhicule, avec un forfait et un supplément par passager à partir du 5e, au lieu de deux forfaits pour deux voitures."],
    ["RER B ou taxi pour aller de Roissy à Paris en famille ?", "Le RER B est économique pour qui voyage léger, mais il impose un titre par personne, des escaliers et souvent une correspondance. Avec enfants, poussette et valises, un taxi familial au forfait est généralement plus simple."],
    ["Que se passe-t-il si mon vol a du retard ?", "Nous suivons votre vol grâce à son numéro : l'heure de prise en charge s'adapte à l'atterrissage réel. Gardez votre téléphone allumé pour être joint à l'arrivée."],
    ["Où retrouver le chauffeur à l'aéroport Roissy-CDG ?", "Dans le hall des arrivées de votre terminal, après la livraison des bagages. Vous pouvez demander un accueil avec pancarte à votre nom ; indiquez bien votre terminal et votre hall à la réservation."],
    ["Combien de valises tiennent dans un taxi van 7 places ?", "Le van dispose d'un grand coffre, mais sa capacité dépend du nombre de passagers et de la taille des bagages. Indiquez précisément vos valises de soute, bagages cabine et poussette lors de la réservation pour que nous vérifiions que tout tient."],
    ["Peut-on aller directement de Roissy-CDG à Disneyland ou en banlieue ?", "Oui. Hors Paris intra-muros, la course n'est pas au forfait : demandez-nous une estimation lors de la réservation. Cela vaut aussi pour La Défense, Versailles ou le Val-d'Oise."],
    ["Combien coûte un taxi de Roissy à La Défense ou à Bezons ?", "Ces destinations ne relèvent pas du forfait Paris. Le prix vous est communiqué sous forme d'estimation au moment de la réservation, en fonction du trajet."],
    ["Peut-on réserver un taxi avec siège enfant à Roissy ?", "Indiquez l'âge des enfants et le besoin de siège auto ou de rehausseur au moment de la réservation, afin que nous en tenions compte. Si vous avez votre propre siège, signalez-le pour prévoir la place."],
    ["Un taxi pour fauteuil roulant est-il possible depuis l'aéroport CDG ?", "Oui, Seven Taxi propose un transport adapté aux personnes à mobilité réduite. Le passager voyage dans son fauteuil, manuel ou électrique, avec jusqu'à 5 accompagnants : précisez le type de fauteuil à la réservation ; l'assistance dans l'aéroport se réserve, elle, auprès de la compagnie aérienne."],
    ["Comment payer un taxi van réservé pour Roissy ?", "Le paiement est possible en ligne lors de la réservation ou à bord du véhicule. Choisissez la formule qui vous convient au moment de réserver."],
    ["Combien de temps avant mon vol réserver un taxi pour Roissy ?", "Le plus tôt possible pour un groupe, surtout en période de vacances ou pour un vol très matinal. Pour l'heure de départ, prévoyez une marge large : la circulation sur l'A1 et l'A3 est souvent chargée."],
  ],
  sources: [PARIS_AEROPORT, PREFECTURE, RATP, IDFM, SNCF, OT_PARIS, VISIT_REGION],
};
