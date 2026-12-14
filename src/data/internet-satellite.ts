import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const SATELLITE_SERVICES: NetworkService[] = [
  {
    slug: "internet-satellite-vsat",
    name: "Internet par satellite VSAT",
    shortName: "VSAT entreprise",
    kicker: "Internet satellite",
    headline: "Une connexion Internet VSAT fiable pour vos sites hors couverture fibre",
    summary:
      "Voomnet Technology installe des solutions Internet par satellite VSAT pour les entreprises, mines, plantations et sites industriels en Côte d'Ivoire, là où la fibre et la 4G ne sont pas disponibles.",
    intro:
      "Le VSAT (Very Small Aperture Terminal) utilise un satellite géostationnaire pour fournir un accès Internet bidirectionnel. C'est la solution de référence pour connecter les sites éloignés des réseaux terrestres : mines, plantations, chantiers pétroliers, bases vie, usines en zone industrielle et agences en zone rurale. Nous dimensionnons la bande passante selon vos usages (e-mail, ERP, vidéoconférence), installons l'antenne et le modem, et intégrons la liaison à votre réseau d'entreprise avec pare-feu, VPN et supervision.",
    metaTitle: "Internet Satellite VSAT Abidjan - Connexion Sites Isolés Côte d'Ivoire",
    metaDescription:
      "Installation Internet satellite VSAT en Côte d'Ivoire : connexion haut débit pour mines, plantations, chantiers et sites isolés. Antenne, modem et intégration réseau. Devis gratuit.",
    keywords:
      "internet satellite VSAT, VSAT entreprise Côte d'Ivoire, VSAT Abidjan, internet satellite site isolé, connexion satellite mine plantation",
    actions: [
      "Étude de faisabilité : couverture satellite, contraintes du site et besoins en bande passante",
      "Choix de l'opérateur satellite et du forfait adapté à vos usages",
      "Fourniture et installation de l'antenne parabolique et du modem VSAT",
      "Pointage précis de l'antenne et tests de liaison",
      "Intégration au réseau local : pare-feu, VPN site à site, routage et QoS",
      "Supervision de la liaison et support technique continu",
    ],
    benefits: [
      "Une couverture Internet partout en Côte d'Ivoire, même sans fibre ni 4G",
      "Des débits garantis par contrat, indépendants des infrastructures terrestres",
      "Une intégration complète à votre réseau d'entreprise (VPN, pare-feu, supervision)",
      "Un déploiement rapide, sans attendre le passage de câbles ou d'antennes relais",
      "Une solution fiable même en cas de coupure des réseaux terrestres",
      "Un support technique continu avec supervision proactive de la liaison",
    ],
    faq: [
      {
        question: "Quelle est la différence entre le VSAT et Starlink ?",
        answer:
          "Le VSAT utilise des satellites géostationnaires à 36 000 km d'altitude avec une latence plus élevée (environ 600 ms aller-retour), mais offre des débits garantis par contrat et une grande fiabilité. Starlink utilise des satellites en orbite basse avec une latence plus faible (environ 40 ms), mais ses débits varient selon la charge du réseau. Le VSAT est souvent préféré pour les usages critiques industriels.",
      },
      {
        question: "Quels débits peut-on obtenir avec le VSAT ?",
        answer:
          "Les débits VSAT vont de 2 Mb/s à plus de 50 Mb/s en téléchargement selon le forfait. Pour un bureau de 10 à 20 personnes avec e-mail et ERP, 5 à 10 Mb/s suffisent. Pour la visioconférence régulière, nous recommandons au moins 15 Mb/s.",
      },
      {
        question: "Le VSAT fonctionne-t-il pendant la saison des pluies ?",
        answer:
          "Les fortes pluies tropicales peuvent réduire temporairement le signal (phénomène d'atténuation par la pluie). Nous dimensionnons l'antenne et la puissance pour minimiser cet impact. Sur l'année, la disponibilité dépasse généralement 99,5 %.",
      },
      {
        question: "Peut-on combiner le VSAT avec un autre accès Internet ?",
        answer:
          "Oui. Nous configurons un basculement automatique entre le VSAT et un accès 4G ou fibre quand il est disponible, pour optimiser les coûts et garantir la continuité de service.",
      },
      {
        question: "Le VSAT convient-il pour la téléphonie IP ?",
        answer:
          "Oui, avec une configuration QoS adaptée qui priorise les flux voix. La latence plus élevée du VSAT géostationnaire est perceptible mais reste acceptable pour les appels professionnels. Pour les visioconférences intensives, Starlink peut être préférable.",
      },
      {
        question: "Quel opérateur VSAT utilisez-vous en Côte d'Ivoire ?",
        answer:
          "Nous travaillons avec plusieurs opérateurs satellite présents en Côte d'Ivoire pour proposer la meilleure couverture et le meilleur rapport qualité-prix selon la localisation de votre site. Le choix est fait après l'étude de faisabilité.",
      },
      {
        question: "Le VSAT nécessite-t-il un groupe électrogène sur un site isolé ?",
        answer:
          "Le VSAT consomme plus qu'un kit Starlink. Sur un site sans réseau électrique fiable, nous recommandons un groupe électrogène ou un système solaire dimensionné pour alimenter l'antenne, le modem et les équipements réseau en continu.",
      },
    ],
  },
  {
    slug: "starlink-entreprise",
    name: "Starlink entreprise en Côte d'Ivoire",
    shortName: "Starlink entreprise",
    kicker: "Internet satellite",
    headline: "Starlink pour les entreprises : Internet haut débit par satellite en orbite basse",
    summary:
      "Voomnet Technology installe et intègre Starlink pour les entreprises en Côte d'Ivoire : connexion haut débit des sites isolés, chantiers et agences rurales, ou liaison de secours pour vos sites principaux.",
    intro:
      "Starlink s'appuie sur une constellation de satellites en orbite basse (550 km), offrant une latence bien plus faible que le satellite géostationnaire classique et des débits compatibles avec la visioconférence, le cloud et les applications métiers. Pour une entreprise, ce n'est pas qu'un kit à poser : nous étudions l'emplacement optimal de l'antenne, réalisons une installation durable et sécurisée, l'intégrons à votre pare-feu et à votre VPN site à site, et la configurons en accès principal ou en secours automatique de votre connexion fibre ou 4G.",
    metaTitle: "Starlink Abidjan & Côte d'Ivoire : kit en stock, installation, abonnement",
    metaDescription:
      "Installation Starlink entreprise à Abidjan et en Côte d'Ivoire : Internet satellite haut débit, faible latence, intégration réseau et VPN. Sites isolés et liaison de secours. Devis gratuit.",
    keywords:
      "Starlink entreprise, Starlink Côte d'Ivoire, Starlink Abidjan, installation Starlink entreprise, internet satellite haut débit, Starlink professionnel",
    actions: [
      "Fourniture du kit Starlink via notre partenaire starlinkci.ci",
      "Étude du meilleur emplacement : vue dégagée du ciel, fixation sécurisée",
      "Installation durable de l'antenne : mât, support mural ou toiture",
      "Intégration au réseau d'entreprise : pare-feu, routeur, VLAN",
      "Configuration en accès principal ou en liaison de secours avec basculement automatique",
      "VPN site à site vers le siège ou les autres agences",
      "Supervision de la qualité de la liaison et alertes en cas de dégradation",
    ],
    benefits: [
      "Une latence faible (~40 ms), compatible avec la visioconférence et le cloud",
      "Des débits élevés (50 à 200 Mb/s) sans infrastructure terrestre",
      "Un déploiement en quelques heures sur n'importe quel site",
      "Une liaison totalement indépendante des opérateurs terrestres ivoiriens",
      "Un coût mensuel prévisible, sans engagement de durée longue",
      "Un kit en stock à Abidjan avec installation sous 48h",
    ],
    faq: [
      {
        question: "Starlink convient-il comme connexion principale d'entreprise ?",
        answer:
          "Pour les sites isolés (plantations, mines, chantiers), oui : c'est souvent la meilleure option disponible avec des débits élevés et une faible latence. Dans les zones couvertes par la fibre, Starlink est particulièrement intéressant comme liaison de secours, totalement indépendante des opérateurs terrestres.",
      },
      {
        question: "Peut-on relier un site Starlink au siège par VPN ?",
        answer:
          "Oui. Nous intégrons Starlink derrière votre pare-feu et établissons un VPN site à site IPsec ou WireGuard vers le siège, comme pour n'importe quel autre accès Internet. Vos collaborateurs accèdent aux serveurs et applications du siège de façon transparente.",
      },
      {
        question: "Où se procurer le matériel Starlink en Côte d'Ivoire ?",
        answer:
          "Nous fournissons le kit (antenne + routeur) via notre partenaire starlinkci.ci et prenons en charge l'installation professionnelle et l'intégration à votre réseau d'entreprise. Vous n'avez pas à vous occuper de la commande.",
      },
      {
        question: "Starlink fonctionne-t-il pendant les saisons de pluie en Côte d'Ivoire ?",
        answer:
          "Oui. Les pluies fortes peuvent réduire légèrement le débit pendant quelques minutes, mais l'orbite basse de Starlink le rend moins sensible aux intempéries que le VSAT géostationnaire. Sur l'année, la disponibilité est excellente.",
      },
      {
        question: "Peut-on utiliser Starlink sur un chantier temporaire ?",
        answer:
          "Oui. Le kit Starlink est transportable et peut être installé sur un mât temporaire. Nous le configurons avec un pare-feu et un switch pour créer un réseau complet de chantier en quelques heures, que vous déplacerez d'un site à l'autre.",
      },
      {
        question: "Starlink est-il disponible à Abidjan et dans toute la Côte d'Ivoire ?",
        answer:
          "Oui. Starlink couvre l'ensemble de la Côte d'Ivoire, y compris Abidjan, les villes secondaires et les zones rurales. Nous avons le kit en stock et assurons l'installation professionnelle sur tout le territoire.",
      },
      {
        question: "Quel est le prix de l'abonnement Starlink entreprise en Côte d'Ivoire ?",
        answer:
          "L'abonnement Starlink standard est accessible à partir d'environ 30 000 FCFA par mois, sans engagement longue durée. Le forfait entreprise avec IP fixe et support prioritaire est disponible à un tarif supérieur. Contactez-nous pour un devis adapté à vos besoins.",
      },
    ],
  },
  {
    slug: "internet-satellite-chantier",
    name: "Internet satellite pour chantier & site temporaire",
    shortName: "Internet chantier",
    kicker: "Internet satellite",
    headline: "Connectez vos chantiers et bases vie en quelques heures",
    summary:
      "Nous déployons des solutions Internet satellite temporaires pour les chantiers BTP, bases vie, événements et sites de prospection en Côte d'Ivoire : Starlink ou VSAT, avec réseau Wi-Fi, pare-feu et VPN inclus.",
    intro:
      "Un chantier de construction, une base vie minière, un site de prospection pétrolière ou un événement temporaire a besoin d'Internet dès le premier jour, souvent dans une zone sans fibre ni 4G. Nous déployons une solution satellite clé en main qui comprend la connexion (Starlink ou VSAT selon la durée et les besoins), un réseau Wi-Fi couvrant le site, un pare-feu pour sécuriser les accès, et un VPN pour relier le chantier au siège. L'ensemble est transportable et redéployable sur votre prochain chantier.",
    metaTitle: "Internet Chantier Abidjan - Satellite BTP & Base Vie Côte d'Ivoire",
    metaDescription:
      "Internet satellite pour chantier BTP et base vie en Côte d'Ivoire : Starlink ou VSAT, Wi-Fi de chantier, pare-feu et VPN. Déploiement rapide à Abidjan et partout en CI.",
    keywords:
      "internet chantier, internet satellite chantier, Wi-Fi chantier BTP, internet base vie, connexion chantier Côte d'Ivoire, internet temporaire Abidjan",
    actions: [
      "Évaluation des besoins : nombre d'utilisateurs, durée du chantier, usages (ERP, plans, visio)",
      "Choix de la technologie : Starlink pour les chantiers mobiles, VSAT pour les sites de longue durée",
      "Installation de l'antenne satellite sur mât ou support transportable",
      "Déploiement du réseau Wi-Fi de chantier : bornes durcies, couverture des bureaux et de la base vie",
      "Pare-feu, VPN vers le siège et accès séparé pour les sous-traitants",
      "Démontage et redéploiement sur le chantier suivant",
    ],
    benefits: [
      "Internet disponible dès le premier jour sur le chantier",
      "Une solution transportable, réutilisable d'un site à l'autre",
      "Un réseau sécurisé avec séparation des accès (équipe interne / sous-traitants)",
      "Un VPN vers le siège pour accéder aux plans, à l'ERP et aux e-mails",
      "Un interlocuteur unique pour la connexion, le réseau et la sécurité",
      "Une possibilité d'ajouter vidéosurveillance et téléphonie IP sur le même réseau",
    ],
    faq: [
      {
        question: "En combien de temps peut-on connecter un chantier ?",
        answer:
          "Avec Starlink, le chantier peut être connecté en quelques heures, le temps d'installer l'antenne, le réseau Wi-Fi et le pare-feu. Pour une solution VSAT, comptez 1 à 3 jours selon la disponibilité de l'opérateur satellite.",
      },
      {
        question: "Le matériel peut-il être déplacé d'un chantier à l'autre ?",
        answer:
          "Oui. Nous concevons l'installation pour être transportable : antenne sur mât démontable, bornes Wi-Fi outdoor et coffret réseau pré-câblé. Le redéploiement sur un nouveau site prend quelques heures.",
      },
      {
        question: "Comment séparer les accès entre l'équipe et les sous-traitants ?",
        answer:
          "Nous créons des réseaux Wi-Fi distincts avec des VLAN séparés : un réseau interne relié au VPN du siège pour vos équipes, et un réseau invités avec un accès Internet limité pour les sous-traitants et visiteurs.",
      },
      {
        question: "Quelle couverture Wi-Fi peut-on obtenir sur un chantier ?",
        answer:
          "Avec des bornes Wi-Fi outdoor industrielles, nous couvrons facilement les bureaux de chantier, la base vie et les zones de travail principales. Pour les grands sites, nous ajoutons des bornes relais ou des ponts radio.",
      },
      {
        question: "Le coût est-il adapté à un chantier de quelques mois ?",
        answer:
          "Oui. Avec Starlink, l'abonnement est mensuel sans engagement de longue durée. Le matériel réseau (bornes, pare-feu, switch) est réutilisable sur vos prochains chantiers, ce qui amortit l'investissement.",
      },
      {
        question: "Installez-vous Internet sur les chantiers BTP à Abidjan et en Côte d'Ivoire ?",
        answer:
          "Oui. Nous intervenons sur les chantiers de construction, routes, ponts et infrastructures dans tout le pays. L'installation est rapide et le matériel conçu pour résister aux conditions de chantier (poussière, vibrations, intempéries).",
      },
      {
        question: "Peut-on installer la vidéosurveillance sur un chantier connecté par satellite ?",
        answer:
          "Oui. Une fois le réseau Wi-Fi de chantier déployé, nous pouvons y ajouter des caméras IP pour surveiller le matériel, les accès et l'avancement des travaux, avec un accès à distance pour le directeur de chantier.",
      },
    ],
  },
  {
    slug: "liaison-satellite-secours",
    name: "Liaison satellite de secours",
    shortName: "Backup satellite",
    kicker: "Internet satellite",
    headline: "Un accès Internet satellite en secours pour une continuité garantie",
    summary:
      "Nous installons des liaisons Internet satellite (Starlink ou VSAT) en backup de votre connexion fibre ou 4G, avec basculement automatique : votre activité ne s'arrête jamais, même en cas de coupure réseau.",
    intro:
      "En Côte d'Ivoire, les coupures de fibre (travaux de voirie, vol de câble, panne opérateur) et les pannes 4G sont fréquentes. Pour les entreprises dont l'activité dépend d'Internet — banques, assurances, hôtels, cliniques, call centers, e-commerce — une liaison satellite de secours garantit la continuité. Nous installons une antenne Starlink ou VSAT en complément de votre connexion principale, avec un basculement automatique géré par votre routeur ou pare-feu : en cas de panne, le trafic bascule sur le satellite en quelques secondes, sans intervention humaine.",
    metaTitle: "Internet Satellite Secours Abidjan - Backup Fibre & 4G Côte d'Ivoire",
    metaDescription:
      "Liaison satellite de secours à Abidjan : Starlink ou VSAT en backup de votre fibre/4G. Basculement automatique, zéro coupure. Installation et intégration réseau en Côte d'Ivoire.",
    keywords:
      "liaison satellite secours, backup satellite, internet secours entreprise, continuité internet, Starlink secours, VSAT backup, liaison de secours Abidjan",
    actions: [
      "Audit de votre connexion actuelle et identification des risques de coupure",
      "Choix de la solution satellite de secours : Starlink (faible latence) ou VSAT (débit garanti)",
      "Installation de l'antenne satellite sur votre bâtiment",
      "Configuration du basculement automatique (failover) sur votre routeur ou pare-feu",
      "Tests de basculement et de retour sur la liaison principale",
      "Supervision des deux liaisons et alertes en cas de bascule",
    ],
    benefits: [
      "Zéro interruption d'activité, même en cas de coupure fibre ou 4G",
      "Un basculement automatique en quelques secondes, sans intervention humaine",
      "Une liaison totalement indépendante des opérateurs terrestres",
      "Une supervision en temps réel des deux connexions",
      "Un investissement rentable face au coût d'une journée sans Internet",
      "Un basculement testé et validé lors de l'installation pour garantir son bon fonctionnement",
    ],
    faq: [
      {
        question: "Le basculement sur le satellite est-il vraiment automatique ?",
        answer:
          "Oui. Le routeur ou pare-feu surveille en permanence la liaison principale. Dès qu'il détecte une panne (perte de paquets, latence anormale), il redirige le trafic vers la liaison satellite en quelques secondes. Le retour sur la liaison principale est tout aussi automatique.",
      },
      {
        question: "Combien coûte une liaison satellite de secours par mois ?",
        answer:
          "Avec Starlink, l'abonnement mensuel est accessible (à partir d'environ 30 000 FCFA/mois selon le forfait). Le VSAT est plus cher mais offre un débit garanti. Dans les deux cas, le coût est très inférieur à celui d'une journée sans Internet pour votre entreprise.",
      },
      {
        question: "Quels types d'entreprises ont besoin d'un backup satellite ?",
        answer:
          "Toute entreprise dont l'activité dépend d'Internet : banques et microfinances, cliniques, hôtels, call centers, boutiques e-commerce, agences de voyage, sites industriels avec ERP cloud. Si une coupure Internet bloque votre activité, un backup satellite est rentable.",
      },
      {
        question: "Peut-on utiliser la liaison satellite pour autre chose que le secours ?",
        answer:
          "Oui. Nous pouvons configurer un partage de charge (load balancing) qui utilise les deux liaisons en parallèle en fonctionnement normal, et concentre tout le trafic sur la liaison satellite en cas de panne de la liaison principale.",
      },
      {
        question: "La liaison satellite de secours fonctionne-t-elle avec notre VPN ?",
        answer:
          "Oui. Le VPN est configuré pour fonctionner sur les deux liaisons. En cas de basculement, le tunnel VPN se rétablit automatiquement via la liaison satellite, maintenant l'accès aux ressources du siège ou du cloud.",
      },
      {
        question: "Combien de temps dure le basculement vers la liaison satellite de secours ?",
        answer:
          "Le basculement prend généralement entre 5 et 30 secondes selon la configuration du pare-feu et le type de panne détecté. Les sessions en cours (e-mail, ERP) reprennent automatiquement sans intervention manuelle.",
      },
      {
        question: "Le backup satellite est-il rentable pour une PME à Abidjan ?",
        answer:
          "Oui. Avec Starlink, l'abonnement mensuel est modeste comparé au coût d'une journée sans Internet (perte de ventes, impossibilité de facturer, employés inactifs). Pour une PME dont l'activité dépend du réseau, le retour sur investissement est immédiat.",
      },
    ],
  },
  {
    slug: "internet-satellite-zone-rurale",
    name: "Internet satellite pour zone rurale & agricole",
    shortName: "Internet zone rurale",
    kicker: "Internet satellite",
    headline: "Connectez vos exploitations agricoles et sites ruraux à Internet",
    summary:
      "Nous apportons Internet par satellite aux exploitations agricoles, coopératives, sites industriels ruraux et villages en Côte d'Ivoire, avec un réseau Wi-Fi local et une intégration à vos outils métier.",
    intro:
      "En Côte d'Ivoire, de nombreuses exploitations de cacao, d'hévéa, de palmier à huile, de noix de cajou et de riz, ainsi que des coopératives agricoles, des sites miniers et des villages, n'ont pas accès à la fibre ni à une 4G fiable. Le satellite est la seule solution pour les connecter. Nous installons une antenne Starlink ou VSAT, déployons un réseau Wi-Fi local couvrant les bureaux, les magasins et les zones de pesée, et relions le site au siège par VPN. Vos équipes sur le terrain accèdent à l'ERP, aux e-mails et à la visioconférence comme s'ils étaient au bureau.",
    metaTitle: "Internet Satellite Zone Rurale Côte d'Ivoire - Agriculture & Coopératives",
    metaDescription:
      "Internet satellite pour exploitations agricoles et zones rurales en Côte d'Ivoire : Starlink ou VSAT, Wi-Fi local, VPN vers le siège. Cacao, hévéa, palmier, mines. Devis gratuit.",
    keywords:
      "internet satellite zone rurale, internet satellite agriculture, internet plantation Côte d'Ivoire, Wi-Fi exploitation agricole, Starlink zone rurale, internet coopérative agricole",
    actions: [
      "Visite du site et évaluation de la couverture satellite disponible",
      "Choix de la solution : Starlink pour la plupart des sites, VSAT pour les usages critiques",
      "Installation de l'antenne sur mât ou toiture avec alimentation solaire si nécessaire",
      "Déploiement du réseau Wi-Fi local : bureaux, magasins, zones de pesée et hangars",
      "Configuration du VPN vers le siège pour l'accès à l'ERP et aux outils métier",
      "Formation des utilisateurs sur le terrain",
      "Maintenance préventive et support technique à distance",
    ],
    benefits: [
      "Internet haut débit même dans les zones les plus reculées de Côte d'Ivoire",
      "Un accès aux outils métier (ERP, e-mail, visio) depuis le terrain",
      "Une traçabilité améliorée grâce à la connexion des balances et scanners",
      "Un Wi-Fi local qui couvre les bureaux, magasins et zones opérationnelles",
      "Une solution alimentable par panneau solaire pour les sites sans électricité fiable",
      "Une formation sur place pour que vos équipes terrain utilisent le réseau en autonomie",
    ],
    faq: [
      {
        question: "Starlink fonctionne-t-il en zone forestière ?",
        answer:
          "Starlink nécessite une vue dégagée du ciel. En zone forestière, nous installons l'antenne au-dessus de la canopée sur un mât ou sur le toit du bâtiment le plus haut. Une fois l'antenne bien positionnée, la connexion est stable.",
      },
      {
        question: "Que faire si le site n'a pas d'électricité fiable ?",
        answer:
          "Nous proposons une alimentation par panneaux solaires avec batteries pour l'antenne satellite et le réseau Wi-Fi. Le kit Starlink consomme environ 50 à 75 W, ce qui est facilement couvert par un petit système solaire.",
      },
      {
        question: "Peut-on connecter des balances et des scanners au réseau ?",
        answer:
          "Oui. Nous intégrons vos équipements de pesée, scanners de codes-barres et autres périphériques au réseau Wi-Fi local, avec une liaison VPN vers votre ERP au siège pour la saisie en temps réel des données de production.",
      },
      {
        question: "L'installation peut-elle résister aux conditions climatiques tropicales ?",
        answer:
          "Oui. L'antenne Starlink est conçue pour l'extérieur. Nous ajoutons une protection contre la foudre, un onduleur et des boîtiers étanches pour les équipements réseau. L'installation est pensée pour le climat ivoirien.",
      },
      {
        question: "Combien d'utilisateurs peuvent se connecter simultanément ?",
        answer:
          "Starlink supporte facilement 20 à 50 utilisateurs simultanés pour des usages professionnels (e-mail, ERP, navigation). Avec une bonne gestion de la bande passante (QoS), nous optimisons l'expérience pour tous les utilisateurs.",
      },
      {
        question: "Internet satellite est-il adapté aux plantations de cacao en Côte d'Ivoire ?",
        answer:
          "Oui. De nombreuses plantations et coopératives de cacao utilisent Starlink pour la traçabilité, la pesée connectée, l'accès à l'ERP et la communication avec le siège. L'antenne se monte sur le toit du magasin ou sur un mât au-dessus des arbres.",
      },
      {
        question: "Peut-on installer Internet satellite dans un village sans électricité en Côte d'Ivoire ?",
        answer:
          "Oui. Nous proposons des kits avec alimentation solaire autonome pour les sites sans réseau électrique. Le système solaire alimente l'antenne satellite, le routeur et les bornes Wi-Fi en continu, avec une autonomie de batterie pour la nuit.",
      },
    ],
  },
];

export const SATELLITE_SERVICE_BY_SLUG = Object.fromEntries(
  SATELLITE_SERVICES.map((s) => [s.slug, s]),
);

export const SATELLITE_FAQ: FaqEntry[] = [
  {
    question: "Quelle solution Internet satellite choisir pour mon entreprise en Côte d'Ivoire ?",
    answer:
      "Cela dépend de vos besoins. Starlink offre une faible latence et des débits élevés, idéal pour la visioconférence et le cloud. Le VSAT propose des débits garantis, adapté aux usages critiques industriels. Nous vous conseillons la meilleure option après une étude gratuite de votre site.",
  },
  {
    question: "L'Internet par satellite est-il fiable en Côte d'Ivoire ?",
    answer:
      "Oui. Les technologies actuelles (Starlink LEO et VSAT) offrent une disponibilité supérieure à 99 %. Les intempéries tropicales peuvent réduire brièvement le débit, mais l'impact est limité avec un équipement correctement dimensionné.",
  },
  {
    question: "Quel est le coût d'une installation Internet par satellite ?",
    answer:
      "Le coût varie selon la technologie et la complexité du site. Un kit Starlink avec installation professionnelle représente un investissement initial modéré et un abonnement mensuel accessible. Le VSAT est plus coûteux mais offre des garanties de service. Contactez-nous pour un devis gratuit adapté à votre situation.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire pour l'Internet satellite ?",
    answer:
      "Oui. Notre équipe est basée à Abidjan (Cocody Angré) et intervient dans toute la Côte d'Ivoire : Abidjan, Bouaké, Yamoussoukro, San-Pédro, Man, Korhogo, et toutes les zones rurales et industrielles du pays.",
  },
  {
    question: "Peut-on combiner Internet satellite et fibre ou 4G ?",
    answer:
      "Oui, c'est même recommandé quand c'est possible. Nous configurons un basculement automatique entre vos liaisons pour garantir une connexion permanente. En fonctionnement normal, le trafic passe par la liaison la moins chère.",
  },
  {
    question: "Comment obtenir un devis pour l'Internet par satellite ?",
    answer:
      "Contactez-nous par téléphone au +225 01 00 94 94 94 ou via le formulaire de contact. Après une étude de votre site (sur place ou sur plans), nous vous remettons un devis détaillé sous 48h ouvrées.",
  },
];
