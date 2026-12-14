import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const TELEPHONIE_SERVICES: NetworkService[] = [
  {
    slug: "telephonie-ip-voip",
    name: "Téléphonie IP & VoIP",
    shortName: "Téléphonie IP / VoIP",
    kicker: "Téléphonie d'entreprise",
    headline: "Passez à la téléphonie sur IP et réduisez vos coûts de communication",
    summary:
      "La téléphonie IP (ou VoIP) transporte la voix sur votre réseau informatique et sur Internet. Voomnet Technology déploie des solutions VoIP complètes pour les entreprises en Côte d'Ivoire : standard, postes, lignes SIP et applications mobiles.",
    intro:
      "Avec la téléphonie IP, vos appels ne passent plus par des lignes analogiques mais par le réseau de données, via le protocole SIP. Chaque collaborateur garde son numéro direct, sur son poste de bureau, son ordinateur ou son smartphone. Les appels internes entre sites deviennent gratuits, l'ajout d'un poste se fait en quelques minutes et vous accédez à des fonctions autrefois réservées aux grandes entreprises : messagerie vocale par e-mail, transfert, conférence, statistiques d'appels.",
    metaTitle: "Téléphonie IP Abidjan - VoIP Entreprise & Standard SIP",
    metaDescription:
      "Téléphonie IP et VoIP entreprise à Abidjan : IPBX, postes SIP, trunk SIP, softphones. Réduisez vos coûts d'appels en Côte d'Ivoire. Devis gratuit sous 48h.",
    keywords:
      "téléphonie IP, téléphonie VoIP, VoIP entreprise Abidjan, téléphonie IP Côte d'Ivoire, trunk SIP, téléphone SIP",
    actions: [
      "Audit de votre téléphonie actuelle, des lignes et des usages",
      "Choix de la solution : IPBX sur site, IPBX cloud ou hybride",
      "Raccordement des lignes SIP opérateur et conservation de vos numéros",
      "Déploiement des postes IP, casques et softphones",
      "Applications mobiles pour rester joignable en déplacement",
      "Formation des utilisateurs et support après mise en service",
    ],
    benefits: [
      "Des coûts d'appels et d'abonnements réduits",
      "Des appels internes gratuits entre tous vos sites",
      "Une joignabilité au bureau, en télétravail et en déplacement",
      "Une solution qui évolue avec vos effectifs",
      "Un numéro professionnel accessible depuis le bureau, le domicile ou en déplacement",
    ],
    faq: [
      {
        question: "Quelle différence entre téléphonie IP et VoIP ?",
        answer:
          "Les deux termes désignent la même chose : la transmission de la voix sur un réseau IP. On parle de VoIP (Voice over IP) pour la technologie et de téléphonie IP pour la solution déployée dans l'entreprise.",
      },
      {
        question: "Peut-on conserver nos numéros actuels ?",
        answer:
          "Dans la plupart des cas, oui. Nous accompagnons les démarches auprès de votre opérateur pour conserver vos numéros ou les rediriger vers vos nouvelles lignes SIP.",
      },
      {
        question: "Que se passe-t-il en cas de coupure Internet ?",
        answer:
          "Les appels internes continuent de fonctionner sur le réseau local avec un IPBX sur site. Pour les appels externes, nous prévoyons un second accès Internet ou un renvoi automatique vers les mobiles.",
      },
      {
        question: "La qualité des appels VoIP est-elle fiable à Abidjan ?",
        answer:
          "Oui, à condition que le réseau local soit correctement configuré. Nous mettons en place un VLAN voix dédié et la qualité de service (QoS) pour garantir des appels clairs, même lorsque la bande passante Internet est sollicitée.",
      },
      {
        question: "Peut-on intégrer la téléphonie IP avec un CRM ou un logiciel métier ?",
        answer:
          "Oui. La plupart des IPBX modernes proposent des connecteurs qui permettent d'afficher la fiche client à la réception d'un appel, de lancer un appel depuis le logiciel ou de remonter des statistiques dans vos outils de suivi.",
      },
      {
        question: "Combien coûte la téléphonie IP par rapport à la téléphonie classique à Abidjan ?",
        answer:
          "Les appels internes entre sites sont gratuits et les abonnements SIP coûtent moins cher que les lignes traditionnelles. En moyenne, les entreprises à Abidjan réduisent leur facture télécom de 30 à 60 % après le passage à la VoIP.",
      },
      {
        question: "Peut-on utiliser un softphone sur ordinateur ou mobile en Côte d'Ivoire ?",
        answer:
          "Oui. Un softphone transforme votre ordinateur ou smartphone en poste téléphonique avec votre numéro professionnel. C'est idéal pour le télétravail ou les déplacements. Nous configurons l'application et la sécurisons.",
      },
    ],
  },
  {
    slug: "installation-ipbx",
    name: "IPBX & installation d'IPBX",
    shortName: "Installation IPBX",
    kicker: "Téléphonie d'entreprise",
    headline: "Un autocommutateur IP fiable, installé et configuré pour votre entreprise",
    summary:
      "L'IPBX est le cœur de votre téléphonie IP : il gère les postes, les lignes et le routage des appels. Nous installons et configurons des IPBX 3CX, Asterisk ou cloud, dimensionnés pour votre nombre d'utilisateurs et de sites.",
    intro:
      "Un IPBX (IP Private Branch Exchange) remplace l'ancien autocommutateur téléphonique. Il peut être installé sur un serveur dans vos locaux, sur une machine virtuelle ou hébergé dans le cloud. Nous choisissons avec vous l'architecture la plus adaptée, puis nous réalisons l'installation complète : serveur, licences, lignes SIP, plan de numérotation, postes et règles d'acheminement, avec une sauvegarde de la configuration.",
    metaTitle: "Installation IPBX Abidjan - 3CX, Asterisk & Cloud",
    metaDescription:
      "Installation IPBX à Abidjan : 3CX, Asterisk, IPBX cloud. Lignes SIP, plan de numérotation, postes IP et maintenance. Autocommutateur IP en Côte d'Ivoire.",
    keywords:
      "IPBX, installation IPBX, IPBX Abidjan, autocommutateur IP, 3CX Côte d'Ivoire, Asterisk entreprise, PABX IP",
    actions: [
      "Dimensionnement : nombre d'utilisateurs, d'appels simultanés et de sites",
      "Installation sur serveur dédié, machine virtuelle ou en cloud",
      "Configuration des lignes SIP et du plan de numérotation",
      "Enregistrement et provisionnement automatique des postes IP",
      "Sécurisation de l'IPBX contre la fraude téléphonique",
      "Sauvegarde, mises à jour et maintenance",
    ],
    benefits: [
      "Un système téléphonique centralisé pour tous vos sites",
      "Une administration simple depuis une interface web",
      "Une sécurité renforcée contre les appels frauduleux",
      "Des mises à jour et ajouts de postes sans intervention physique",
      "Un historique complet des appels pour le suivi d'activité",
      "Une migration progressive depuis votre ancien standard, sans interruption du service téléphonique",
    ],
    faq: [
      {
        question: "Quelle différence entre un PABX et un IPBX ?",
        answer:
          "Le PABX est l'autocommutateur traditionnel, relié à des postes analogiques ou numériques. L'IPBX fait le même travail sur le réseau IP : il est plus souple, moins coûteux à faire évoluer et offre davantage de fonctionnalités.",
      },
      {
        question: "IPBX sur site ou dans le cloud ?",
        answer:
          "L'IPBX sur site garde les appels internes actifs même sans Internet et convient aux sites importants. L'IPBX cloud évite l'achat d'un serveur et convient aux structures multi-sites ou en télétravail. Nous vous conseillons selon votre contexte.",
      },
      {
        question: "Peut-on réutiliser nos anciens téléphones ?",
        answer:
          "Les postes analogiques peuvent être conservés grâce à des passerelles. Nous évaluons au cas par cas s'il est plus rentable de les garder ou de passer à des postes IP.",
      },
      {
        question: "Comment est sécurisé l'IPBX contre la fraude téléphonique ?",
        answer:
          "Nous bloquons les appels internationaux non autorisés, désactivons les comptes inutilisés, renforçons les mots de passe SIP et surveillons les tentatives de connexion anormales. Ces mesures évitent les factures frauduleuses qui peuvent atteindre des millions de francs CFA.",
      },
      {
        question: "Combien de temps dure l'installation d'un IPBX ?",
        answer:
          "Pour une entreprise de 10 à 50 postes, l'installation complète prend en général deux à cinq jours, incluant la configuration, les tests et la formation. La bascule est planifiée pour éviter toute interruption du service téléphonique.",
      },
      {
        question: "Quel IPBX choisir pour une entreprise à Abidjan : 3CX ou Asterisk ?",
        answer:
          "3CX offre une interface graphique simple et des applications mobiles intégrées, idéal pour les entreprises qui veulent une gestion autonome. Asterisk est plus flexible et personnalisable, adapté aux projets sur mesure. Nous vous conseillons selon vos besoins et votre budget.",
      },
      {
        question: "Assurez-vous la maintenance de l'IPBX après l'installation ?",
        answer:
          "Oui. Nous proposons un contrat de maintenance incluant les mises à jour, la supervision, l'ajout de postes et l'assistance en cas de problème. Votre standard téléphonique reste opérationnel en permanence.",
      },
    ],
  },
  {
    slug: "standard-telephonique-ip",
    name: "Standard téléphonique IP",
    shortName: "Standard téléphonique IP",
    kicker: "Accueil téléphonique",
    headline: "Un accueil téléphonique professionnel, sans appel perdu",
    summary:
      "Nous configurons votre standard téléphonique IP pour un accueil efficace : serveur vocal interactif, files d'attente, horaires d'ouverture, renvois, messagerie et statistiques d'appels.",
    intro:
      "Le standard téléphonique est souvent le premier contact de vos clients avec votre entreprise. Un standard IP bien configuré oriente chaque appel vers le bon service, gère les pics d'appels sans saturer, informe les appelants en dehors des heures d'ouverture et vous donne une vision claire des appels reçus, traités et manqués.",
    metaTitle: "Standard Téléphonique IP Abidjan - Accueil & SVI Entreprise",
    metaDescription:
      "Standard téléphonique IP à Abidjan : serveur vocal interactif, files d'attente, renvois, statistiques d'appels. Accueil téléphonique professionnel en Côte d'Ivoire.",
    keywords:
      "standard téléphonique IP, standard téléphonique entreprise Abidjan, serveur vocal interactif, SVI, file d'attente téléphonique, accueil téléphonique",
    actions: [
      "Serveur vocal interactif (SVI) avec messages personnalisés",
      "Files d'attente et répartition des appels entre agents",
      "Gestion des horaires d'ouverture, jours fériés et fermetures",
      "Renvois vers les mobiles et messagerie vocale par e-mail",
      "Enregistrement des appels selon vos besoins",
      "Tableaux de bord et statistiques d'appels",
    ],
    benefits: [
      "Moins d'appels perdus et des clients mieux orientés",
      "Une image professionnelle dès le premier contact",
      "Des indicateurs pour piloter votre accueil",
      "Une flexibilité totale : ajout de services, de messages et de renvois en quelques clics",
      "Un accueil maintenu même en dehors des heures de bureau",
      "Des statistiques détaillées pour mesurer la performance de votre accueil téléphonique",
    ],
    faq: [
      {
        question: "Qu'est-ce qu'un serveur vocal interactif (SVI) ?",
        answer:
          "C'est le menu vocal qui accueille l'appelant (« tapez 1 pour le service commercial… ») et l'oriente automatiquement vers le bon service ou la bonne personne.",
      },
      {
        question: "Peut-on modifier soi-même les messages et les horaires ?",
        answer:
          "Oui. Nous vous formons à l'interface d'administration pour mettre à jour les messages d'accueil, les horaires et les renvois sans faire appel à nous.",
      },
      {
        question: "Le standard convient-il à un centre d'appels ?",
        answer:
          "Oui. Les files d'attente, la répartition des appels, l'enregistrement et les statistiques permettent de gérer un service client ou un centre d'appels.",
      },
      {
        question: "Peut-on enregistrer les appels entrants et sortants ?",
        answer:
          "Oui. L'enregistrement peut être activé sur tout ou partie des lignes. Les enregistrements sont conservés de manière sécurisée et consultables par les personnes autorisées pour le suivi qualité ou la résolution de litiges.",
      },
      {
        question: "Combien d'appels simultanés le standard peut-il gérer ?",
        answer:
          "Le nombre d'appels simultanés dépend du nombre de lignes SIP et de la capacité de votre accès Internet. Nous dimensionnons le système pour absorber vos pics d'appels sans qu'aucun appelant ne reçoive de tonalité occupée.",
      },
      {
        question: "Peut-on personnaliser le message d'accueil du standard en plusieurs langues ?",
        answer:
          "Oui. Nous configurons des messages d'accueil en français, anglais ou toute autre langue souhaitée, avec un enregistrement studio professionnel ou un message que vous enregistrez vous-même depuis l'interface d'administration.",
      },
      {
        question: "Le standard téléphonique IP convient-il à un cabinet médical ou juridique à Abidjan ?",
        answer:
          "Oui. Le standard IP gère les prises de rendez-vous, les renvois vers les praticiens de garde, la messagerie vocale personnalisée et les horaires de consultation. Les appels manqués sont notifiés par e-mail pour ne perdre aucun patient ou client.",
      },
    ],
  },
  {
    slug: "telephonie-lan",
    name: "Téléphonie sur réseau LAN",
    shortName: "Téléphonie LAN",
    kicker: "Téléphonie & réseau",
    headline: "Un réseau local préparé pour une voix claire et sans coupure",
    summary:
      "La qualité de la téléphonie IP dépend de votre réseau local. Nous préparons votre LAN pour la voix : switchs PoE, VLAN voix dédié, qualité de service et câblage adapté.",
    intro:
      "Hachures, échos, coupures : la plupart des problèmes de téléphonie IP viennent du réseau, pas des téléphones. La voix est sensible à la latence et à la gigue ; elle doit être prioritaire sur les autres flux. Nous auditons et adaptons votre réseau local pour que chaque appel soit clair, en isolant la voix dans un VLAN dédié, en alimentant les postes par PoE et en configurant la qualité de service sur toute la chaîne.",
    metaTitle: "Réseau Téléphonie IP Abidjan - Switch PoE, VLAN & QoS",
    metaDescription:
      "Réseau LAN optimisé pour la téléphonie IP à Abidjan : switchs PoE, VLAN voix, qualité de service (QoS). Audit réseau avant migration VoIP en Côte d'Ivoire.",
    keywords:
      "téléphonie LAN, réseau téléphonie IP, VLAN voix, switch PoE téléphone IP, QoS VoIP, qualité appels VoIP",
    actions: [
      "Audit du réseau local avant le passage à la téléphonie IP",
      "Switchs PoE pour alimenter les postes sans adaptateur",
      "VLAN voix dédié et attribution automatique aux postes",
      "Qualité de service (QoS) pour prioriser les flux voix",
      "Câblage et prises réseau pour chaque poste",
      "Mesures de latence, de gigue et de perte de paquets",
    ],
    benefits: [
      "Des appels clairs, sans écho ni coupure",
      "Des postes alimentés et installés simplement",
      "Une voix protégée même quand le réseau est chargé",
      "Un réseau prêt à absorber la croissance du nombre de postes",
      "Un diagnostic réseau complet avant la migration pour éviter les mauvaises surprises",
    ],
    faq: [
      {
        question: "Faut-il un câblage séparé pour les téléphones ?",
        answer:
          "Non. Le téléphone IP se branche sur une prise réseau et l'ordinateur peut souvent se brancher derrière le téléphone. C'est la configuration du réseau (VLAN et QoS) qui sépare et protège la voix.",
      },
      {
        question: "Qu'est-ce que le PoE ?",
        answer:
          "Le Power over Ethernet permet d'alimenter le téléphone par le câble réseau, sans bloc d'alimentation. Avec un onduleur sur les switchs, les téléphones continuent de fonctionner pendant une coupure de courant.",
      },
      {
        question: "Mes appels VoIP sont de mauvaise qualité, que faire ?",
        answer:
          "Nous mesurons la latence, la gigue et les pertes sur votre réseau et sur votre accès Internet, identifions la cause et corrigeons la configuration ou les équipements concernés.",
      },
      {
        question: "Un switch PoE peut-il alimenter d'autres appareils que les téléphones ?",
        answer:
          "Oui. Les ports PoE alimentent aussi les bornes Wi-Fi, les caméras IP et les lecteurs de contrôle d'accès. Nous dimensionnons le budget de puissance du switch pour couvrir l'ensemble des appareils connectés.",
      },
      {
        question: "Faut-il refaire le réseau avant de passer à la VoIP ?",
        answer:
          "Pas toujours. Un audit préalable permet de savoir si votre câblage et vos switchs actuels supportent la voix. Dans de nombreux cas, des ajustements de configuration suffisent sans remplacement matériel.",
      },
      {
        question: "Comment prioriser la voix sur le réseau d'une entreprise à Abidjan ?",
        answer:
          "Nous configurons la qualité de service (QoS) sur vos switchs et votre routeur pour que les paquets voix passent en priorité, même lorsque le réseau est chargé par les téléchargements ou la navigation web. Le résultat : des appels clairs en permanence.",
      },
      {
        question: "Peut-on alimenter les téléphones IP sans prise électrique à côté de chaque bureau ?",
        answer:
          "Oui. Les switchs PoE (Power over Ethernet) alimentent les téléphones IP directement par le câble réseau. Plus besoin de multiprise ou de bloc d'alimentation à chaque poste, ce qui simplifie l'installation et réduit le câblage.",
      },
    ],
  },
  {
    slug: "telephonie-dect",
    name: "Téléphonie DECT IP sans fil",
    shortName: "Téléphonie DECT",
    kicker: "Mobilité sur site",
    headline: "Des téléphones sans fil pour vos équipes mobiles sur site",
    summary:
      "La téléphonie DECT IP offre des combinés sans fil reliés à votre IPBX, avec une couverture étendue par plusieurs bases. Idéale pour les entrepôts, hôtels, cliniques, ateliers et grands bureaux.",
    intro:
      "Certains collaborateurs ne sont jamais à leur bureau : magasiniers, personnel d'hôtel, soignants, techniciens. La téléphonie DECT leur donne un combiné sans fil qui fonctionne partout sur le site, avec leur numéro et les mêmes fonctions que les postes fixes. Plusieurs bases DECT reliées au réseau couvrent les grands bâtiments, et les appels passent d'une base à l'autre sans coupure.",
    metaTitle: "Téléphone Sans Fil DECT IP Abidjan - Hôtel & Entreprise",
    metaDescription:
      "Téléphonie DECT IP sans fil à Abidjan : combinés, bases multicellulaires, itinérance. Pour entrepôts, hôtels, cliniques en Côte d'Ivoire. Intégration IPBX.",
    keywords:
      "téléphonie DECT, DECT IP, téléphone sans fil entreprise, DECT multicellulaire, téléphonie hôtel Abidjan, combiné DECT",
    actions: [
      "Étude de couverture et placement des bases DECT",
      "Installation de bases multicellulaires reliées au réseau",
      "Combinés standards, durcis ou adaptés aux milieux exigeants",
      "Intégration à votre IPBX avec numéros directs",
      "Itinérance des appels entre les bases sans coupure",
      "Mesures de couverture après installation",
    ],
    benefits: [
      "Des collaborateurs joignables partout sur le site",
      "Une couverture radio dédiée à la voix, distincte du Wi-Fi",
      "Une autonomie importante des combinés",
      "Des combinés durcis disponibles pour les environnements exigeants (entrepôts, ateliers)",
      "Un déploiement rapide sans nouveau câblage de postes",
      "Une qualité vocale dédiée, indépendante de la charge du réseau Wi-Fi",
    ],
    faq: [
      {
        question: "Pourquoi le DECT plutôt que des téléphones Wi-Fi ?",
        answer:
          "Le DECT utilise une bande de fréquences réservée à la voix, sans concurrence avec le Wi-Fi. Il offre en général une meilleure qualité d'appel, une plus grande portée par base et une autonomie plus longue.",
      },
      {
        question: "Combien de bases DECT faut-il ?",
        answer:
          "Cela dépend de la surface, des matériaux et du nombre d'appels simultanés. L'étude de couverture permet de placer le bon nombre de bases, sans zone blanche.",
      },
      {
        question: "Les combinés DECT fonctionnent-ils avec notre IPBX ?",
        answer:
          "Les bases DECT IP s'enregistrent sur l'IPBX comme des postes SIP. Nous vérifions la compatibilité avant de vous proposer un modèle.",
      },
      {
        question: "Quelle est la portée d'une base DECT ?",
        answer:
          "En intérieur, une base couvre environ 30 à 50 mètres selon les murs. En extérieur dégagé, la portée atteint 200 à 300 mètres. Pour les grands sites, nous installons plusieurs bases avec itinérance automatique.",
      },
      {
        question: "Le DECT convient-il aux hôtels et cliniques ?",
        answer:
          "Oui, c'est l'un des usages les plus courants. Le personnel d'étage, de réception ou soignant reste joignable dans tout le bâtiment avec un combiné léger et une autonomie d'une journée complète.",
      },
      {
        question: "Le DECT fonctionne-t-il dans les environnements bruyants comme les entrepôts à Abidjan ?",
        answer:
          "Oui. Des combinés DECT durcis et résistants à la poussière sont disponibles, avec un haut-parleur puissant et une alarme homme mort pour la sécurité du personnel. Ils sont conçus pour fonctionner dans les ateliers, entrepôts et environnements industriels.",
      },
      {
        question: "Combien de combinés DECT peut-on utiliser simultanément ?",
        answer:
          "Chaque base DECT supporte un nombre défini d'appels simultanés (généralement 4 à 8 selon le modèle). En installant plusieurs bases multicellulaires, nous couvrons des dizaines voire des centaines de combinés sur un même site.",
      },
    ],
  },
];

export const TELEPHONIE_SERVICE_BY_SLUG = Object.fromEntries(
  TELEPHONIE_SERVICES.map((s) => [s.slug, s]),
);

export const TELEPHONIE_FAQ: FaqEntry[] = [
  {
    question: "Quelle solution téléphonique choisir pour mon entreprise ?",
    answer:
      "Cela dépend de votre nombre d'utilisateurs, de sites et de vos usages (accueil, centre d'appels, mobilité). Nous réalisons un audit gratuit et vous proposons la solution adaptée : IPBX sur site, IPBX cloud, postes fixes, DECT ou softphones.",
  },
  {
    question: "La téléphonie IP est-elle adaptée aux petites entreprises ?",
    answer:
      "Oui. Dès quelques postes, la téléphonie IP permet de professionnaliser l'accueil et de réduire les coûts, avec une solution qui grandit avec l'entreprise.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous installons des solutions de téléphonie IP dans toute la Côte d'Ivoire et relions vos agences sur un même standard.",
  },
  {
    question: "Assurez-vous la maintenance de la téléphonie ?",
    answer:
      "Oui. Nous proposons la supervision, les mises à jour, l'ajout de postes et l'assistance aux utilisateurs dans le cadre d'un contrat de maintenance.",
  },
];
