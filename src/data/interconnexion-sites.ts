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
      "Un accès sécurisé aux logiciels métiers du siège depuis chaque agence",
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
      {
        question: "Un VPN site à site ralentit-il la connexion Internet ?",
        answer:
          "Le chiffrement ajoute une très faible surcharge. Sur une connexion fibre ou 4G correcte, l'impact sur les débits est négligeable pour les usages courants comme la messagerie, les applications métiers et la téléphonie IP.",
      },
      {
        question: "Peut-on ajouter un nouveau site au VPN sans interrompre les autres ?",
        answer:
          "Oui. L'ajout d'un nouveau tunnel VPN n'affecte pas les tunnels déjà en service. Nous configurons le nouveau site et il rejoint le réseau sans coupure pour les autres agences.",
      },
      {
        question: "Le VPN site à site est-il fiable avec les connexions Internet disponibles à Abidjan ?",
        answer:
          "Oui. Nous configurons un double accès Internet (deux opérateurs différents, 4G/5G ou Starlink) avec basculement automatique. Le tunnel VPN se rétablit en quelques secondes sur la liaison de secours, ce qui garantit la continuité même en cas de coupure d'un opérateur.",
      },
      {
        question: "Peut-on utiliser un VPN site à site pour la téléphonie IP entre agences ?",
        answer:
          "Oui. Le VPN transporte la téléphonie IP entre vos sites comme s'ils étaient sur le même réseau local. Nous configurons la qualité de service (QoS) pour prioriser les appels et éviter les coupures de voix.",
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
      "Une liaison privée dont le trafic ne transite pas par Internet",
      "Une installation sans abonnement mensuel pour un pont radio entre deux sites proches",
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
      {
        question: "La liaison point à point nécessite-t-elle des travaux de génie civil ?",
        answer:
          "Pas toujours. Un pont radio ne nécessite que l'installation d'antennes sur des supports existants ou des mâts. Seule la fibre privée peut impliquer des travaux de tranchée si aucun fourreau n'est disponible.",
      },
      {
        question: "Quel débit peut atteindre une liaison point à point ?",
        answer:
          "Avec un pont radio en 60 GHz, les débits atteignent plusieurs gigabits par seconde sur quelques centaines de mètres. En 5 GHz, comptez plusieurs centaines de mégabits sur des distances de quelques kilomètres. La fibre privée offre les débits les plus élevés.",
      },
      {
        question: "Une liaison point à point convient-elle pour relier deux bâtiments d'un campus à Abidjan ?",
        answer:
          "Oui, c'est un cas d'usage idéal. Un pont radio ou une fibre privée entre deux bâtiments d'un même campus offre un débit dédié et une latence très faible, sans abonnement opérateur récurrent.",
      },
      {
        question: "Quelle est la fiabilité d'une liaison point à point en Côte d'Ivoire ?",
        answer:
          "Avec un dimensionnement correct (marge de pluie, alignement précis des antennes), une liaison point à point atteint une disponibilité supérieure à 99,9 %. Nous la dimensionnons pour résister aux conditions climatiques locales, y compris les fortes pluies.",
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
      "Un déploiement en quelques jours, sans tranchée ni génie civil",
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
      {
        question: "Quel entretien nécessite une liaison radio ?",
        answer:
          "L'entretien est minimal : vérification périodique de l'alignement des antennes, contrôle des supports et des protections foudre. Nous intégrons ces vérifications dans nos contrats de maintenance.",
      },
      {
        question: "La végétation peut-elle gêner une liaison radio ?",
        answer:
          "Oui, les arbres en croissance peuvent obstruer la zone de Fresnel et dégrader le signal. Nous anticipons ce risque lors de l'étude de visibilité et prévoyons une hauteur de mât suffisante pour garantir la liaison dans le temps.",
      },
      {
        question: "Le pont radio est-il adapté aux plantations et sites miniers en Côte d'Ivoire ?",
        answer:
          "Oui. Le pont radio est la solution privilégiée pour les plantations (cacao, hévéa, palmier), les sites miniers et les chantiers isolés où le câble n'est pas envisageable. Nous installons des liaisons robustes avec protection contre la foudre.",
      },
      {
        question: "Faut-il un permis ou une autorisation pour installer un pont radio ?",
        answer:
          "Les bandes de fréquences libres (5 GHz, 60 GHz) ne nécessitent pas d'autorisation spécifique en Côte d'Ivoire pour un usage privé. Les bandes sous licence exigent une autorisation. Nous vous orientons vers la solution la plus adaptée.",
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
      "Un modèle standardisé qui réduit les coûts et les délais d'ouverture",
      "Une téléphonie unifiée entre toutes les agences sans surcoût d'appel",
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
      {
        question: "Comment centraliser la vidéosurveillance de toutes les agences ?",
        answer:
          "Nous configurons un flux vidéo compressé de chaque agence vers le siège via le VPN. Les images sont consultables depuis un enregistreur centralisé ou une application. Le débit nécessaire est dimensionné en fonction du nombre de caméras.",
      },
      {
        question: "Combien de temps faut-il pour ouvrir une nouvelle agence ?",
        answer:
          "Avec un modèle d'agence standardisé, l'installation réseau d'une nouvelle agence prend généralement quelques jours une fois l'accès Internet disponible. La configuration est préparée à l'avance et testée avant le déplacement.",
      },
      {
        question: "Comment gérer les agences avec une connexion Internet instable en zone rurale ?",
        answer:
          "Nous combinons plusieurs accès (fibre quand disponible, 4G/5G et Starlink) avec basculement automatique. L'agence reste connectée au siège même si l'un des accès tombe, ce qui garantit l'accès aux applications métiers.",
      },
      {
        question: "Pouvez-vous interconnecter un réseau de microfinance en Côte d'Ivoire ?",
        answer:
          "Oui. Nous avons l'expérience de l'interconnexion d'agences bancaires et de microfinance : accès sécurisé au système d'information central, centralisation de la vidéosurveillance, téléphonie IP unifiée et supervision de toutes les agences depuis le siège.",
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
      "Un tableau de bord unique pour visualiser l'état de tous vos sites en temps réel",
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
      {
        question: "Le SD-WAN fonctionne-t-il avec différents opérateurs sur chaque site ?",
        answer:
          "Oui, c'est même l'un de ses avantages. Le SD-WAN pilote n'importe quel type de liaison (fibre, 4G/5G, satellite, radio) quel que soit l'opérateur, et choisit le meilleur chemin pour chaque application en temps réel.",
      },
      {
        question: "Comment migrer progressivement vers une architecture multi-sites ?",
        answer:
          "Nous déployons site par site, en commençant par le siège, puis en intégrant chaque agence au rythme qui vous convient. Chaque étape est testée avant la suivante, sans interruption de vos services.",
      },
      {
        question: "Le SD-WAN est-il adapté aux entreprises de taille moyenne à Abidjan ?",
        answer:
          "Oui. Le SD-WAN n'est plus réservé aux grands groupes. Les solutions actuelles sont accessibles aux PME et permettent de piloter 3 à 20 sites depuis une console unique, avec une gestion intelligente des liaisons Internet disponibles.",
      },
      {
        question: "Comment superviser tous les sites depuis Abidjan ?",
        answer:
          "Nous déployons une console de supervision centralisée qui affiche en temps réel l'état de chaque site, chaque liaison et chaque équipement. Des alertes automatiques sont envoyées en cas de dégradation, ce qui permet d'intervenir avant que l'incident n'affecte vos utilisateurs.",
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
    metaTitle: "Starlink Abidjan & Côte d'Ivoire : kit en stock, installation, abonnement",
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
      "Un réseau totalement indépendant des infrastructures terrestres locales",
      "Un kit disponible en stock via notre partenaire, avec installation professionnelle incluse",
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
      {
        question: "Starlink fonctionne-t-il pendant les saisons de pluie ?",
        answer:
          "Des pluies très intenses peuvent réduire momentanément les débits, mais la connexion se rétablit dès que l'averse faiblit. La latence reste stable dans la plupart des conditions météo courantes en Côte d'Ivoire.",
      },
      {
        question: "Peut-on utiliser Starlink sur un chantier temporaire ?",
        answer:
          "Oui, c'est l'un des cas d'usage les plus fréquents. L'antenne se déplace facilement et ne nécessite ni câble enterré ni abonnement opérateur local. Nous installons un support transportable adapté aux conditions de chantier.",
      },
      {
        question: "Quel est le prix d'un kit Starlink en Côte d'Ivoire ?",
        answer:
          "Le prix du kit Starlink varie selon le modèle (résidentiel ou entreprise). Nous fournissons le kit via notre partenaire starlinkci.ci avec un tarif transparent incluant l'antenne, le routeur et les accessoires. Contactez-nous pour un devis adapté à votre besoin.",
      },
      {
        question: "Starlink peut-il remplacer la fibre optique pour une entreprise à Abidjan ?",
        answer:
          "Dans les zones couvertes par la fibre, Starlink est surtout recommandé comme liaison de secours. Dans les zones non desservies par la fibre (zone industrielle éloignée, chantier, site rural), Starlink offre une connexion haut débit immédiate et reste la meilleure option disponible.",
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
  {
    question: "Quel budget prévoir pour interconnecter deux sites à Abidjan ?",
    answer:
      "Le coût dépend de la distance, de la technologie retenue et du débit souhaité. Un VPN sur des accès Internet existants est la solution la plus économique. Nous établissons un devis gratuit après l'étude de vos besoins.",
  },
  {
    question: "Peut-on téléphoner entre sites sans surcoût ?",
    answer:
      "Oui. Grâce à la téléphonie IP sur le réseau interconnecté, les appels entre sites sont gratuits et la numérotation est unifiée, comme si tous vos collaborateurs étaient dans les mêmes locaux.",
  },
];
