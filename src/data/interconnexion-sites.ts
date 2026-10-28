import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const INTERCONNEXION_SERVICES: NetworkService[] = [
  {
    slug: "vpn-site-a-site",
    name: "VPN site à site",
    shortName: "VPN site à site",
    kicker: "Interconnexion de sites",
    headline: "Reliez vos sites de façon chiffrée à travers Internet",
    summary:
      "Nous mettons en place des VPN site à site IPsec ou WireGuard entre votre siège, vos agences et vos entrepôts : un réseau privé chiffré qui s'appuie sur vos accès Internet existants.",
    intro:
      "Le VPN site à site est la manière la plus rapide et la plus économique de relier deux sites ou plus. Chaque site dispose d'un pare-feu ou d'un routeur qui établit un tunnel chiffré avec les autres : vos collaborateurs accèdent aux serveurs, aux imprimantes et aux applications du siège comme s'ils étaient dans les mêmes locaux. Il fonctionne sur la fibre, l'ADSL, la 4G/5G ou le satellite, et se combine avec une seconde connexion pour garantir la continuité.",
    metaTitle: "VPN Site à Site Abidjan - Relier Vos Agences en Côte d'Ivoire",
    metaDescription:
      "VPN site à site IPsec à Abidjan : reliez siège, agences et entrepôts en Côte d'Ivoire. Tunnels chiffrés, double accès Internet, supervision. Installation rapide.",
    keywords:
      "VPN site à site, VPN site to site, VPN IPsec entreprise, VPN inter-sites Abidjan, VPN agences Côte d'Ivoire",
    actions: [
      "Étude des sites, des flux à échanger et des accès Internet disponibles",
      "Fourniture et configuration des pare-feu ou routeurs VPN",
      "Tunnels IPsec ou WireGuard chiffrés, en étoile ou maillés",
      "Plan d'adressage IP cohérent entre tous les sites",
      "Basculement automatique sur un second accès Internet",
      "Supervision des tunnels et alertes en cas de coupure",
    ],
    benefits: [
      "Un réseau privé entre vos sites sans louer de ligne dédiée",
      "Des échanges chiffrés, protégés des interceptions",
      "Un ajout rapide de nouvelles agences",
      "Un coût maîtrisé, basé sur vos abonnements Internet",
    ],
    faq: [
      {
        question: "Quelle différence entre un VPN site à site et un VPN d'accès distant ?",
        answer:
          "Le VPN site à site relie en permanence deux réseaux entiers, sans action des utilisateurs. Le VPN d'accès distant connecte un collaborateur isolé, depuis son ordinateur, au réseau de l'entreprise.",
      },
      {
        question: "Le débit du VPN dépend-il de ma connexion Internet ?",
        answer:
          "Oui. Le VPN utilise vos accès Internet : le débit entre deux sites est limité par la connexion la plus lente, en particulier en émission. Nous vous aidons à dimensionner les accès selon les flux à échanger.",
      },
      {
        question: "Que se passe-t-il si la connexion Internet d'une agence tombe ?",
        answer:
          "Avec un second accès (autre opérateur, 4G/5G ou Starlink), le tunnel bascule automatiquement et l'agence reste connectée au siège.",
      },
    ],
  },
  {
    slug: "liaison-point-a-point",
    name: "Liaison point à point",
    shortName: "Liaison point à point",
    kicker: "Interconnexion de sites",
    headline: "Une liaison dédiée et privée entre deux sites",
    summary:
      "La liaison point à point (Point to Point) relie directement deux sites sans passer par Internet : par faisceau radio, par fibre optique ou par ligne louée opérateur. Nous choisissons et déployons la solution adaptée à la distance et au débit visé.",
    intro:
      "Quand deux sites échangent beaucoup de données ou ont besoin d'une latence très faible (vidéosurveillance centralisée, serveurs partagés, téléphonie), une liaison point à point dédiée est souvent plus performante qu'un VPN sur Internet. Le débit est garanti, aucun abonnement Internet n'est sollicité et le trafic reste privé. Selon la distance et l'environnement, nous recommandons un pont radio, une fibre optique privée ou une liaison louée auprès d'un opérateur.",
    metaTitle: "Liaison Point à Point Abidjan - Pont Radio & Fibre Privée",
    metaDescription:
      "Liaison point à point entre deux sites en Côte d'Ivoire : pont radio, fibre optique privée ou ligne louée. Débit dédié et faible latence. Étude gratuite à Abidjan.",
    keywords:
      "liaison point à point, liaison Point to Point, liaison PtP, pont radio entreprise, liaison dédiée entre deux sites Abidjan",
    actions: [
      "Étude de la distance, de la visibilité et du débit nécessaire",
      "Comparaison radio, fibre privée et ligne louée opérateur",
      "Déploiement de la liaison et des équipements d'extrémité",
      "Intégration dans votre réseau local des deux côtés",
      "Chiffrement et sécurisation de la liaison",
      "Mesures de débit et de latence à la mise en service",
    ],
    benefits: [
      "Un débit dédié, non partagé avec Internet",
      "Une latence faible pour la voix, la vidéo et les applications",
      "Aucun abonnement mensuel dans le cas d'un pont radio privé",
    ],
    faq: [
      {
        question: "Quand choisir une liaison point à point plutôt qu'un VPN ?",
        answer:
          "Lorsque les deux sites échangent de gros volumes, ont besoin d'un débit garanti ou que les accès Internet disponibles sont insuffisants. Pour de faibles échanges, un VPN site à site est souvent suffisant et moins coûteux.",
      },
      {
        question: "Quelle distance peut couvrir une liaison point à point ?",
        answer:
          "Un pont radio couvre de quelques centaines de mètres à plusieurs dizaines de kilomètres selon le matériel et la visibilité. La fibre privée convient aux sites proches, et la ligne louée opérateur couvre toutes les distances.",
      },
      {
        question: "Peut-on relier plusieurs sites à un site central ?",
        answer:
          "Oui, avec une architecture point à multipoint : une station centrale dessert plusieurs sites distants. Nous l'étudions selon la position et le débit de chaque site.",
      },
    ],
  },
  {
    slug: "liaison-radio-longue-distance",
    name: "Liaison radio & sans fil longue distance",
    shortName: "Liaison radio",
    kicker: "Interconnexion sans fil",
    headline: "Des ponts radio pour relier vos bâtiments sans câble ni tranchée",
    summary:
      "Nous installons des liaisons radio et des liaisons sans fil longue distance entre bâtiments, sites industriels, plantations, chantiers et agences : étude de visibilité, antennes directionnelles, alignement et sécurisation.",
    intro:
      "La liaison radio permet de relier deux sites distants de quelques centaines de mètres à plusieurs dizaines de kilomètres, là où tirer une fibre serait trop long ou trop coûteux. Elle repose sur des antennes directionnelles qui doivent se voir : nous vérifions la ligne de vue et le dégagement de la zone de Fresnel, choisissons la bande de fréquences (5 GHz, 60 GHz ou bandes sous licence) puis réalisons la pose, l'alignement et la sécurisation de la liaison.",
    metaTitle: "Pont Radio & Liaison Sans Fil Longue Distance Abidjan",
    metaDescription:
      "Installation pont radio et liaison sans fil longue distance en Côte d'Ivoire. Reliez bâtiments, sites industriels et agences sans câble. Étude de visibilité gratuite.",
    keywords:
      "liaison radio, liaison sans fil longue distance, pont radio Abidjan, faisceau hertzien entreprise, liaison wifi longue distance Côte d'Ivoire, point à multipoint",
    actions: [
      "Étude de visibilité et de la zone de Fresnel entre les sites",
      "Choix des fréquences et des antennes selon la distance et le débit",
      "Pose des mâts, supports et protections contre la foudre",
      "Alignement des antennes et optimisation du signal",
      "Chiffrement de la liaison et administration à distance",
      "Liaisons point à point et point à multipoint",
    ],
    benefits: [
      "Une mise en service rapide, sans travaux de génie civil",
      "Des débits élevés sur de longues distances",
      "Aucun abonnement opérateur pour la liaison elle-même",
      "Une solution idéale pour les sites industriels, agricoles et miniers",
    ],
    faq: [
      {
        question: "Faut-il que les deux sites se voient ?",
        answer:
          "Oui, les antennes doivent être en ligne de vue, sans obstacle majeur (bâtiments, relief, végétation dense). Si ce n'est pas le cas, un relais intermédiaire ou un mât plus haut permet souvent de contourner l'obstacle.",
      },
      {
        question: "La pluie perturbe-t-elle une liaison radio ?",
        answer:
          "Les fortes pluies peuvent atténuer les fréquences les plus élevées. Nous dimensionnons la liaison avec une marge suffisante et choisissons la bande adaptée à la distance pour garantir la disponibilité.",
      },
      {
        question: "Une liaison radio est-elle sécurisée ?",
        answer:
          "Oui. Les antennes directionnelles limitent la diffusion du signal et la liaison est chiffrée. Seuls les équipements appairés peuvent communiquer entre eux.",
      },
    ],
  },
  {
    slug: "interconnexion-agences",
    name: "Interconnexion d'agences",
    shortName: "Interconnexion d'agences",
    kicker: "Interconnexion de sites",
    headline: "Toutes vos agences connectées au siège, en toute sécurité",
    summary:
      "Banques, microfinances, assurances, distribution, santé : nous interconnectons vos agences avec votre siège pour partager les applications métiers, la téléphonie et la vidéosurveillance, partout en Côte d'Ivoire.",
    intro:
      "Une agence déconnectée du siège, c'est une caisse qui ne peut plus encaisser, un logiciel métier inaccessible ou des clients qui attendent. Nous concevons un réseau qui relie chaque agence à votre siège d'Abidjan avec le bon niveau de débit, de sécurité et de redondance, et un modèle standardisé qui permet d'ouvrir une nouvelle agence rapidement.",
    metaTitle: "Interconnexion Agences Côte d'Ivoire - Banques & Entreprises",
    metaDescription:
      "Interconnexion d'agences en Côte d'Ivoire : VPN, liaisons dédiées, double accès Internet, Starlink de secours. Banques, microfinances et distribution. Devis gratuit.",
    keywords:
      "interconnexion agences, interconnexion agences bancaires, réseau agences Côte d'Ivoire, connexion agences siège, réseau microfinance",
    actions: [
      "Audit des agences : accès disponibles, applications, nombre de postes",
      "Modèle d'agence standardisé : routeur, pare-feu, switch, Wi-Fi",
      "Liaison principale et liaison de secours pour chaque agence",
      "Accès sécurisé aux applications du siège et à la téléphonie IP",
      "Centralisation de la vidéosurveillance des agences",
      "Supervision centralisée de toutes les agences",
    ],
    benefits: [
      "Des agences qui restent opérationnelles même en cas de panne d'un opérateur",
      "Une ouverture de nouvelle agence rapide et maîtrisée",
      "Une visibilité en temps réel sur l'état de tout le réseau",
    ],
    faq: [
      {
        question: "Nos agences sont dans des zones mal desservies, est-ce possible ?",
        answer:
          "Oui. Nous combinons les solutions disponibles localement : fibre, 4G/5G, liaison radio ou Starlink pour les zones isolées, avec basculement automatique entre elles.",
      },
      {
        question: "Comment sécurisez-vous les échanges entre agences et siège ?",
        answer:
          "Les échanges passent par des tunnels chiffrés, les flux sont filtrés par des pare-feu et chaque agence n'accède qu'aux ressources dont elle a besoin.",
      },
      {
        question: "Pouvez-vous intervenir dans nos agences en région ?",
        answer:
          "Oui, nous intervenons partout en Côte d'Ivoire pour l'installation, et la majorité des interventions de maintenance se fait ensuite à distance.",
      },
    ],
  },
  {
    slug: "reseau-multi-sites",
    name: "Réseau multi-sites",
    shortName: "Réseau multi-sites",
    kicker: "Interconnexion de sites",
    headline: "Une architecture réseau unifiée pour tous vos sites",
    summary:
      "Nous concevons des réseaux multi-sites et inter-sites pilotés de façon centralisée : SD-WAN, VPN maillés, liaisons dédiées, adressage unifié et politique de sécurité commune à tous vos sites.",
    intro:
      "Quand une entreprise grandit, chaque nouveau site ajouté au cas par cas rend le réseau plus complexe et plus fragile. Une architecture multi-sites pensée dès le départ répartit les flux intelligemment entre les liaisons, applique les mêmes règles de sécurité partout et s'administre depuis une console unique. Nous concevons cette architecture et la déployons progressivement, sans interrompre votre activité.",
    metaTitle: "Réseau Multi-Sites Côte d'Ivoire - SD-WAN & VPN Entreprise",
    metaDescription:
      "Réseau multi-sites et inter-sites en Côte d'Ivoire : SD-WAN, VPN maillé, liaisons dédiées, supervision centralisée. Architecture réseau entreprise à Abidjan.",
    keywords:
      "réseau multi-sites, réseau inter-sites, SD-WAN Côte d'Ivoire, architecture réseau multi-sites, WAN entreprise Abidjan",
    actions: [
      "Audit de l'existant et cartographie des flux entre sites",
      "Architecture WAN : étoile, maillée ou hybride",
      "Solutions SD-WAN pour répartir le trafic sur plusieurs liaisons",
      "Plan d'adressage et routage unifiés",
      "Politique de sécurité commune et pare-feu centralisés",
      "Supervision et administration depuis une console unique",
    ],
    benefits: [
      "Un réseau plus simple à administrer, quel que soit le nombre de sites",
      "Des applications critiques prioritaires sur les meilleures liaisons",
      "Une sécurité homogène sur l'ensemble des sites",
      "Une architecture prête pour vos futures implantations",
    ],
    faq: [
      {
        question: "Qu'est-ce que le SD-WAN ?",
        answer:
          "Le SD-WAN est une technologie qui pilote plusieurs liaisons (fibre, 4G/5G, satellite) de façon centralisée et oriente chaque application vers la liaison la plus adaptée, en basculant automatiquement en cas de dégradation.",
      },
      {
        question: "Faut-il remplacer tout notre matériel ?",
        answer:
          "Pas nécessairement. Nous partons de l'existant, réutilisons ce qui peut l'être et planifions le renouvellement progressif des équipements obsolètes.",
      },
      {
        question: "Combien de sites pouvez-vous interconnecter ?",
        answer:
          "Nos architectures s'adaptent aussi bien à deux sites qu'à plusieurs dizaines d'agences réparties dans le pays.",
      },
    ],
  },
  {
    slug: "starlink-entreprise",
    name: "Starlink entreprise en Côte d'Ivoire",
    shortName: "Starlink entreprise",
    kicker: "Connectivité satellite",
    headline: "Internet haut débit par satellite pour vos sites isolés et votre secours",
    summary:
      "Voomnet Technology installe et intègre Starlink pour les entreprises en Côte d'Ivoire : connexion des sites isolés, des chantiers et des agences en zone rurale, ou liaison de secours pour vos sites principaux.",
    intro:
      "Starlink s'appuie sur une constellation de satellites en orbite basse, qui offre une latence bien plus faible que le satellite géostationnaire classique et des débits compatibles avec la visioconférence et les applications cloud. Pour une entreprise, ce n'est pas qu'un kit à poser : nous étudions l'emplacement de l'antenne, réalisons une installation durable, l'intégrons à votre pare-feu et à votre VPN site à site, et la configurons en accès principal ou en secours automatique.",
    metaTitle: "Starlink Entreprise Côte d'Ivoire - Installation & Internet",
    metaDescription:
      "Installation Starlink entreprise en Côte d'Ivoire : Internet satellite haut débit, intégration réseau et VPN, sites isolés et liaison de secours. Pose professionnelle.",
    keywords:
      "Starlink entreprise Côte d'Ivoire, Starlink Abidjan, installation Starlink entreprise, internet satellite entreprise, connexion site isolé",
    actions: [
      "Étude de l'emplacement et du dégagement de ciel pour l'antenne",
      "Fourniture du kit Starlink via notre partenaire starlinkci.ci",
      "Pose sur mât ou support durable, câblage et protection",
      "Intégration au pare-feu, au réseau local et au VPN site à site",
      "Configuration en accès principal ou en secours automatique",
      "Supervision et assistance",
    ],
    benefits: [
      "Une connexion haut débit là où la fibre n'arrive pas",
      "Une continuité d'activité en cas de panne de l'opérateur principal",
      "Une mise en service rapide pour les chantiers et sites temporaires",
    ],
    faq: [
      {
        question: "Starlink convient-il comme connexion principale ?",
        answer:
          "Pour les sites isolés, oui : c'est souvent la meilleure option disponible. Dans les zones couvertes par la fibre, Starlink est particulièrement intéressant comme liaison de secours, sur un réseau totalement indépendant des opérateurs terrestres.",
      },
      {
        question: "Peut-on relier un site Starlink au siège par VPN ?",
        answer:
          "Oui. Nous intégrons Starlink derrière votre pare-feu et établissons un VPN site à site vers le siège, comme pour n'importe quel autre accès Internet.",
      },
      {
        question: "Où se procurer le matériel Starlink ?",
        answer:
          "Nous fournissons le kit via notre partenaire starlinkci.ci et prenons en charge l'installation et l'intégration à votre réseau d'entreprise.",
      },
    ],
  },
];

export const INTERCONNEXION_SERVICE_BY_SLUG = Object.fromEntries(
  INTERCONNEXION_SERVICES.map((s) => [s.slug, s]),
);

export const INTERCONNEXION_FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce que l'interconnexion de sites ?",
    answer:
      "L'interconnexion de sites consiste à relier les réseaux de plusieurs implantations d'une entreprise (siège, agences, entrepôts, usines) pour qu'elles partagent applications, fichiers, téléphonie et accès Internet comme un seul réseau.",
  },
  {
    question: "Quelle solution d'interconnexion choisir ?",
    answer:
      "Cela dépend de la distance, des volumes échangés et des accès disponibles. Le VPN site à site convient à la plupart des agences, la liaison point à point ou radio aux sites proches qui échangent beaucoup, et Starlink aux sites isolés ou en secours. Nous combinons souvent plusieurs solutions.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous interconnectons des sites dans toute la Côte d'Ivoire, en ville comme en zone rurale.",
  },
  {
    question: "Comment garantir la continuité entre les sites ?",
    answer:
      "En doublant les liaisons (opérateurs différents, radio, 4G/5G ou Starlink) avec un basculement automatique, et en supervisant en permanence l'état de chaque lien.",
  },
];
