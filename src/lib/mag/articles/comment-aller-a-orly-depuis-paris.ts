import type { MagArticle } from "../types";
import { PARIS_AEROPORT, IDFM, RATP, PREFECTURE } from "../links";

export const article: MagArticle = {
  slug: "comment-aller-a-orly-depuis-paris",
  category: "Aéroports",
  title: "Comment aller à Orly depuis Paris (et retour) : métro 14, Orlyval, tram T7, bus, Noctilien, taxi — prix, temps et comparatif",
  description:
    "Paris ↔ Orly en 2026 : métro 14, Orlyval + RER B, tram T7, bus 183, Noctilien, taxi au forfait. Prix des billets, durées, horaires et comparatif complet.",
  intro:
    "Paris-Orly est l'aéroport le plus proche de la capitale : une quinzaine de kilomètres seulement le séparent de la porte d'Italie. Depuis l'arrivée de la ligne 14 du métro en juin 2024 et la suppression de l'Orlybus en mars 2025, la façon de s'y rendre a profondément changé, et beaucoup de guides en ligne sont désormais périmés. Ce guide fait le point, pour 2026, sur toutes les solutions qui existent réellement entre Paris et Orly, dans les deux sens : métro 14, Orlyval avec le RER B, tramway T7, bus 183, bus de nuit Noctilien et taxi au forfait. Pour chacune, vous trouverez le billet à acheter et son prix, la durée approximative, les horaires de début et de fin de service, ainsi que les points forts et les limites selon votre situation : voyageur seul et léger, famille avec poussette, groupe avec valises, personne en fauteuil roulant ou arrivée tardive. Les tarifs et horaires cités sont ceux publiés par les opérateurs pour 2026 ; ils peuvent évoluer, et des travaux peuvent interrompre une ligne ponctuellement : un dernier coup d'œil à l'info trafic avant de partir reste indispensable.",
  image: "/images/mag/guide-orly-metro14.jpg",
  imageAlt: "Station de métro automatique moderne avec portes palières vitrées",
  readingMinutes: 28,
  publishedAt: "2026-12-09",
  keywords: [
    "comment aller à Orly depuis Paris",
    "Paris Orly métro 14",
    "ligne 14 Orly prix billet",
    "ticket Paris Région Aéroports Orly",
    "prix métro Orly 2026",
    "Orlyval prix 2026",
    "Orlyval RER B Antony",
    "tram T7 Orly Villejuif",
    "bus 183 Orly",
    "Orlybus supprimé",
    "Noctilien Orly nuit",
    "dernier métro Orly",
    "Châtelet Orly temps de trajet",
    "taxi Orly Paris forfait 2026",
    "taxi Orly rive gauche rive droite",
    "station de taxi Orly",
    "Orly 1 2 3 Orly 4 terminal",
    "Orly Paris avec bagages",
    "Orly accessible fauteuil roulant",
  ],
  essentials: [
    "Le métro 14 est désormais la solution de référence : station Aéroport d'Orly, sans changement jusqu'à Châtelet en 25 minutes environ, avec le ticket Paris Région <> Aéroports à 14 € (7 € en tarif réduit) en 2026.",
    "Le même ticket à 14 € est valable sur l'Orlyval, puis le RER B depuis Antony, en correspondance pendant 2 heures. Les forfaits Navigo (mensuel, annuel, semaine) couvrent ces trajets.",
    "Le tram T7 (Orly ↔ Villejuif–Louis Aragon, puis métro 7) et le bus 183 s'utilisent avec un simple ticket Bus-Tram à 2,05 €, mais le trajet est plus long et demande un second ticket pour le métro ou le RER.",
    "L'Orlybus vers Denfert-Rochereau ne circule plus depuis le 3 mars 2025 ; la navette Go C Paris vers le RER C a, elle, été remplacée par le bus 183 dès 2021.",
    "La nuit, le métro 14 s'arrête vers 1 h 15 (2 h 15 environ le vendredi, le samedi et les veilles de fêtes) ; plusieurs lignes Noctilien prennent le relais jusqu'à la reprise du métro vers 5 h 30.",
    "En taxi, le trajet Orly ↔ Paris intra-muros est au forfait réglementé : {{orlyRiveGauche}} pour la rive gauche et {{orlyRiveDroite}} pour la rive droite, quel que soit le trafic. Ne prenez un taxi qu'à la station officielle.",
  ],
  sections: [
    {
      title: "Orly en bref : Orly 1-2-3, Orly 4 et où se trouvent les transports",
      paragraphs: [
        "L'aéroport de Paris-Orly est situé à cheval sur le Val-de-Marne et l'Essonne, au sud de Paris. Ses anciens terminaux « Ouest » et « Sud » ont été renommés il y a quelques années : on parle désormais d'Orly 1, Orly 2, Orly 3 et Orly 4. Orly 1, 2 et 3 forment un même ensemble continu, construit autour de l'ancien terminal Ouest et du bâtiment de jonction ; Orly 4 correspond à l'ancien terminal Sud. Votre carte d'embarquement indique le terminal, mais il peut changer : vérifiez-le sur le site Paris Aéroport ou dans l'application de votre compagnie la veille du départ.",
        "Cette distinction compte pour les transports, car tous ne s'arrêtent pas au même endroit. La station du métro 14 « Aéroport d'Orly » est accessible à pied depuis les deux ensembles de terminaux, en suivant la signalétique. L'Orlyval possède ses propres stations, l'une pour Orly 1-2-3 et l'autre pour Orly 4. Le terminus du tram T7, les arrêts de bus et les stations de taxis sont, eux aussi, répartis entre les deux zones.",
        "Orly est enfin soumis à un couvre-feu nocturne : aucun vol commercial n'est normalement programmé au décollage ou à l'atterrissage entre 23 h 30 et 6 h. Concrètement, les derniers passagers arrivent en fin de soirée et les premiers départs ont lieu tôt le matin, ce qui détermine les horaires auxquels vous aurez besoin d'un transport.",
      ],
      list: [
        "Orly 1-2-3 : ancien terminal Ouest et bâtiment de jonction, un seul ensemble relié à pied.",
        "Orly 4 : ancien terminal Sud.",
        "Métro 14 : station Aéroport d'Orly, accessible à pied depuis Orly 1-2-3 et Orly 4.",
        "Orlyval : une station à Orly 1-2-3, une station à Orly 4, puis la gare d'Antony (RER B).",
        "Tram T7, bus 183 et Noctilien : arrêts devant les terminaux ; vérifiez le terminal desservi par chaque ligne.",
        "Taxis : stations officielles au niveau des arrivées, devant Orly 1-2-3 et devant Orly 4.",
      ],
      tips: [
        "Si vous ne connaissez pas encore votre terminal, retenez simplement que le métro 14 dessert l'ensemble de l'aéroport : vous pouvez rejoindre n'importe quel terminal à pied depuis sa station.",
        "Les cheminements entre la station de métro et les terminaux sont signalés, mais comptez quelques minutes de marche avec vos bagages, davantage si vous êtes nombreux ou chargés.",
      ],
      links: [PARIS_AEROPORT],
    },
    {
      title: "Le comparatif en un coup d'œil",
      paragraphs: [
        "Avant d'entrer dans le détail, voici les solutions qui existent réellement fin 2026 entre le centre de Paris et Orly. Les durées sont des ordres de grandeur, hors temps de marche dans l'aérogare et hors attente ; elles varient selon votre point de départ dans Paris, l'heure et l'état du trafic. Les prix sont ceux d'un adulte plein tarif en 2026, publiés par Île-de-France Mobilités.",
      ],
      table: {
        caption: "Paris ↔ Orly : solutions, prix et durées indicatives en 2026",
        head: ["Solution", "Billet (adulte)", "Durée indicative depuis le centre", "Changements", "Idéal pour"],
        rows: [
          ["Métro 14", "Ticket Paris Région <> Aéroports : 14 €", "Environ 25 min depuis Châtelet", "Aucun depuis les stations de la ligne 14", "Presque tout le monde, de jour comme en soirée"],
          ["Orlyval + RER B", "Ticket Paris Région <> Aéroports : 14 € (Orlyval + RER en correspondance)", "Environ 35 à 45 min depuis Châtelet", "1 à Antony", "Quartiers desservis par le RER B, en cas de perturbation sur la 14"],
          ["Tram T7 + métro 7", "Ticket Bus-Tram 2,05 € + ticket Métro-Train-RER 2,55 €", "Environ 1 h depuis le centre", "1 à Villejuif–Louis Aragon", "Budget serré, sud de Paris et Val-de-Marne"],
          ["Bus 183 (+ RER C)", "Ticket Bus-Tram 2,05 € (+ ticket RER)", "Variable, souvent plus d'1 h", "1 ou plus", "Trajets locaux (Choisy-le-Roi, Rungis, Thiais)"],
          ["Noctilien", "Ticket Bus-Tram 2,05 €", "Environ 30 min à 1 h selon la ligne", "Souvent aucun", "La nuit, quand le métro ne circule plus"],
          ["Taxi", "Forfait {{orlyRiveGauche}} (rive gauche) ou {{orlyRiveDroite}} (rive droite)", "Environ 25 à 50 min selon le trafic", "Aucun, porte à porte", "Bagages, groupes, enfants, mobilité réduite, horaires extrêmes"],
        ],
      },
      tips: [
        "Le ticket Métro-Train-RER classique à 2,55 € ne permet pas de sortir à la station Aéroport d'Orly ni de prendre l'Orlyval : il vous faut le ticket Paris Région <> Aéroports ou un forfait Navigo.",
        "Tous ces prix sont ceux de 2026. Île-de-France Mobilités révise généralement ses tarifs au 1er janvier : vérifiez le barème en vigueur si vous voyagez en 2027.",
      ],
    },
    {
      title: "Métro ligne 14 : la solution la plus simple depuis 2024",
      paragraphs: [
        "Le prolongement de la ligne 14 jusqu'à l'aéroport a été mis en service en juin 2024, juste avant les Jeux olympiques et paralympiques de Paris. La ligne est entièrement automatique, sans conducteur, et ses quais sont équipés de portes palières vitrées. Depuis la station Aéroport d'Orly, elle remonte vers le nord en desservant notamment Villejuif–Gustave Roussy, Maison Blanche, Olympiades, Bibliothèque François-Mitterrand, Gare de Lyon, Châtelet, Pyramides, Madeleine et Saint-Lazare, puis continue jusqu'à Saint-Denis–Pleyel.",
        "Île-de-France Mobilités annonce environ 25 minutes entre Châtelet et Orly. C'est un temps remarquablement stable, car le métro n'est pas exposé aux embouteillages du périphérique et de l'A6. Aux heures de pointe, les rames se succèdent toutes les deux minutes environ, voire moins ; en soirée et tôt le matin, l'attente est un peu plus longue, mais reste courte.",
        "La ligne 14 est aussi très pratique pour rejoindre les grandes gares : Gare de Lyon et Saint-Lazare sont directement desservies, et Châtelet permet de rejoindre de nombreuses autres lignes de métro et de RER. Pour la gare Montparnasse, la gare du Nord ou la gare de l'Est, une correspondance sera nécessaire.",
      ],
      list: [
        "Billet : ticket Paris Région <> Aéroports à 14 € (7 € en tarif réduit), ou forfait Navigo mensuel, annuel ou semaine, ou paiement par carte bancaire sans contact à la sortie de la station Aéroport d'Orly (14 € par validation).",
        "Durée : environ 25 minutes depuis Châtelet, un peu moins depuis Gare de Lyon ou Bibliothèque François-Mitterrand.",
        "Fréquence : très élevée en journée ; consultez les prochains passages en temps réel sur le site ou l'application RATP.",
        "Horaires : premier départ vers 5 h 30, dernier métro arrivant au terminus vers 1 h 15 du dimanche au jeudi, et au plus tard vers 2 h 15 le vendredi, le samedi et les veilles de fêtes.",
        "Accessibilité : la ligne 14 est la seule ligne de métro parisienne entièrement accessible aux personnes en fauteuil roulant (ascenseurs dans toutes les stations, accès de plain-pied aux rames).",
      ],
      tips: [
        "Les rames de la ligne 14 sont longues et fréquentes, mais elles peuvent être très chargées aux heures de pointe entre Gare de Lyon et Saint-Lazare. Avec de grosses valises, évitez si possible les créneaux 8 h – 9 h 30 et 17 h 30 – 19 h.",
        "Des fermetures pour travaux ont lieu ponctuellement, en particulier certains soirs et week-ends. Elles sont annoncées à l'avance sur le site de la RATP : vérifiez avant de partir, surtout pour un vol tôt le matin.",
        "Gardez votre ticket jusqu'à la sortie : à la station Aéroport d'Orly, il est contrôlé aux portiques de sortie. Un ticket inadapté vous bloque au portique, avec le risque de devoir en racheter un.",
      ],
      links: [
        RATP,
        { label: "Île-de-France Mobilités — la ligne 14 remplace l'Orlybus", href: "https://www.iledefrance-mobilites.fr/actualites/fermeture-orlybus", note: "annonce officielle et alternatives" },
      ],
    },
    {
      title: "Quel billet acheter pour Orly en 2026 ?",
      paragraphs: [
        "C'est la question qui piège le plus de voyageurs. Depuis la réforme de la billettique, entrée en vigueur le 1er janvier 2025, la gamme des tickets à l'unité en Île-de-France a été simplifiée : un ticket Métro-Train-RER pour le métro, le RER et les trains, un ticket Bus-Tram pour les bus et les tramways, et un ticket Paris Région <> Aéroports pour les dessertes ferrées des aéroports. Ce dernier a remplacé les anciens billets Paris-Orly et Paris-CDG, et il est vendu au même prix pour Orly et pour Roissy.",
        "Le principe est simple : pour un trajet en métro 14 ou en Orlyval (avec le RER B), il faut le ticket aéroports à 14 €. Pour le tram T7, le bus 183 ou un Noctilien, un ticket Bus-Tram suffit. Les titulaires d'un forfait Navigo (semaine, mois ou année) peuvent utiliser toutes ces lignes sans supplément, puisque leur forfait couvre l'ensemble de la région.",
      ],
      table: {
        caption: "Les titres de transport utiles pour Orly (tarifs Île-de-France Mobilités au 1er janvier 2026)",
        head: ["Titre", "Prix plein tarif", "Tarif réduit", "Valable sur", "À savoir"],
        rows: [
          ["Ticket Paris Région <> Aéroports", "14 €", "7 €", "Métro 14 jusqu'à l'aéroport, Orlyval, métro et RER en correspondance", "Valable 2 h, sans sortie ; chargeable sur Navigo Easy ou téléphone"],
          ["Paiement par carte bancaire sans contact", "14 € par validation vers l'aéroport", "—", "Sortie à la station Aéroport d'Orly", "Une carte par voyageur ; pratique mais pas moins cher"],
          ["Ticket Métro-Train-RER", "2,55 €", "1,30 €", "Métro, RER, trains en Île-de-France, hors dessertes aéroport", "Ne permet pas de sortir à Aéroport d'Orly ni de prendre l'Orlyval"],
          ["Ticket Bus-Tram", "2,05 €", "1,05 €", "Bus, tramways (dont T7 et bus 183), Noctilien", "Un ticket par trajet en bus ou tram"],
          ["Forfait Navigo mois ou semaine", "Selon le forfait", "—", "Toutes les lignes ci-dessus, aéroports compris", "Le plus intéressant si vous restez plusieurs jours"],
        ],
      },
      tips: [
        "Le tarif réduit à 7 € s'applique notamment aux enfants de 4 à moins de 10 ans. Les enfants de moins de 4 ans voyagent gratuitement.",
        "Les tickets se chargent sur un passe Navigo Easy (vendu en station) ou directement sur un smartphone compatible via l'application Île-de-France Mobilités ; les tickets papier ont progressivement disparu.",
        "Pour un groupe, comptez bien un titre par personne : quatre adultes et trois enfants de 6 ans, cela représente 4 × 14 € + 3 × 7 € = 77 € pour un aller simple en métro 14.",
      ],
      links: [
        { label: "Île-de-France Mobilités — ticket Paris Région <> Aéroports", href: "https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/ticket-paris-region-aeroports", note: "prix, validité, supports" },
        { label: "Île-de-France Mobilités — tarifs 2026", href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026", note: "barème complet des titres" },
      ],
    },
    {
      title: "Orlyval + RER B : l'alternative par Antony",
      paragraphs: [
        "L'Orlyval est un petit métro automatique sur viaduc, en service depuis 1991, qui relie les terminaux d'Orly à la gare d'Antony, sur la ligne B du RER. Le trajet sur l'Orlyval lui-même ne dure que quelques minutes (environ 6 à 8 minutes selon le terminal). À Antony, on change pour le RER B en direction de Paris, qui dessert notamment Denfert-Rochereau, Port-Royal, Luxembourg, Saint-Michel–Notre-Dame, Châtelet–Les Halles et Gare du Nord.",
        "Depuis l'ouverture de la ligne 14, l'Orlyval a perdu une grande partie de sa clientèle, mais il reste utile dans plusieurs cas : si vous logez près d'une station du RER B (Quartier latin, Denfert, Gare du Nord), si vous venez de la vallée de Chevreuse ou de la banlieue sud desservie par le RER B, ou si la ligne 14 est perturbée. Comptez au total environ 35 à 45 minutes entre Châtelet et Orly, correspondance comprise.",
        "Depuis le 1er janvier 2025, l'Orlyval s'emprunte avec le ticket Paris Région <> Aéroports à 14 €, qui couvre aussi le RER B en correspondance pendant 2 heures. Les abonnés Navigo y ont accès avec leur forfait. Le service fonctionne en principe tous les jours d'environ 6 h à 23 h 35, avec un passage toutes les 4 à 8 minutes selon l'heure.",
        "Son avenir à long terme fait l'objet de discussions, notamment avec l'arrivée prévue de la ligne 18 du Grand Paris Express. À ce jour, aucune date de fermeture n'a été officiellement annoncée par Île-de-France Mobilités : vérifiez simplement l'info trafic avant de partir.",
      ],
      image: { src: "/images/mag/guide-orly-orlyval.jpg", alt: "Navette automatique surélevée circulant sur viaduc près d'un aéroport au coucher du soleil", caption: "L'Orlyval relie les terminaux d'Orly à la gare RER d'Antony (image d'illustration)." },
      list: [
        "Billet : ticket Paris Région <> Aéroports à 14 €, valable sur l'Orlyval puis le RER B (et le métro) en correspondance.",
        "Correspondance : à Antony, quai à quai ou presque ; suivez la signalétique RER B direction Paris.",
        "Durée totale : environ 35 à 45 minutes depuis Châtelet, selon l'attente du RER B.",
        "Horaires : environ 6 h à 23 h 35, tous les jours ; vérifiez les horaires du dernier RER B en soirée.",
      ],
      tips: [
        "Le RER B connaît régulièrement des travaux, notamment l'été et certains week-ends, avec des interruptions entre Paris et le sud de la ligne. Pendant ces périodes, l'Orlyval perd son intérêt : la ligne 14 devient alors le meilleur choix.",
        "Avec des valises, l'Orlyval reste confortable, mais la correspondance à Antony et la foule du RER B aux heures de pointe peuvent compliquer le trajet d'une famille.",
      ],
      links: [
        { label: "RATP — info trafic Orlyval", href: "https://www.ratp.fr/infos-trafic/metro/orlyval", note: "travaux et perturbations" },
      ],
    },
    {
      title: "Tram T7 + métro 7 : l'option économique mais lente",
      paragraphs: [
        "Le tramway T7 relie Villejuif–Louis Aragon, terminus sud de la ligne 7 du métro, à l'aéroport d'Orly, puis continue au sud vers Athis-Mons et Juvisy. Il traverse Villejuif, Chevilly-Larue, Thiais, Rungis et les zones d'activités autour de l'aéroport. Le trajet entre Villejuif–Louis Aragon et l'aéroport dure environ 35 à 40 minutes ; il faut ensuite compter une vingtaine de minutes de métro 7 pour rejoindre le centre de Paris (Place d'Italie, Jussieu, Châtelet, Opéra).",
        "Son principal atout est le prix : le T7 s'emprunte avec un ticket Bus-Tram à 2,05 €. Mais attention, depuis la réforme de 2025, ce ticket ne permet pas la correspondance avec le métro : il faudra valider un ticket Métro-Train-RER à 2,55 € pour la ligne 7. Le total reste nettement inférieur au billet aéroport, mais le trajet est environ deux fois plus long qu'en métro 14.",
      ],
      list: [
        "Billets : ticket Bus-Tram 2,05 € pour le T7, puis ticket Métro-Train-RER 2,55 € pour le métro 7 (soit 4,60 € au total en plein tarif).",
        "Durée : environ 1 heure entre le centre de Paris et Orly, correspondance comprise.",
        "Fréquence : un tram toutes les 6 à 10 minutes environ en journée, moins en soirée.",
        "Horaires : en général de 5 h 30 environ à 0 h 30 environ ; vérifiez les horaires précis sur le site de la RATP.",
        "Intérêt : idéal si vous logez près de la ligne 7 au sud de Paris ou dans les communes traversées par le tram.",
      ],
      tips: [
        "Avec des bagages volumineux, le tram aux heures de pointe peut être inconfortable : il dessert aussi des zones d'emploi importantes (Rungis, Orly) et transporte de nombreux salariés.",
        "Les ascenseurs de certaines stations peuvent être en travaux : si vous voyagez en fauteuil roulant ou avec une poussette lourde, consultez l'état des équipements sur le site de la RATP.",
      ],
      links: [
        { label: "RATP — info trafic tramway T7", href: "https://www.ratp.fr/infos-trafic/tram/t7", note: "perturbations et travaux" },
      ],
    },
    {
      title: "Bus 183 et RER C : pour les trajets locaux",
      paragraphs: [
        "Le bus 183 n'est plus la longue ligne Porte de Choisy – Orly que certains connaissent : depuis la mise en service du tramway T9 en avril 2021, il relie l'aéroport d'Orly (Orly 1-2-3) à la gare de Choisy-le-Roi et au Marché international de Rungis, en passant notamment par la gare RER C Pont de Rungis–Aéroport d'Orly. Le T9, lui, relie la Porte de Choisy à Orly-Ville, mais ne dessert pas l'aéroport.",
        "C'est d'ailleurs le bus 183 qui a remplacé l'ancienne navette Go C Paris entre l'aéroport et la gare du RER C de Pont de Rungis. Il est donc possible de combiner RER C et bus 183 pour rejoindre Orly depuis la rive gauche (Austerlitz, Bibliothèque François-Mitterrand, musée d'Orsay, Invalides…), mais ce trajet, avec correspondance et un bus soumis à la circulation, est rarement plus rapide que la ligne 14. Il reste utile pour les habitants du Val-de-Marne ou de l'Essonne desservis par le RER C.",
      ],
      list: [
        "Billet du bus 183 : ticket Bus-Tram à 2,05 € ; le RER C demande un ticket Métro-Train-RER séparé.",
        "Itinéraire : Aéroport d'Orly – Pont de Rungis (RER C) – Thiais – Choisy-le-Roi (RER C) – Marché international de Rungis.",
        "Pour qui : trajets locaux, salariés de la plateforme, habitants de la vallée de la Seine au sud de Paris.",
      ],
      tips: [
        "Le RER C fait l'objet de nombreuses fermetures pour travaux, en particulier l'été et certains week-ends entre Paris et Choisy-le-Roi : vérifiez systématiquement l'info trafic avant d'opter pour cette combinaison.",
      ],
      links: [
        { label: "RATP — info trafic bus 183", href: "https://www.ratp.fr/infos-trafic/busratp/183", note: "itinéraire, déviations" },
      ],
    },
    {
      title: "Orlybus : supprimé depuis le 3 mars 2025",
      paragraphs: [
        "Pendant plus de soixante ans, l'Orlybus a relié la place Denfert-Rochereau à l'aéroport d'Orly. La ligne a cessé de circuler le 3 mars 2025. Île-de-France Mobilités a justifié cette décision par la forte baisse de fréquentation constatée après l'ouverture du métro 14 jusqu'à l'aéroport, de l'ordre de 80 % selon l'autorité organisatrice.",
        "De nombreux sites, blogs et applications citent encore l'Orlybus, avec un prix et une fréquence. Ces informations sont obsolètes : il n'existe plus de navette directe entre Denfert-Rochereau et Orly. Si vous logez près de Denfert-Rochereau, deux solutions la remplacent : le RER B jusqu'à Antony puis l'Orlyval, avec un seul ticket à 14 €, ou le métro 4 ou 6 jusqu'à une station de la ligne 14, puis la ligne 14.",
      ],
      tips: [
        "Méfiez-vous aussi des anciens noms de terminaux (Orly Ouest, Orly Sud) dans les guides anciens : ils correspondent aujourd'hui à Orly 1-2-3 et Orly 4.",
        "De la même façon, l'ancien « Orlyval + RER » à prix spécifique et les tickets « Paris-Orly » n'existent plus : tout passe par le ticket Paris Région <> Aéroports.",
      ],
      links: [
        { label: "Île-de-France Mobilités — fin de l'Orlybus", href: "https://www.iledefrance-mobilites.fr/actualites/fermeture-orlybus", note: "date et solutions de remplacement" },
      ],
    },
    {
      title: "La nuit : Noctilien, dernier métro et couvre-feu",
      paragraphs: [
        "Grâce au couvre-feu, aucune arrivée commerciale n'est normalement programmée à Orly entre 23 h 30 et 6 h. Un arrêté de juillet 2025 a d'ailleurs renforcé cette règle, en encadrant plus strictement les dérogations. En pratique, la plupart des voyageurs arrivés en fin de soirée peuvent encore prendre le métro 14, qui circule jusqu'à environ 1 h 15 en semaine. En revanche, un vol très retardé, une longue attente des bagages ou un dernier contrôle peuvent vous faire manquer le dernier métro.",
        "Dans ce cas, les bus de nuit Noctilien prennent le relais entre minuit et 5 h 30 environ. Plusieurs lignes desservent l'aéroport et relient Paris (notamment Châtelet ou Gare de Lyon) avec une fréquence qui varie de toutes les 20 minutes à une fois par heure selon la ligne et l'heure. Les terminaux desservis et les itinéraires précis évoluent : consultez le plan Noctilien ou le calculateur d'itinéraire d'Île-de-France Mobilités avant de partir.",
        "Pour un départ très matinal, le problème est inverse : le premier métro 14 quitte son terminus vers 5 h 30, ce qui suffit pour un vol en milieu de matinée, mais peut être trop juste pour un vol à 6 h 30 ou 7 h, qui demande d'être à l'aéroport bien plus tôt. Les Noctilien ou le taxi sont alors les seules options.",
      ],
      table: {
        caption: "Lignes Noctilien citées pour la desserte d'Orly (à vérifier avant chaque trajet)",
        head: ["Ligne", "Liaison indicative", "Fréquence indicative", "Billet"],
        rows: [
          ["N22", "Châtelet ↔ Orly ↔ Juvisy-sur-Orge", "Environ toutes les 20 à 30 min", "Ticket Bus-Tram 2,05 € ou Navigo"],
          ["N31", "Gare de Lyon ↔ Orly 4", "Environ toutes les 20 à 30 min", "Ticket Bus-Tram 2,05 € ou Navigo"],
          ["N131", "Gare de Lyon ↔ Orly ↔ Brétigny-sur-Orge", "Environ une fois par heure", "Ticket Bus-Tram 2,05 € ou Navigo"],
          ["N144", "Gare de Lyon ↔ Corbeil-Essonnes, avec arrêt à Orly 4 selon les sources", "Environ une fois par heure", "Ticket Bus-Tram 2,05 € ou Navigo"],
        ],
      },
      tips: [
        "Les itinéraires et fréquences Noctilien ci-dessus sont des indications : ils changent au gré des restructurations du réseau. Vérifiez la ligne, le terminal et l'heure de passage sur le site d'Île-de-France Mobilités ou de Transilien le jour même.",
        "La nuit, avec des enfants ou beaucoup de bagages, un taxi au forfait est souvent plus raisonnable qu'une heure de bus de nuit suivie d'une marche jusqu'à l'hébergement.",
      ],
      links: [
        { label: "Transilien — ligne Noctilien N22", href: "https://www.transilien.com/fr/page-lignes/noctilien/n22", note: "plan, horaires, info trafic" },
        IDFM,
      ],
    },
    {
      title: "Premiers et derniers départs : le tableau à garder",
      paragraphs: [
        "Les horaires de début et de fin de service sont les informations les plus utiles pour un vol très tôt ou très tard. Ceux-ci sont des repères publiés par les opérateurs ; ils peuvent être modifiés lors de travaux, de jours fériés ou d'événements exceptionnels. Pour un vol avant 8 h ou une arrivée après 23 h, vérifiez-les impérativement la veille.",
      ],
      table: {
        caption: "Horaires indicatifs de service des transports vers et depuis Orly",
        head: ["Ligne", "Premier départ (environ)", "Dernier service (environ)", "Remarque"],
        rows: [
          ["Métro 14", "5 h 30", "Arrivée au terminus vers 1 h 15 (dim. – jeu.), au plus tard 2 h 15 (ven., sam., veilles de fêtes)", "La plus large amplitude horaire"],
          ["Orlyval", "6 h", "23 h 35", "Vérifier aussi le dernier RER B à Antony"],
          ["Tram T7", "5 h 30", "0 h 30", "Puis métro 7 jusqu'à environ 1 h 15"],
          ["Noctilien", "Minuit environ", "5 h 30 environ", "Prend le relais du métro"],
          ["Taxi", "À toute heure", "À toute heure", "Station de taxis devant les terminaux ; réservation possible"],
        ],
      },
      tips: [
        "L'heure du dernier métro est donnée à l'arrivée au terminus : le dernier départ depuis l'aéroport vers Paris intervient donc plus tôt. Pour une arrivée après 23 h, ne tardez pas au retrait des bagages.",
      ],
    },
    {
      title: "Le taxi entre Orly et Paris : forfaits et compteur",
      paragraphs: [
        "Entre l'aéroport d'Orly et Paris intra-muros, les taxis appliquent un forfait réglementé, fixé chaque année par l'État et la Préfecture de police. Il ne dépend que de la rive de Paris où vous allez (ou d'où vous partez) : rive gauche ou rive droite de la Seine. Le prix ne varie ni avec les embouteillages ni avec l'itinéraire choisi, et il s'applique dans les deux sens. Les bagages sont compris.",
        "Pour toutes les autres destinations (communes de banlieue, La Défense, autre aéroport, gares hors Paris…), la course est facturée au compteur selon le tarif réglementé de l'année. En 2026, à Paris, la prise en charge est de 3 € et le prix au kilomètre de 1,30 € (tarif A), 1,66 € (tarif B) ou 1,76 € (tarif C) selon le jour, l'heure et la zone, avec une course minimum de 8 € (arrêté 2026). Pour estimer une course hors forfait, utilisez notre simulateur de prix.",
        "La durée du trajet en taxi dépend fortement de l'heure : une trentaine de minutes la nuit ou le week-end matin, mais nettement plus aux heures de pointe, quand l'A6, l'A106 et le boulevard périphérique sont saturés. Dans ces créneaux, le métro 14 est souvent plus rapide ; le taxi garde l'avantage du porte à porte et du prix fixe.",
      ],
      table: {
        caption: "Taxi Orly ↔ Paris : ce que vous paierez",
        head: ["Trajet", "Mode de tarification", "Prix"],
        rows: [
          ["Orly ↔ Paris rive gauche (5e, 6e, 7e, 13e, 14e, 15e…)", "Forfait réglementé", "{{orlyRiveGauche}}"],
          ["Orly ↔ Paris rive droite (1er au 4e, 8e au 12e, 16e au 20e)", "Forfait réglementé", "{{orlyRiveDroite}}"],
          ["Passager supplémentaire à partir du 5e (véhicule adapté)", "Supplément", "{{extraPassenger}} par passager"],
          ["Orly ↔ destination hors Paris", "Compteur (prise en charge 3 € + prix au km)", "Voir le simulateur ; course minimum {{minimumFare}}"],
          ["Réservation à l'avance", "Majoration éventuelle", "{{bookingFee}}"],
        ],
      },
      tips: [
        "Le forfait s'applique à la course, pas par personne : à quatre, le taxi revient souvent moins cher que quatre tickets aéroport cumulés à 14 €, surtout vers la rive gauche.",
        "Une berline taxi classique accepte en principe quatre passagers et un volume de bagages limité. Au-delà, il faut un véhicule plus grand ou deux taxis.",
        "Les tarifs taxi sont révisés chaque année par arrêté : les montants affichés sur cette page sont mis à jour en conséquence.",
      ],
      links: [
        { label: "Simulateur de prix taxi", href: "/simulateur-prix-taxi", note: "estimer une course au compteur" },
        { label: "Nos tarifs", href: "/tarifs", note: "forfaits aéroports et suppléments" },
        { label: "Service-public.fr — tarifs des taxis", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349", note: "forfaits aéroports et règles d'affichage" },
        PREFECTURE,
      ],
    },
    {
      title: "Stations de taxis officielles et faux taxis : comment ne pas se faire piéger",
      paragraphs: [
        "À l'arrivée, les taxis officiels attendent aux stations signalées, au niveau 0 (arrivées), devant Orly 1-2-3 et devant Orly 4. Suivez les panneaux « Taxis » : une file d'attente encadrée vous oriente vers le prochain véhicule disponible, avec parfois des files distinctes pour les taxis parisiens et les taxis de banlieue. Les numéros de portes peuvent évoluer avec les travaux : fiez-vous à la signalétique sur place.",
        "Le principal piège à Orly, comme à Roissy, reste le racolage dans le hall des arrivées. Des personnes vous abordent en proposant « un taxi » ou « une navette » à un prix qui paraît raisonnable, puis réclament bien davantage à l'arrivée. Cette pratique est illégale : un taxi n'a pas le droit de solliciter des clients dans l'aérogare, et un chauffeur de VTC ne peut prendre en charge que des clients ayant réservé à l'avance.",
      ],
      list: [
        "Un taxi parisien officiel porte un lumineux « TAXI PARISIEN » sur le toit, un taximètre visible et une plaque indiquant son numéro de licence.",
        "Le prix du forfait vers Paris doit être respecté : demandez-le avant de partir si vous avez un doute, et exigez une note (reçu) en fin de course.",
        "Refusez toute sollicitation dans le hall, même polie, et rejoignez directement la station officielle.",
        "Si vous avez réservé, le chauffeur vous attend avec votre nom à l'endroit convenu ; il ne vous aborde pas au hasard.",
        "En cas de litige avec un taxi parisien, notez son numéro de licence et adressez une réclamation à la Préfecture de police.",
      ],
      tips: [
        "Le paiement par carte bancaire est obligatoire dans les taxis : un chauffeur ne peut pas exiger d'espèces sous prétexte que « le terminal ne marche pas ».",
      ],
      links: [PREFECTURE, PARIS_AEROPORT],
    },
    {
      title: "En famille, en groupe ou avec beaucoup de bagages : quel mode choisir ?",
      paragraphs: [
        "Les comparatifs habituels raisonnent pour un voyageur seul avec un bagage cabine. Dès que l'on est plusieurs, chargé ou accompagné de jeunes enfants, les critères changent : il faut compter un billet par personne, porter les valises dans les couloirs et les correspondances, garder tout le monde ensemble dans des rames parfois bondées, puis finir le trajet à pied jusqu'à l'hébergement.",
        "Le métro 14 reste très pratique pour une famille légère, car il est direct et entièrement équipé d'ascenseurs. L'Orlyval et le tram demandent une correspondance de plus, ce qui pèse vite avec une poussette ou des valises. Le taxi devient intéressant à partir de trois ou quatre adultes, ou dès que les bagages sont nombreux, car son prix est fixe et partagé.",
        "Au-delà de quatre passagers, une berline taxi ne suffit plus. Plutôt que de prendre deux voitures, un taxi van permet de garder le groupe réuni. C'est ce que propose par exemple Seven Taxi, avec un van 100 % électrique jusqu'à 7 places, un grand coffre, des portes coulissantes, une climatisation multizone et des vitres teintées, au forfait vers Paris intra-muros (avec un supplément de {{extraPassenger}} par passager à partir du 5e). Ce n'est pas la solution la moins chère pour un voyageur seul, mais pour une famille de six avec ses valises, l'écart avec les transports en commun se réduit nettement.",
      ],
      table: {
        caption: "Quel mode selon votre profil ?",
        head: ["Profil", "Notre conseil", "Pourquoi"],
        rows: [
          ["Voyageur seul, bagage cabine", "Métro 14", "Rapide, fréquent, 14 €"],
          ["Couple avec deux valises", "Métro 14 ou taxi selon l'adresse", "Le taxi devient compétitif à deux ou trois si l'hébergement est loin d'une station"],
          ["Famille de 4 avec poussette", "Métro 14 si léger, sinon taxi", "Ascenseurs sur la 14 ; le taxi évite les correspondances"],
          ["Groupe de 5 à 7 personnes", "Taxi van 7 places", "Un seul véhicule au lieu de deux, groupe réuni, grand coffre"],
          ["Arrivée après minuit", "Noctilien ou taxi", "Le métro a cessé de circuler ou est sur le point de le faire"],
          ["Personne en fauteuil roulant", "Métro 14 ou taxi adapté (TPMR)", "La 14 est accessible ; un véhicule avec rampe évite toute correspondance"],
        ],
      },
      tips: [
        "Pour un groupe, désignez une personne qui garde les billets ou réserve le véhicule : en cas d'imprévu (retard, porte de sortie différente), un seul interlocuteur simplifie tout.",
        "Indiquez toujours le nombre exact de grandes valises lors d'une réservation de taxi : c'est le volume des bagages, plus que le nombre de passagers, qui détermine le véhicule adapté.",
      ],
      links: [
        { label: "Orly ↔ Paris en groupe : taxi van 7 places", href: "/mag/orly-paris-taxi-van", note: "notre guide dédié aux familles et groupes" },
        { label: "Réserver un taxi van", href: "/reservation" },
      ],
    },
    {
      title: "Personnes à mobilité réduite : accessibilité de la ligne 14 et alternatives",
      paragraphs: [
        "La ligne 14 est la seule ligne du métro parisien entièrement accessible aux usagers en fauteuil roulant : toutes ses stations disposent d'ascenseurs, et l'accès aux rames se fait de plain-pied depuis le quai. La station Aéroport d'Orly est accessible, mais certaines de ses entrées ne le sont pas : suivez les pictogrammes d'accessibilité. Les ascenseurs peuvent être temporairement hors service ; la RATP publie leur état en temps réel, station par station.",
        "Le reste du parcours dépend de votre point de départ dans Paris. Si vous devez emprunter une autre ligne de métro avant la 14, sachez que la plupart des lignes historiques ne sont pas accessibles. Le RER B est partiellement accessible, avec assistance possible dans certaines gares. Le tram T7 est accessible de plain-pied, mais il implique ensuite la ligne 7 du métro, qui ne l'est pas.",
        "À l'aéroport, l'assistance aux passagers à mobilité réduite est gratuite : elle se demande auprès de votre compagnie aérienne, idéalement au moins 48 heures avant le vol. Elle vous accompagne entre l'arrivée dans l'aérogare et l'avion, et inversement à l'arrivée.",
        "Pour un trajet porte à porte, un taxi accessible (TPMR) évite toute correspondance. Le van de Seven Taxi dispose ainsi d'une rampe arrière antidérapante, d'un plancher surbaissé, d'un ancrage 4 points homologué et d'une ceinture dédiée : il accueille un fauteuil roulant et jusqu'à 5 accompagnants, ou jusqu'à 7 passagers assis. Précisez à la réservation le type de fauteuil (manuel ou électrique) et le nombre d'accompagnants.",
      ],
      list: [
        "Vérifiez l'état des ascenseurs de la ligne 14 sur le site de la RATP le jour du départ.",
        "Demandez l'assistance PMR à votre compagnie aérienne au plus tard 48 heures avant le vol.",
        "Repérez l'entrée accessible de la station Aéroport d'Orly grâce aux pictogrammes.",
        "Pour un trajet sans correspondance, réservez un véhicule adapté en indiquant le type de fauteuil.",
      ],
      tips: [
        "Île-de-France Mobilités publie une page dédiée à l'accès aux aéroports pour les personnes à mobilité réduite, avec les itinéraires accessibles et les services d'accompagnement.",
      ],
      links: [
        { label: "Île-de-France Mobilités — accéder aux aéroports (accessibilité)", href: "https://www.iledefrance-mobilites.fr/le-reseau/transports-faciles-d-acces/acceder-aux-aeroports", note: "itinéraires accessibles" },
        { label: "Taxi PMR à Paris : fauteuil roulant", href: "/mag/taxi-pmr-paris-fauteuil-roulant", note: "notre guide complet" },
        { label: "Se déplacer à Paris en fauteuil roulant", href: "/mag/paris-fauteuil-roulant-transports-accessibles" },
      ],
    },
    {
      title: "Aller à Orly pour prendre un vol : combien de temps prévoir ?",
      paragraphs: [
        "Pour le trajet aller, la bonne heure de départ dépend de trois éléments : l'heure limite d'enregistrement fixée par votre compagnie, le temps de trajet jusqu'à Orly et le temps de passage à l'aéroport (dépôt des bagages, contrôle de sûreté, éventuellement contrôle des passeports). Les compagnies recommandent généralement d'arriver au moins 2 heures avant un vol européen et 3 heures avant un long-courrier ; ces délais peuvent être plus longs pendant les vacances scolaires.",
        "Le métro 14 offre un temps de trajet prévisible, ce qui facilite le calcul. Le taxi est plus sensible au trafic : aux heures de pointe, ajoutez une marge confortable, surtout les vendredis soir et les veilles de départs en vacances. En groupe, prévoyez aussi le temps de rassembler tout le monde et de déposer plusieurs valises.",
      ],
      ordered: true,
      list: [
        "Vérifiez votre terminal (Orly 1-2-3 ou Orly 4) et l'heure limite d'enregistrement.",
        "Consultez l'info trafic du métro 14, de l'Orlyval ou du RER B la veille, puis le matin même.",
        "Comptez environ 25 minutes depuis Châtelet en métro 14, plus le temps de rejoindre la station et de marcher jusqu'au terminal.",
        "En taxi, ajoutez au moins 20 à 30 minutes de marge aux heures de pointe ; réservez la veille pour un départ très matinal.",
        "Pour un vol avant 7 h 30, vérifiez que le premier métro vous laisse assez de temps ; sinon, prévoyez un Noctilien ou un taxi.",
        "Arrivez à l'aéroport avec la marge recommandée par la compagnie, plus un supplément si vous êtes nombreux.",
      ],
      tips: [
        "Achetez vos billets aéroport à l'avance (sur votre Navigo Easy ou votre téléphone) : vous éviterez la file aux automates, souvent longue dans les grandes gares le matin.",
        "Si vous enchaînez avec un vol depuis Roissy, consultez aussi notre guide Comment aller à Roissy-CDG depuis Paris.",
      ],
      links: [
        { label: "Comment aller à Roissy-CDG depuis Paris", href: "/mag/comment-aller-a-roissy-cdg-depuis-paris" },
        { label: "Se déplacer entre les gares parisiennes", href: "/mag/se-deplacer-entre-gares-parisiennes" },
        RATP,
      ],
    },
  ],
  faq: [
    [
      "Combien coûte le métro pour aller à Orly en 2026 ?",
      "Pour emprunter la ligne 14 jusqu'à la station Aéroport d'Orly, il faut le ticket Paris Région <> Aéroports, qui coûte 14 € en plein tarif et 7 € en tarif réduit (tarifs Île-de-France Mobilités au 1er janvier 2026). Il est valable 2 heures en correspondance sur le métro et le RER, sans sortie. Les forfaits Navigo semaine, mois et année couvrent aussi ce trajet. Le ticket Métro-Train-RER classique à 2,55 € ne suffit pas.",
    ],
    [
      "Combien de temps faut-il pour aller de Châtelet à Orly ?",
      "En métro 14, comptez environ 25 minutes entre Châtelet et la station Aéroport d'Orly, sans changement, puis quelques minutes de marche jusqu'à votre terminal. Par l'Orlyval et le RER B, le trajet prend plutôt 35 à 45 minutes, et par le tram T7 avec le métro 7, environ 1 heure.",
    ],
    [
      "L'Orlybus existe-t-il encore ?",
      "Non. L'Orlybus, qui reliait Denfert-Rochereau à Orly, a cessé de circuler le 3 mars 2025. Il est remplacé dans les faits par la ligne 14 du métro. Depuis Denfert-Rochereau, vous pouvez aussi prendre le RER B jusqu'à Antony puis l'Orlyval, avec un seul ticket aéroport à 14 €.",
    ],
    [
      "L'Orlyval fonctionne-t-il toujours et combien coûte-t-il ?",
      "Oui, l'Orlyval circule toujours entre les terminaux d'Orly et la gare d'Antony (RER B), en général de 6 h environ à 23 h 35. Il s'utilise avec le ticket Paris Région <> Aéroports à 14 € (7 € en tarif réduit), qui couvre aussi le RER B en correspondance, ou avec un forfait Navigo. Son avenir à long terme est en discussion, mais aucune fermeture n'est officiellement programmée à ce jour : vérifiez l'info trafic avant de partir.",
    ],
    [
      "Quel est le moyen le moins cher pour aller à Orly ?",
      "Le tram T7 et le bus 183 s'empruntent avec un ticket Bus-Tram à 2,05 €. Depuis le centre de Paris, la combinaison la plus économique est généralement le métro 7 jusqu'à Villejuif–Louis Aragon (ticket Métro-Train-RER à 2,55 €) puis le tram T7 (ticket Bus-Tram à 2,05 €), soit 4,60 € en plein tarif, pour un trajet d'environ une heure.",
    ],
    [
      "Jusqu'à quelle heure peut-on prendre le métro à Orly ?",
      "La ligne 14 circule à partir de 5 h 30 environ. Le dernier métro arrive au terminus vers 1 h 15 du dimanche au jeudi, et au plus tard vers 2 h 15 le vendredi, le samedi et les veilles de fêtes. Au-delà, les bus de nuit Noctilien prennent le relais jusqu'à la reprise du métro. Ces horaires peuvent changer en cas de travaux.",
    ],
    [
      "Combien coûte un taxi entre Orly et Paris ?",
      "Entre Orly et Paris intra-muros, le taxi applique un forfait réglementé : {{orlyRiveGauche}} vers ou depuis la rive gauche et {{orlyRiveDroite}} vers ou depuis la rive droite, bagages compris, quel que soit le trafic. Pour une destination hors Paris, la course est au compteur ; vous pouvez l'estimer avec notre simulateur de prix.",
    ],
    [
      "Où prendre un taxi à Orly ?",
      "Les taxis officiels attendent aux stations signalées, au niveau des arrivées, devant Orly 1-2-3 et devant Orly 4. Suivez les panneaux « Taxis » et refusez toute personne qui vous propose un transport dans le hall : ce racolage est illégal et souvent synonyme de prix abusif.",
    ],
    [
      "La ligne 14 est-elle accessible en fauteuil roulant jusqu'à Orly ?",
      "Oui, la ligne 14 est la seule ligne de métro parisienne entièrement accessible aux usagers en fauteuil roulant, y compris la station Aéroport d'Orly, mais toutes ses entrées ne sont pas équipées. Vérifiez l'état des ascenseurs sur le site de la RATP et demandez l'assistance PMR à votre compagnie aérienne au moins 48 heures avant le vol.",
    ],
    [
      "Que faire si j'arrive à Orly après le dernier métro ?",
      "Plusieurs lignes Noctilien desservent l'aéroport la nuit et rejoignent notamment Châtelet ou Gare de Lyon, avec un ticket Bus-Tram à 2,05 €. Vérifiez la ligne et le terminal desservi avant de partir. Avec des enfants ou beaucoup de bagages, le taxi au forfait vers Paris est souvent la solution la plus simple ; à plusieurs, un taxi van évite de prendre deux voitures.",
    ],
  ],
  sources: [
    { label: "Île-de-France Mobilités — ticket Paris Région <> Aéroports", href: "https://www.iledefrance-mobilites.fr/titres-et-tarifs/detail/ticket-paris-region-aeroports" },
    { label: "Île-de-France Mobilités — quels tickets pour rejoindre les aéroports ?", href: "https://www.iledefrance-mobilites.fr/aide-et-contacts/titres-unitaires-tarifs-reduits/quels-tickets-pour-l-aeroport" },
    { label: "Île-de-France Mobilités — tarifs 2026", href: "https://www.iledefrance-mobilites.fr/tarifs-titre-de-transport-en-commun-2026" },
    { label: "Île-de-France Mobilités — la ligne 14 remplace l'Orlybus", href: "https://www.iledefrance-mobilites.fr/actualites/fermeture-orlybus" },
    { label: "Île-de-France Mobilités — accéder aux aéroports", href: "https://www.iledefrance-mobilites.fr/le-reseau/transports-faciles-d-acces/acceder-aux-aeroports" },
    { label: "RATP — ticket Paris Région <> Aéroports", href: "https://www.ratp.fr/titres-et-tarifs/ticket-paris-region-aeroports" },
    { label: "RATP — info trafic Orlyval", href: "https://www.ratp.fr/infos-trafic/metro/orlyval" },
    { label: "RATP — info trafic tramway T7", href: "https://www.ratp.fr/infos-trafic/tram/t7" },
    { label: "Transilien — Noctilien N22", href: "https://www.transilien.com/fr/page-lignes/noctilien/n22" },
    { label: "Service-public.fr — tarifs des taxis", href: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34349" },
    { label: "Ministère de la Transition écologique — arrêté de restriction d'exploitation de l'aéroport d'Orly", href: "https://www.ecologie.gouv.fr/presse/signature-du-nouvel-arrete-restriction-laeroport-dorly" },
    PARIS_AEROPORT,
  ],
};
