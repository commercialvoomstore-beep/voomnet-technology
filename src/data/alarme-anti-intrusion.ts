import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const ALARME_SERVICES: NetworkService[] = [
  {
    slug: "installation-alarme",
    name: "Installation d'alarme",
    shortName: "Installation alarme",
    kicker: "Alarme anti-intrusion",
    headline: "Une alarme bien installée, qui alerte vraiment et sans fausse alerte",
    summary:
      "Voomnet Technology réalise l'installation de systèmes d'alarme anti-intrusion filaires, sans fil ou hybrides pour les bureaux, commerces, entrepôts et résidences à Abidjan et partout en Côte d'Ivoire.",
    intro:
      "Une alarme efficace dépend avant tout de son installation : emplacement des détecteurs, choix des technologies selon chaque pièce, réglage de la sensibilité et paramétrage des alertes. Nous étudions vos accès et vos zones à protéger, puis installons la centrale, les détecteurs, les sirènes et le transmetteur qui vous prévient sur votre smartphone. Résultat : une protection réelle sans les fausses alertes qui finissent par faire ignorer l'alarme.",
    metaTitle: "Installation Alarme Anti-Intrusion Abidjan - Devis Gratuit",
    metaDescription:
      "Installation alarme anti-intrusion à Abidjan : centrale, détecteurs de mouvement, sirènes et alertes smartphone. Système filaire ou sans fil. Devis gratuit.",
    keywords:
      "installation alarme, installation alarme Abidjan, pose alarme anti-intrusion, alarme sans fil, alarme filaire, installateur alarme Côte d'Ivoire",
    actions: [
      "Visite du site et plan de détection",
      "Choix d'une centrale filaire, sans fil ou hybride",
      "Pose des détecteurs d'ouverture, de mouvement et de choc",
      "Sirènes intérieure et extérieure, flash de signalisation",
      "Transmission des alertes par IP, GSM ou application mobile",
      "Paramétrage des zones, des codes et formation des utilisateurs",
    ],
    benefits: [
      "Une protection adaptée à la configuration de vos locaux",
      "Des alertes immédiates sur votre téléphone",
      "Très peu de fausses alarmes grâce à un réglage soigné",
    ],
    faq: [
      {
        question: "Alarme filaire ou sans fil ?",
        answer:
          "L'alarme filaire est très fiable et sans pile à changer, idéale en construction ou rénovation. L'alarme sans fil s'installe rapidement sans travaux. Les centrales hybrides permettent de combiner les deux.",
      },
      {
        question: "L'alarme fonctionne-t-elle pendant une coupure de courant ?",
        answer:
          "Oui. La centrale est équipée d'une batterie de secours et le transmetteur GSM continue d'envoyer les alertes même si Internet est coupé.",
      },
      {
        question: "Peut-on activer l'alarme à distance ?",
        answer:
          "Oui, depuis l'application mobile : vous mettez en service ou à l'arrêt, recevez les alertes et consultez l'historique des événements.",
      },
    ],
  },
  {
    slug: "alarme-maison",
    name: "Alarme maison",
    shortName: "Alarme maison",
    kicker: "Sécurité résidentielle",
    headline: "Protégez votre domicile et votre famille, même quand vous êtes absent",
    summary:
      "Nous installons des alarmes pour maisons, villas et appartements à Abidjan : détection des intrusions, sirène dissuasive, alertes sur smartphone et protection périmétrique du jardin et de la clôture.",
    intro:
      "Une alarme maison doit protéger sans gêner la vie quotidienne. Nous concevons un système qui protège les ouvertures et les pièces de vie, avec une mise en service partielle la nuit pour protéger le rez-de-chaussée pendant que vous dormez, des détecteurs adaptés aux animaux domestiques et une application mobile simple. Le système peut être complété par des caméras pour vérifier à distance ce qui a déclenché l'alerte.",
    metaTitle: "Alarme Maison & Villa Abidjan - Protection Résidentielle",
    metaDescription:
      "Alarme maison et villa à Abidjan : détecteurs compatibles animaux, mode nuit, alertes smartphone et levée de doute vidéo. Installation en Côte d'Ivoire.",
    keywords:
      "alarme maison, alarme maison Abidjan, alarme villa, alarme appartement, alarme sans fil maison, sécurité domicile Côte d'Ivoire",
    actions: [
      "Protection des portes, fenêtres et baies vitrées",
      "Détecteurs de mouvement compatibles avec les animaux",
      "Mode nuit pour protéger une partie de la maison",
      "Sirène intérieure et sirène extérieure dissuasive",
      "Application mobile et alertes aux proches",
      "Caméras pour vérifier l'origine d'une alerte",
    ],
    benefits: [
      "Une maison protégée jour et nuit",
      "Une tranquillité d'esprit pendant vos déplacements",
      "Un système simple à utiliser pour toute la famille",
    ],
    faq: [
      {
        question: "Mon chien va-t-il déclencher l'alarme ?",
        answer:
          "Nous installons des détecteurs conçus pour ignorer les animaux domestiques selon leur taille, et adaptons leur emplacement.",
      },
      {
        question: "Peut-on protéger la maison pendant la nuit ?",
        answer:
          "Oui. Le mode partiel active les détecteurs des ouvertures et des zones inoccupées tout en laissant les chambres libres.",
      },
      {
        question: "Peut-on ajouter des caméras ?",
        answer:
          "Oui. Les caméras permettent de vérifier à distance ce qui a déclenché l'alarme avant de réagir.",
      },
    ],
  },
  {
    slug: "alarme-entreprise",
    name: "Alarme entreprise & alarme professionnelle",
    shortName: "Alarme entreprise",
    kicker: "Sécurité des entreprises",
    headline: "Une alarme professionnelle adaptée aux risques de votre activité",
    summary:
      "Bureaux, commerces, entrepôts, banques, pharmacies, usines : nous installons des alarmes professionnelles multi-zones, avec gestion des utilisateurs, horaires d'ouverture et transmission des alertes à vos responsables.",
    intro:
      "Une alarme professionnelle doit gérer plusieurs zones, plusieurs utilisateurs et des horaires d'activité. Le personnel d'entretien n'accède qu'à certaines zones, le responsable reçoit une alerte si l'alarme n'est pas activée à la fermeture, et chaque mise en service est tracée. Nous concevons l'alarme en fonction des risques de votre secteur et pouvons l'intégrer à votre contrôle d'accès et à votre vidéosurveillance.",
    metaTitle: "Alarme Entreprise Abidjan - Système Professionnel Multi-Zones",
    metaDescription:
      "Alarme professionnelle à Abidjan : système multi-zones, codes utilisateur, alertes responsables, intégration vidéosurveillance. Devis gratuit en Côte d'Ivoire.",
    keywords:
      "alarme entreprise, alarme professionnelle, alarme magasin, alarme bureau, alarme entrepôt, alarme commerce Abidjan",
    actions: [
      "Analyse des risques et des zones de votre activité",
      "Centrale multi-zones avec codes ou badges par utilisateur",
      "Protection des réserves, caisses, coffres et bureaux de direction",
      "Alerte de non-activation à l'heure de fermeture",
      "Bouton d'alerte silencieuse pour le personnel",
      "Intégration avec la vidéosurveillance et le contrôle d'accès",
    ],
    benefits: [
      "Une protection de vos biens en dehors des heures d'ouverture",
      "Une traçabilité des mises en service et à l'arrêt",
      "Une réponse adaptée à chaque niveau de risque",
    ],
    faq: [
      {
        question: "Chaque employé peut-il avoir son propre code ?",
        answer:
          "Oui. Chaque utilisateur dispose de son code ou de son badge, avec des droits limités aux zones et horaires qui le concernent. Toutes les opérations sont historisées.",
      },
      {
        question: "Peut-on relier l'alarme à une société de gardiennage ?",
        answer:
          "La centrale peut transmettre ses alertes vers un centre de télésurveillance ou une société de sécurité. Nous configurons la transmission avec le prestataire que vous avez choisi.",
      },
      {
        question: "L'alarme peut-elle protéger plusieurs agences ?",
        answer:
          "Oui. Chaque agence dispose de sa centrale, et les alertes de tous les sites peuvent remonter vers les mêmes responsables.",
      },
    ],
  },
  {
    slug: "detecteur-mouvement",
    name: "Détection d'intrusion & détecteur de mouvement",
    shortName: "Détecteur de mouvement",
    kicker: "Détection d'intrusion",
    headline: "Les bons détecteurs au bon endroit pour repérer toute intrusion",
    summary:
      "Détecteurs de mouvement infrarouges, double technologie, détecteurs d'ouverture, de bris de vitre et de choc : nous choisissons et positionnons chaque détecteur pour une détection d'intrusion fiable.",
    intro:
      "La détection d'intrusion repose sur plusieurs familles de détecteurs. Les contacts d'ouverture protègent portes et fenêtres avant même l'entrée de l'intrus ; les détecteurs de mouvement surveillent l'intérieur des pièces ; les détecteurs de bris de vitre et de choc protègent les vitrines et les murs exposés. Chaque technologie a ses forces et ses limites : nous combinons les détecteurs et les plaçons de façon à couvrir les zones de passage obligatoires tout en évitant les sources de fausses alarmes.",
    metaTitle: "Détecteur de Mouvement Abidjan - Détection Intrusion",
    metaDescription:
      "Détecteur de mouvement infrarouge à Abidjan : double technologie, contact d'ouverture, bris de vitre. Installation et réglage en Côte d'Ivoire. Devis gratuit.",
    keywords:
      "détection intrusion, détecteur de mouvement, détecteur infrarouge, détecteur double technologie, détecteur d'ouverture, détecteur bris de vitre",
    actions: [
      "Détecteurs de mouvement infrarouges passifs",
      "Détecteurs double technologie pour les environnements difficiles",
      "Contacts d'ouverture sur portes, fenêtres et rideaux métalliques",
      "Détecteurs de bris de vitre et de choc",
      "Détecteurs extérieurs pour terrasses et cours",
      "Tests de couverture et réglage de la sensibilité",
    ],
    benefits: [
      "Une intrusion détectée dès les premières secondes",
      "Une couverture sans angle mort",
      "Moins de fausses alertes grâce à des détecteurs adaptés",
    ],
    faq: [
      {
        question: "Qu'est-ce qu'un détecteur double technologie ?",
        answer:
          "Il combine infrarouge et hyperfréquence et ne déclenche que si les deux technologies détectent un mouvement. Il est utile dans les locaux exposés à la chaleur, aux courants d'air ou à la poussière.",
      },
      {
        question: "Les détecteurs de mouvement suffisent-ils ?",
        answer:
          "Ils protègent l'intérieur, mais l'intrus est déjà entré lorsqu'ils déclenchent. Les combiner avec des contacts d'ouverture permet de déclencher l'alarme dès l'effraction.",
      },
      {
        question: "Les détecteurs sans fil sont-ils fiables ?",
        answer:
          "Les détecteurs sans fil professionnels sont supervisés : la centrale signale toute perte de liaison ou pile faible. Ils conviennent très bien lorsque le câblage est difficile.",
      },
    ],
  },
  {
    slug: "alarme-perimetrique",
    name: "Alarme périmétrique",
    shortName: "Alarme périmétrique",
    kicker: "Protection extérieure",
    headline: "Détectez l'intrus avant qu'il n'atteigne vos bâtiments",
    summary:
      "L'alarme périmétrique protège les clôtures, murs d'enceinte, cours et parkings : barrières infrarouges, détecteurs extérieurs et détection sur clôture, couplés à la vidéosurveillance pour une levée de doute immédiate.",
    intro:
      "Pour les sites étendus (usines, entrepôts, villas, sites industriels ou agricoles), attendre que l'intrus soit à l'intérieur, c'est réagir trop tard. L'alarme périmétrique détecte le franchissement de la clôture ou la présence dans une zone extérieure interdite. Les détecteurs extérieurs doivent être choisis et réglés avec soin pour tenir compte de la végétation, des animaux et des conditions climatiques. Associée à des caméras, elle permet de vérifier immédiatement l'alerte.",
    metaTitle: "Alarme Périmétrique Abidjan - Barrière Infrarouge & Clôture",
    metaDescription:
      "Alarme périmétrique à Abidjan : barrières infrarouges, détecteurs extérieurs, détection sur clôture et levée de doute vidéo. Installation en Côte d'Ivoire.",
    keywords:
      "alarme périmétrique, détection périmétrique, barrière infrarouge, détection clôture, protection périmétrique site industriel, alarme extérieure",
    actions: [
      "Étude du périmètre, des accès et des contraintes du terrain",
      "Barrières infrarouges le long des murs et clôtures",
      "Détecteurs extérieurs pour cours, parkings et toits",
      "Détection de franchissement sur clôture",
      "Couplage avec la vidéosurveillance pour vérifier chaque alerte",
      "Éclairage ou sirène déclenchés automatiquement",
    ],
    benefits: [
      "Une alerte avant que l'intrus n'atteigne les bâtiments",
      "Un temps de réaction plus long pour le gardiennage",
      "Une protection adaptée aux grands sites",
    ],
    faq: [
      {
        question: "La végétation et les animaux déclenchent-ils l'alarme ?",
        answer:
          "Les détecteurs extérieurs professionnels intègrent des filtres et peuvent être réglés en hauteur et en sensibilité. L'entretien de la végétation et la levée de doute vidéo limitent encore les fausses alertes.",
      },
      {
        question: "Quelle longueur de clôture peut-on protéger ?",
        answer:
          "Le périmètre est découpé en zones selon sa longueur et sa configuration. Il n'y a pas de limite : le nombre de détecteurs est dimensionné selon le site.",
      },
      {
        question: "Peut-on combiner l'alarme périmétrique avec des caméras ?",
        answer:
          "Oui, c'est recommandé : en cas de détection, la caméra correspondante affiche la zone concernée pour vérifier l'alerte.",
      },
    ],
  },
];

export const ALARME_SERVICE_BY_SLUG = Object.fromEntries(ALARME_SERVICES.map((s) => [s.slug, s]));

export const ALARME_FAQ: FaqEntry[] = [
  {
    question: "Comment fonctionne un système anti-intrusion ?",
    answer:
      "Des détecteurs repèrent une ouverture, un mouvement ou un choc et préviennent la centrale. Celle-ci déclenche les sirènes et transmet une alerte sur votre smartphone ou vers vos responsables de sécurité.",
  },
  {
    question: "Combien coûte une alarme ?",
    answer:
      "Le prix dépend de la surface, du nombre d'accès et du type de détecteurs. Après une visite gratuite, nous vous remettons un devis détaillé sous 48h ouvrées.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous installons et maintenons des alarmes dans toute la Côte d'Ivoire, pour les particuliers comme pour les entreprises.",
  },
  {
    question: "L'alarme peut-elle fonctionner avec la vidéosurveillance ?",
    answer:
      "Oui. Les caméras permettent de vérifier à distance ce qui a déclenché l'alarme, et les deux systèmes peuvent être pilotés depuis la même application.",
  },
];
