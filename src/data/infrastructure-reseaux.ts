export type FaqEntry = { question: string; answer: string };

export type NetworkService = {
  slug: string;
  name: string;
  shortName: string;
  kicker: string;
  headline: string;
  summary: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  actions: string[];
  benefits: string[];
  faq: FaqEntry[];
};

export const NETWORK_SERVICES: NetworkService[] = [
  {
    slug: "installation-reseau-informatique",
    name: "Installation de réseau informatique",
    shortName: "Installation réseau",
    kicker: "Infrastructure & réseaux",
    headline: "Un réseau informatique d'entreprise conçu, installé et documenté de A à Z",
    summary:
      "Voomnet Technology réalise l'installation de réseaux informatiques clés en main pour les bureaux, commerces, entrepôts et sites industriels à Abidjan et partout en Côte d'Ivoire.",
    intro:
      "Une installation réseau réussie commence par une étude du site et des usages : nombre de postes, téléphonie IP, vidéosurveillance, Wi-Fi, besoins futurs. Nous dimensionnons ensuite le câblage, les équipements actifs et la baie, puis nous livrons un réseau testé, étiqueté et documenté, prêt à évoluer avec votre entreprise.",
    metaTitle: "Installation Réseau Informatique Abidjan | COTE Divoire",
    metaDescription:
      "Déploiement de réseaux Wi-Fi d'entreprise à Abidjan. Couverture Mesh sans faille pour bureaux, hôtels et zones industrielles en Côte d'Ivoire.",
    keywords:
      "installation réseau informatique, installation réseau informatique Abidjan, installation réseau entreprise Côte d'Ivoire, mise en place réseau bureau",
    actions: [
      "Visite technique et relevé des besoins (postes, imprimantes, caméras, téléphonie IP, Wi-Fi)",
      "Conception de l'architecture et plan d'implantation des prises et équipements",
      "Câblage structuré cuivre et fibre, pose des goulottes et chemins de câbles",
      "Fourniture et installation des switchs, routeurs, pare-feu et bornes Wi-Fi",
      "Installation et organisation de la baie informatique",
      "Configuration, tests de chaque lien et remise du dossier technique",
    ],
    benefits: [
      "Un interlocuteur unique du câblage à la mise en service",
      "Un réseau dimensionné pour vos usages actuels et votre croissance",
      "Une documentation complète : plans, repérage des prises, configurations",
      "Un démarrage sans coupure grâce à une bascule planifiée",
      "Une garantie sur la main-d'œuvre et les équipements fournis",
    ],
    faq: [
      {
        question: "Combien de temps dure l'installation d'un réseau informatique ?",
        answer:
          "Pour un bureau de 10 à 30 postes, comptez généralement quelques jours entre le câblage, l'installation des équipements et les tests. Le planning précis est fixé après la visite technique, selon la surface et l'accessibilité des locaux.",
      },
      {
        question: "Pouvez-vous intervenir dans des locaux déjà occupés ?",
        answer:
          "Oui. Nous organisons les travaux par zones ou en dehors des heures d'activité afin de limiter la gêne pour vos équipes et d'éviter toute coupure de service.",
      },
      {
        question: "Fournissez-vous le matériel réseau ?",
        answer:
          "Oui, nous fournissons et installons les switchs, routeurs, pare-feu, bornes Wi-Fi, baies et accessoires de câblage, en sélectionnant des équipements professionnels adaptés à votre budget.",
      },
      {
        question: "Proposez-vous un contrat de maintenance après l'installation ?",
        answer:
          "Oui. Nous proposons des contrats de maintenance préventive et curative incluant la supervision, les mises à jour et le dépannage, pour que votre réseau reste performant après la mise en service.",
      },
      {
        question: "Quel budget prévoir pour l'installation d'un réseau informatique à Abidjan ?",
        answer:
          "Le coût dépend de la surface, du nombre de postes, des équipements choisis et de la complexité du câblage. Nous réalisons une visite technique gratuite pour vous remettre un devis détaillé et transparent sous 48 heures.",
      },
      {
        question: "Installez-vous des réseaux dans les zones industrielles de Yopougon et Vridi ?",
        answer:
          "Oui. Nous intervenons dans toutes les zones industrielles d'Abidjan — Yopougon, Vridi, Zone 4, PK 24 — ainsi que dans les entrepôts, usines et ateliers. L'installation est adaptée aux contraintes de poussière, chaleur et distances propres à ces environnements.",
      },
      {
        question: "Peut-on intégrer la vidéosurveillance et la téléphonie IP dès l'installation réseau ?",
        answer:
          "Oui, c'est même recommandé. Nous dimensionnons le câblage, les switchs PoE et la bande passante pour supporter les caméras IP, les téléphones VoIP et les bornes Wi-Fi dès le départ, ce qui évite de devoir recâbler plus tard.",
      },
    ],
  },
  {
    slug: "reseau-lan",
    name: "Réseau LAN d'entreprise",
    shortName: "Réseau LAN",
    kicker: "Infrastructure & réseaux",
    headline: "Un réseau local rapide, segmenté et fiable pour vos équipes",
    summary:
      "Nous concevons et déployons des réseaux LAN d'entreprise performants : switchs administrables, VLAN, PoE, redondance et supervision, pour des échanges rapides et sécurisés entre vos postes, serveurs et équipements.",
    intro:
      "Le réseau local (LAN) relie l'ensemble de vos postes de travail, serveurs, imprimantes, téléphones IP et caméras. Un LAN mal conçu se traduit par des lenteurs, des coupures et des failles de sécurité. Nous construisons une architecture hiérarchisée et segmentée, capable d'absorber la croissance de votre activité.",
    metaTitle: "Configuration Réseau LAN pour entreprise / Abidjan",
    metaDescription:
      "Optimisez le réseau local  de votre société à Abidjan. Configuration de switchs, création de VLANs, routage et priorisation des flux pour entreprises",
    keywords:
      "réseau LAN, réseau LAN entreprise, réseau local Abidjan, switch administrable, VLAN entreprise Côte d'Ivoire",
    actions: [
      "Architecture LAN hiérarchisée (cœur, distribution, accès) adaptée à la taille du site",
      "Déploiement de switchs administrables et PoE pour téléphones IP, bornes Wi-Fi et caméras",
      "Segmentation en VLAN : utilisateurs, invités, VoIP, vidéosurveillance, serveurs",
      "Liens redondants et agrégation pour éviter les points de défaillance uniques",
      "Interconnexion des étages et bâtiments en fibre optique",
      "Supervision des ports, du trafic et des équipements",
    ],
    benefits: [
      "Des transferts rapides et une meilleure qualité des appels et visioconférences",
      "Une sécurité renforcée grâce à l'isolement des flux sensibles",
      "Des incidents localisés plus vite et un réseau plus simple à administrer",
      "Un réseau évolutif qui absorbe l'ajout de postes et d'équipements sans refonte",
      "Une administration centralisée de tous les ports et VLAN depuis une interface unique",
    ],
    faq: [
      {
        question: "Quelle est la différence entre un réseau LAN et un réseau WAN ?",
        answer:
          "Le LAN est le réseau local d'un site (bureaux, bâtiment). Le WAN relie plusieurs sites distants entre eux, par exemple votre siège d'Abidjan et vos agences en région, via des liaisons opérateur ou des VPN.",
      },
      {
        question: "Pourquoi segmenter son réseau en VLAN ?",
        answer:
          "Les VLAN séparent logiquement les flux (invités, téléphonie, caméras, serveurs). Une machine compromise ne voit pas tout le réseau, la qualité de la téléphonie est préservée et l'administration devient plus claire.",
      },
      {
        question: "Mon réseau actuel est lent : pouvez-vous l'auditer ?",
        answer:
          "Oui. Nous analysons le câblage, les switchs, la configuration et le trafic pour identifier les goulots d'étranglement, puis nous proposons un plan de correction chiffré.",
      },
      {
        question: "Combien de postes un réseau LAN peut-il supporter ?",
        answer:
          "Avec une architecture bien dimensionnée, un LAN d'entreprise peut gérer de quelques dizaines à plusieurs milliers de postes. La clé réside dans la segmentation en VLAN et le choix de switchs de cœur adaptés au trafic global.",
      },
      {
        question: "Le réseau LAN peut-il alimenter mes caméras et téléphones IP ?",
        answer:
          "Oui, grâce au PoE (Power over Ethernet). Les switchs PoE fournissent l'alimentation électrique par le câble réseau, ce qui simplifie l'installation des caméras, téléphones IP et bornes Wi-Fi sans prise électrique à proximité.",
      },
      {
        question: "Le réseau LAN fonctionne-t-il encore pendant les coupures d'électricité ?",
        answer:
          "Si vos switchs et routeurs sont protégés par un onduleur, le réseau local reste opérationnel pendant la coupure. Nous dimensionnons l'onduleur pour maintenir le LAN actif le temps du relais par un groupe électrogène ou le retour du courant.",
      },
      {
        question: "Pouvez-vous améliorer un réseau LAN existant sans tout refaire ?",
        answer:
          "Oui. Nous auditons votre réseau, identifions les points faibles (switchs non administrables, absence de VLAN, câblage saturé) et proposons des améliorations ciblées : remplacement de switchs, ajout de VLAN ou migration vers le Gigabit, sans interrompre votre activité.",
      },
    ],
  },
  {
    slug: "wifi-professionnel",
    name: "Réseau Wi-Fi professionnel",
    shortName: "Wi-Fi professionnel",
    kicker: "Wi-Fi entreprise",
    headline: "Un Wi-Fi d'entreprise stable, sécurisé et sans zone blanche",
    summary:
      "Voomnet Technology déploie des réseaux Wi-Fi professionnels pour les bureaux, hôtels, écoles, cliniques et entrepôts : étude de couverture, bornes gérées centralement, accès invités et sécurité WPA3.",
    intro:
      "Une box grand public ne suffit pas à couvrir une entreprise. Un Wi-Fi professionnel repose sur plusieurs bornes coordonnées, placées à partir d'une étude de couverture, alimentées en PoE et administrées depuis une console unique. Vos collaborateurs se déplacent sans coupure, vos visiteurs disposent d'un accès isolé et vous gardez le contrôle sur les usages.",
    metaTitle: "Déploiement de réseaux Wi-Fi d'entreprise à Abidjan",
    metaDescription:
      "Équipez vos bureaux d'un réseau Wi-Fi d'entreprise rapide et stable à Abidjan. Déploiement de bornes Mesh sans zone d'ombre en Côte d'Ivoire.",
    keywords:
      "réseau Wi-Fi professionnel, Wi-Fi entreprise, Wi-Fi entreprise Abidjan, borne Wi-Fi professionnelle, Wi-Fi hôtel Côte d'Ivoire, portail captif",
    actions: [
      "Étude de couverture radio et plan de placement des bornes",
      "Installation de bornes Wi-Fi 6, 6E ou 7 alimentées en PoE",
      "Contrôle centralisé et roaming transparent entre les bornes",
      "Réseaux séparés collaborateurs / invités avec portail captif",
      "Sécurité WPA3, authentification 802.1X et filtrage",
      "Mesures après installation et ajustement des puissances et canaux",
    ],
    benefits: [
      "Une connexion stable dans tous vos espaces, y compris en forte densité",
      "Un accès invités isolé de votre réseau interne",
      "Une gestion simple depuis une console unique",
      "Une solution adaptée aux hôtels, restaurants, écoles et espaces de coworking",
      "Un roaming transparent : vos collaborateurs se déplacent sans coupure Wi-Fi",
    ],
    faq: [
      {
        question: "Combien de bornes Wi-Fi faut-il pour mes locaux ?",
        answer:
          "Cela dépend de la surface, des murs, du nombre d'utilisateurs simultanés et des usages. C'est précisément l'objet de l'étude de couverture : elle évite les zones blanches comme le surinvestissement.",
      },
      {
        question: "Peut-on proposer un Wi-Fi invités sans risque pour notre réseau ?",
        answer:
          "Oui. Le réseau invités est isolé dans un VLAN dédié avec un portail captif, une limitation de débit et une durée de connexion paramétrables. Les visiteurs n'accèdent jamais à vos postes ni à vos serveurs.",
      },
      {
        question: "Quelle différence entre Wi-Fi 6 et Wi-Fi 7 ?",
        answer:
          "Le Wi-Fi 6 gère déjà très bien les environnements denses. Le Wi-Fi 7 augmente encore les débits et réduit la latence. Nous vous conseillons la norme la plus pertinente selon vos usages et votre budget.",
      },
      {
        question: "Le Wi-Fi professionnel fonctionne-t-il en cas de coupure d'électricité ?",
        answer:
          "Si vos bornes et votre switch PoE sont raccordés à un onduleur ou à un groupe électrogène, le Wi-Fi reste disponible pendant la coupure. Nous dimensionnons l'autonomie selon la criticité de votre activité.",
      },
      {
        question: "Peut-on limiter les usages sur le Wi-Fi (streaming, réseaux sociaux) ?",
        answer:
          "Oui. Nous configurons des règles de filtrage et de limitation de bande passante par réseau ou par catégorie d'usage, afin de garantir la fluidité des applications métiers prioritaires.",
      },
      {
        question: "Le Wi-Fi professionnel est-il adapté aux hôtels et restaurants d'Abidjan ?",
        answer:
          "Oui. Nous déployons des réseaux Wi-Fi dans les hôtels, restaurants, cafés et espaces de coworking avec portail captif personnalisé, limitation de bande passante par client et séparation des réseaux personnel et invités.",
      },
      {
        question: "Quelle est la portée d'une borne Wi-Fi professionnelle ?",
        answer:
          "En intérieur, une borne Wi-Fi professionnelle couvre environ 20 à 30 mètres selon les murs et les obstacles. L'étude de couverture permet de placer le bon nombre de bornes pour éliminer les zones blanches dans vos locaux.",
      },
    ],
  },
  {
    slug: "cablage-informatique",
    name: "Câblage informatique & câblage structuré",
    shortName: "Câblage informatique",
    kicker: "Câblage réseau",
    headline: "Un câblage structuré propre, certifié et pensé pour durer",
    summary:
      "Nous réalisons le câblage informatique de vos bureaux et bâtiments : prises RJ45, chemins de câbles, brassage en baie, repérage et recette, dans le respect des normes de câblage structuré.",
    intro:
      "Le câblage est la fondation physique de votre réseau : il reste en place 15 à 20 ans alors que les équipements changent plusieurs fois. Un câblage structuré bien conçu évite les pannes intermittentes, facilite les déménagements de postes et supporte les débits de demain. Nous intervenons aussi bien en construction neuve qu'en rénovation ou remise en ordre d'un câblage existant.",
    metaTitle: "Câblage Informatique pour entreprise à Abidjan",
    metaDescription:
      "Spécialiste du câblage informatique à Abidjan. Tirage de câbles Cat6/SFTP, brassage certifié et installation de réseau filaire aux normes en Côte d'Ivoire.",
    keywords:
      "câblage informatique, câblage informatique Abidjan, câblage réseau, câblage structuré Côte d'Ivoire, prise RJ45, brassage baie",
    actions: [
      "Relevé des besoins et plan de câblage par bureau et par étage",
      "Pose de câbles cuivre Cat6 ou Cat6A et de liaisons fibre optique",
      "Installation des prises RJ45, goulottes, chemins de câbles et passages",
      "Raccordement sur panneaux de brassage en baie",
      "Repérage normalisé de chaque prise et de chaque port",
      "Recette et tests de chaque lien avec rapport remis au client",
      "Remise en ordre et rangement de baies existantes",
    ],
    benefits: [
      "Moins de pannes physiques et des débits garantis",
      "Des changements de postes réalisés en quelques minutes au brassage",
      "Un câblage prêt pour les futures évolutions du réseau",
      "Un rapport de recette et un plan de repérage remis à la fin du chantier",
      "Un câblage conforme aux normes internationales TIA/EIA pour une fiabilité maximale",
    ],
    faq: [
      {
        question: "Faut-il choisir du Cat6 ou du Cat6A ?",
        answer:
          "Le Cat6 suffit pour du 1 Gb/s jusqu'au poste. Le Cat6A supporte le 10 Gb/s sur 100 mètres et convient mieux aux bornes Wi-Fi récentes et aux installations conçues pour durer. Nous vous conseillons selon vos usages et votre budget.",
      },
      {
        question: "Pouvez-vous reprendre un câblage existant désorganisé ?",
        answer:
          "Oui. Nous identifions et testons les liens existants, remplaçons les câbles défectueux, réorganisons le brassage et étiquetons l'ensemble pour repartir sur une base saine.",
      },
      {
        question: "Les liens sont-ils testés après installation ?",
        answer:
          "Oui, chaque lien est testé à la fin du chantier et les résultats vous sont remis avec le plan de repérage des prises.",
      },
      {
        question: "Câblage cuivre ou fibre optique : lequel choisir pour mes bureaux ?",
        answer:
          "Le câble cuivre (Cat6/Cat6A) dessert chaque poste de travail sur des distances jusqu'à 100 mètres. La fibre optique relie les baies entre étages ou bâtiments. Dans la plupart des installations, les deux sont complémentaires.",
      },
      {
        question: "Intervenez-vous pendant les heures de bureau ?",
        answer:
          "Nous nous adaptons à vos contraintes. Pour les locaux occupés, nous planifions les travaux par zones ou en dehors des heures de bureau afin de ne pas perturber vos équipes.",
      },
      {
        question: "Quel type de goulotte utilisez-vous pour le câblage informatique ?",
        answer:
          "Nous utilisons des goulottes PVC ou aluminium de section adaptée au nombre de câbles, posées horizontalement le long des murs ou en chemin de câbles au plafond. Le choix dépend de l'esthétique souhaitée et du volume de câbles à passer.",
      },
      {
        question: "Combien de prises RJ45 prévoir par bureau à Abidjan ?",
        answer:
          "Nous recommandons au minimum deux prises RJ45 par poste de travail (une pour le PC, une pour le téléphone IP ou une réserve) plus des prises pour les imprimantes, bornes Wi-Fi et caméras. Le nombre exact est défini lors de la visite technique.",
      },
    ],
  },
  {
    slug: "cablage-reseau-cat6a",
    name: "Câblage réseau Cat6A",
    shortName: "Câblage Cat6A",
    kicker: "Câblage réseau",
    headline: "Le câblage cuivre Cat6A pour un réseau 10 Gb/s prêt pour l'avenir",
    summary:
      "Voomnet Technology installe du câblage réseau Cat6A blindé pour les entreprises, data centers et bâtiments neufs à Abidjan : jusqu'à 10 Gb/s sur 100 mètres, idéal pour le Wi-Fi récent et le PoE haute puissance.",
    intro:
      "La catégorie 6A (Classe EA) est aujourd'hui la référence pour un câblage cuivre durable. Avec une bande passante de 500 MHz, elle transporte le 10GBASE-T sur un lien complet de 100 mètres, résiste mieux aux perturbations électromagnétiques et dissipe mieux la chaleur des alimentations PoE. C'est le choix recommandé pour les bâtiments neufs, les salles serveurs et l'alimentation des bornes Wi-Fi 6E et 7.",
    metaTitle: "Câblage Cat6A 10 Gb/s Abidjan - Réseau Haut Débit Entreprise",
    metaDescription:
      "Câblage réseau Cat6A à Abidjan : 10 Gb/s sur 100 m, blindage F/UTP et S/FTP, PoE haute puissance. Installation certifiée en Côte d'Ivoire. Devis gratuit.",
    keywords:
      "câblage réseau Cat6A, câble Cat6A, câblage Cat6A Abidjan, câblage 10 Gigabit, câblage blindé Côte d'Ivoire",
    actions: [
      "Fourniture et pose de câble Cat6A blindé (F/UTP ou S/FTP)",
      "Prises RJ45 et panneaux de brassage Cat6A de même catégorie",
      "Respect des rayons de courbure, des longueurs et de la séparation avec les courants forts",
      "Mise à la terre et continuité du blindage",
      "Tests de chaque lien et rapport de recette",
      "Repérage normalisé et plan de câblage",
    ],
    benefits: [
      "Des débits jusqu'à 10 Gb/s sur chaque prise",
      "Une meilleure immunité aux perturbations électriques",
      "Un support optimal du PoE pour bornes Wi-Fi, caméras et téléphones IP",
      "Un investissement durable pour les 15 à 20 prochaines années",
      "Un câblage certifié avec rapport de test remis pour chaque lien",
    ],
    faq: [
      {
        question: "Le Cat6A est-il beaucoup plus cher que le Cat6 ?",
        answer:
          "Le câble et la connectique Cat6A coûtent plus cher et demandent plus de soin à la pose, mais la main-d'œuvre représente une grande partie du coût total. Sur la durée de vie du câblage, le surcoût reste modéré au regard des débits gagnés.",
      },
      {
        question: "Tous les composants doivent-ils être en Cat6A ?",
        answer:
          "Oui. Un lien n'atteint les performances Cat6A que si le câble, les prises, les panneaux et les cordons sont de la même catégorie et posés selon les règles de l'art.",
      },
      {
        question: "Le Cat6A remplace-t-il la fibre optique ?",
        answer:
          "Non, ils sont complémentaires. Le Cat6A dessert les postes et bornes sur 100 mètres maximum, la fibre relie les baies entre étages et bâtiments sur de plus longues distances.",
      },
      {
        question: "Le Cat6A est-il adapté aux environnements chauds et humides ?",
        answer:
          "Le câble Cat6A blindé résiste mieux aux perturbations et à la chaleur que le Cat6 non blindé. Pour les locaux non climatisés, les gaines techniques exposées ou les faux plafonds, le Cat6A offre une meilleure fiabilité dans le temps.",
      },
      {
        question: "Peut-on mélanger du Cat6 et du Cat6A dans une même installation ?",
        answer:
          "C'est techniquement possible, mais chaque lien n'atteindra que la performance de son composant le plus faible. Nous recommandons une catégorie homogène pour simplifier l'administration et préparer l'avenir.",
      },
      {
        question: "Le câblage Cat6A est-il recommandé pour un data center à Abidjan ?",
        answer:
          "Oui. Dans un data center ou une salle serveur, le Cat6A est le minimum recommandé : il supporte le 10 Gb/s nécessaire aux interconnexions entre serveurs et tolère mieux la chaleur générée par les alimentations PoE haute puissance.",
      },
      {
        question: "Quelle est la durée de vie d'un câblage Cat6A bien installé ?",
        answer:
          "Un câblage Cat6A posé dans les règles de l'art dure 15 à 20 ans. C'est un investissement pérenne qui accompagne plusieurs générations d'équipements réseau sans avoir à recâbler.",
      },
    ],
  },
  {
    slug: "fibre-optique",
    name: "Fibre optique d'entreprise",
    shortName: "Fibre optique",
    kicker: "Câblage réseau",
    headline: "Des liaisons fibre optique pour relier vos étages, bâtiments et sites",
    summary:
      "Nous installons des liaisons fibre optique multimode et monomode pour interconnecter vos baies, étages et bâtiments : tirage, soudure par fusion, tiroirs optiques et mesures de recette.",
    intro:
      "Au-delà de 100 mètres, ou dès qu'il faut relier deux bâtiments, la fibre optique s'impose. Elle offre des débits très élevés, n'est pas sensible aux perturbations électriques et isole galvaniquement les bâtiments, un atout face aux surtensions et à la foudre. Nous réalisons des rocades fibre entre étages, des liaisons inter-bâtiments sur campus, sites industriels et hôtels, ainsi que le raccordement de vos baies.",
    metaTitle: "Fibre Optique Entreprise Abidjan - Soudure & Installation",
    metaDescription:
      "Installation fibre optique entreprise à Abidjan : rocades inter-étages, liaisons inter-bâtiments, soudure par fusion, tiroirs optiques. Mesures de recette incluses.",
    keywords:
      "fibre optique, fibre optique entreprise Abidjan, installation fibre optique Côte d'Ivoire, soudure fibre optique, liaison inter-bâtiments",
    actions: [
      "Étude des distances et choix multimode (OM3, OM4) ou monomode (OS2)",
      "Tirage en chemins de câbles, fourreaux ou en aérien selon le site",
      "Soudure par fusion des connecteurs",
      "Installation de tiroirs optiques et jarretières en baie",
      "Mesures de recette par photométrie et réflectométrie",
      "Intégration avec les switchs et modules SFP",
    ],
    benefits: [
      "Des débits élevés et évolutifs sur de longues distances",
      "Une insensibilité aux perturbations électriques",
      "Une protection de vos bâtiments contre la propagation des surtensions",
      "Un rapport de recette avec mesures d'atténuation et de réflectométrie",
      "Une liaison évolutive : passage de 1 Gb/s à 10 Gb/s ou plus par simple changement de module SFP",
    ],
    faq: [
      {
        question: "Quelle différence entre fibre multimode et monomode ?",
        answer:
          "La fibre multimode (OM3, OM4) convient aux distances courtes à moyennes, typiquement à l'intérieur d'un bâtiment. La monomode (OS2) couvre plusieurs kilomètres et sert aux liaisons longues ou inter-bâtiments.",
      },
      {
        question: "Proposez-vous l'abonnement Internet fibre ?",
        answer:
          "L'accès Internet est fourni par un opérateur. Nous vous accompagnons pour choisir l'offre, puis nous raccordons et configurons votre routeur et votre pare-feu. Pour les sites isolés, une solution satellite peut aussi être étudiée.",
      },
      {
        question: "Comment vérifiez-vous la qualité d'une liaison fibre ?",
        answer:
          "Chaque liaison est mesurée en fin de chantier : atténuation et réflectométrie. Les résultats sont consignés dans le rapport de recette.",
      },
      {
        question: "La fibre optique résiste-t-elle à la chaleur et à l'humidité ?",
        answer:
          "La fibre en elle-même est en verre et résiste très bien à la chaleur et à l'humidité. Les protections (gaines, micro-tubes) sont choisies selon l'environnement : intérieur, extérieur, enterré ou aérien.",
      },
      {
        question: "Peut-on faire passer la fibre entre deux bâtiments en aérien ?",
        answer:
          "Oui, à condition de respecter les règles de tirage et d'utiliser un câble conçu pour l'extérieur avec une portée adaptée. Nous étudions la distance, les supports disponibles et les conditions climatiques avant de valider le tracé.",
      },
      {
        question: "Réalisez-vous la soudure de fibre optique sur site à Abidjan ?",
        answer:
          "Oui. Nos techniciens disposent de soudeuses par fusion professionnelles et interviennent directement sur votre site pour souder, raccorder et mesurer chaque liaison fibre optique.",
      },
      {
        question: "La fibre optique est-elle utile pour relier les étages d'un immeuble de bureaux ?",
        answer:
          "Oui. Les rocades fibre entre étages offrent des débits très élevés et ne sont pas perturbées par les courants forts des gaines techniques. C'est la solution standard pour les immeubles de bureaux modernes à Abidjan.",
      },
    ],
  },
  {
    slug: "baie-informatique",
    name: "Baie informatique & installation de baie réseau",
    shortName: "Baie informatique",
    kicker: "Infrastructure & réseaux",
    headline: "Des baies informatiques organisées, ventilées et sécurisées",
    summary:
      "Voomnet Technology fournit et installe vos baies informatiques et baies réseau : choix du format, brassage, alimentation électrique, onduleur, ventilation et rangement, pour une salle technique fiable et lisible.",
    intro:
      "La baie concentre vos équipements critiques : switchs, routeur, pare-feu, serveurs, NVR et panneaux de brassage. Une baie surchargée, mal ventilée ou mal alimentée multiplie les pannes et rend chaque intervention risquée. Nous dimensionnons la baie selon vos équipements et votre croissance, puis nous organisons le brassage et l'alimentation pour une exploitation sereine.",
    metaTitle: "Installation Baie de Brassage Abidjan | Câblage Réseau & IT",
    metaDescription:
      "paramétrage d'équipements dans votre baie réseau à Abidjan : switchs PoE, routeurs, pare-feu Fortinet et standards téléphoniques d'entreprise.",
    keywords:
      "baie informatique, installation baie réseau, baie réseau Abidjan, armoire informatique Côte d'Ivoire, baie de brassage, rack 19 pouces",
    actions: [
      "Dimensionnement de la baie : hauteur en U, profondeur, murale ou au sol",
      "Installation et fixation de la baie 19 pouces",
      "Panneaux de brassage, passe-câbles et cordons de longueur adaptée",
      "Alimentation électrique : bandeaux PDU et onduleur dimensionné",
      "Ventilation, gestion thermique et fermeture à clé",
      "Rangement, repérage et documentation de la baie existante",
    ],
    benefits: [
      "Des équipements protégés contre la chaleur, la poussière et les coupures",
      "Des interventions plus rapides grâce à un brassage lisible",
      "Un local technique propre et prêt pour les extensions",
      "Un accès physique sécurisé par fermeture à clé",
      "Une organisation claire qui accélère le diagnostic en cas de panne",
    ],
    faq: [
      {
        question: "Quelle taille de baie choisir ?",
        answer:
          "La hauteur, exprimée en U, dépend du nombre de panneaux de brassage, de switchs et de serveurs, avec une réserve pour les évolutions. Une baie murale suffit souvent pour un petit bureau ; une baie au sol s'impose dès qu'il y a des serveurs.",
      },
      {
        question: "Un onduleur est-il indispensable ?",
        answer:
          "Avec les micro-coupures et délestages, l'onduleur protège vos équipements et laisse le temps d'un arrêt propre ou d'un relais par groupe électrogène. Nous le dimensionnons selon la consommation de la baie.",
      },
      {
        question: "Pouvez-vous ranger une baie existante ?",
        answer:
          "Oui. Nous réalisons des remises en ordre complètes : identification des liens, remplacement des cordons, organisation du brassage et étiquetage, en planifiant l'intervention pour limiter les coupures.",
      },
      {
        question: "Faut-il climatiser la pièce où se trouve la baie ?",
        answer:
          "Oui, si la baie contient des serveurs ou de nombreux équipements actifs. La chaleur accumulée réduit la durée de vie du matériel et provoque des pannes. Pour une baie réseau légère, une ventilation intégrée peut suffire.",
      },
      {
        question: "Peut-on installer une baie dans un bureau plutôt que dans un local technique ?",
        answer:
          "C'est possible avec une baie murale fermée et silencieuse, mais un local technique dédié reste préférable pour la sécurité physique, la ventilation et la réduction du bruit. Nous vous conseillons la meilleure option selon vos locaux.",
      },
      {
        question: "Quelles marques de baies informatiques installez-vous à Abidjan ?",
        answer:
          "Nous travaillons avec des baies de marques professionnelles reconnues (19 pouces standard). Le choix dépend de la taille, de la profondeur requise et de votre budget. Nous vous conseillons le modèle le plus adapté à vos équipements.",
      },
      {
        question: "Faut-il un local dédié pour la baie informatique dans une PME ?",
        answer:
          "Pour une PME avec une baie de 12 à 24U, un local technique fermé et ventilé est idéal. Si ce n'est pas possible, une baie murale dans un placard technique correctement ventilé convient pour un nombre réduit d'équipements.",
      },
    ],
  },
  {
    slug: "configuration-reseau",
    name: "Configuration réseau",
    shortName: "Configuration réseau",
    kicker: "Infrastructure & réseaux",
    headline: "Des équipements réseau configurés avec méthode et sécurité",
    summary:
      "Nous configurons vos routeurs, pare-feu, switchs et bornes Wi-Fi : VLAN, routage, VPN, DHCP, DNS, qualité de service et règles de sécurité, avec une documentation claire de chaque paramètre.",
    intro:
      "Du matériel haut de gamme mal configuré offre de mauvaises performances et des failles de sécurité. La configuration réseau consiste à traduire vos besoins en règles précises : qui accède à quoi, quels flux sont prioritaires, comment relier vos sites et vos collaborateurs à distance. Nous appliquons les bonnes pratiques de sécurité et sauvegardons chaque configuration.",
    metaTitle: "Configuration Réseau Wi-Fi  d'entreprise à Abidjan",
    metaDescription:
      "Paramétrage de réseaux Wi-Fi professionnels à Abidjan. Configuration de systèmes Mesh (Wavelink, ASUS ZenWiFi) pour une couverture sans faille de vos bureaux.",
    keywords:
      "configuration réseau, configuration routeur entreprise, configuration pare-feu Abidjan, configuration VLAN, VPN entreprise Côte d'Ivoire",
    actions: [
      "Plan d'adressage IP, DHCP et DNS",
      "Configuration des VLAN et du routage inter-VLAN",
      "Paramétrage du pare-feu et des règles de filtrage",
      "VPN site à site et accès distant pour le télétravail",
      "Qualité de service (QoS) pour la téléphonie IP et la visioconférence",
      "Basculement sur une seconde connexion Internet",
      "Sauvegarde et documentation des configurations",
    ],
    benefits: [
      "Un réseau plus sûr, fermé par défaut et ouvert seulement au nécessaire",
      "Des flux prioritaires toujours fluides",
      "Des sites et des collaborateurs nomades reliés de façon sécurisée",
      "Une remise en service rapide grâce aux configurations sauvegardées",
      "Un réseau optimisé pour les applications cloud et la visioconférence",
    ],
    faq: [
      {
        question: "Intervenez-vous sur du matériel que nous possédons déjà ?",
        answer:
          "Oui. Nous reprenons la configuration de vos équipements existants, sous réserve qu'ils soient encore supportés par leur constructeur, et nous vous signalons ceux qu'il vaut mieux remplacer.",
      },
      {
        question: "Peut-on configurer un accès distant pour le télétravail ?",
        answer:
          "Oui, nous mettons en place un VPN d'accès distant avec authentification forte, afin que vos collaborateurs accèdent aux ressources de l'entreprise de façon sécurisée.",
      },
      {
        question: "Comment éviter qu'une panne Internet bloque l'activité ?",
        answer:
          "Nous configurons un basculement automatique vers une seconde connexion (autre opérateur, 4G/5G ou satellite) pour maintenir l'accès aux services essentiels.",
      },
      {
        question: "Comment protégez-vous le réseau contre les cyberattaques ?",
        answer:
          "Nous configurons le pare-feu pour bloquer le trafic non autorisé, activons la détection d'intrusions, segmentons les flux et limitons les accès au strict nécessaire. Chaque règle est documentée et révisable.",
      },
      {
        question: "Les configurations sont-elles sauvegardées ?",
        answer:
          "Oui. Nous sauvegardons chaque configuration après validation. En cas de panne matérielle, un équipement de remplacement peut être reconfiguré rapidement à partir de cette sauvegarde.",
      },
      {
        question: "Configurez-vous les pare-feu Fortinet et MikroTik à Abidjan ?",
        answer:
          "Oui. Nous configurons les pare-feu Fortinet (FortiGate), MikroTik, Ubiquiti et d'autres marques professionnelles : règles de filtrage, VPN, QoS, segmentation VLAN et supervision. Le choix de la marque dépend de vos besoins et de votre budget.",
      },
      {
        question: "Pouvez-vous configurer la priorisation de la téléphonie IP sur le réseau ?",
        answer:
          "Oui. La qualité de service (QoS) donne la priorité aux flux voix et visio sur le réseau, ce qui élimine les coupures et la latence lors des appels, même quand la bande passante est sollicitée par d'autres usages.",
      },
    ],
  },
  {
    slug: "maintenance-reseau",
    name: "Maintenance réseau",
    shortName: "Maintenance réseau",
    kicker: "Infrastructure & réseaux",
    headline: "Un réseau surveillé, entretenu et réparé rapidement",
    summary:
      "Nos contrats de maintenance réseau couvrent la supervision, la maintenance préventive, les mises à jour de sécurité et le dépannage de vos équipements, à Abidjan et en Côte d'Ivoire.",
    intro:
      "Un réseau se dégrade avec le temps : firmwares obsolètes, ports défectueux, câbles endommagés, configurations modifiées sans suivi. La maintenance réseau anticipe ces problèmes et garantit une intervention rapide en cas d'incident. Nous adaptons le contrat à la criticité de votre activité, du simple dépannage à la supervision continue.",
    metaTitle: "Maintenance Réseau Informatique Abidjan - Dépannage Rapide",
    metaDescription:
      "Maintenance réseau informatique à Abidjan et en Côte d'Ivoire : supervision 24/7, dépannage sur site et à distance, mises à jour. Contrat de maintenance réseau.",
    keywords:
      "maintenance réseau, maintenance réseau informatique Abidjan, dépannage réseau entreprise, contrat maintenance réseau Côte d'Ivoire, supervision réseau",
    actions: [
      "Supervision des équipements et alertes en cas d'anomalie",
      "Maintenance préventive : visites, contrôle des baies et des onduleurs",
      "Mises à jour des firmwares et correctifs de sécurité",
      "Dépannage à distance et intervention sur site",
      "Remplacement de matériel défectueux",
      "Rapports d'état et recommandations d'évolution",
    ],
    benefits: [
      "Moins d'interruptions grâce à la détection précoce des pannes",
      "Des équipements à jour et mieux protégés",
      "Un budget informatique prévisible",
      "Une équipe qui connaît votre réseau et intervient vite",
      "Des rapports mensuels sur l'état de santé de votre infrastructure",
    ],
    faq: [
      {
        question: "Quels types de contrats de maintenance proposez-vous ?",
        answer:
          "Nous proposons des interventions ponctuelles et des contrats annuels avec maintenance préventive, supervision et délais d'intervention définis selon vos besoins. Le contenu est précisé dans le devis.",
      },
      {
        question: "Pouvez-vous maintenir un réseau installé par un autre prestataire ?",
        answer:
          "Oui. Nous commençons par un audit pour inventorier et documenter l'existant, puis nous prenons le relais de la maintenance.",
      },
      {
        question: "Intervenez-vous en dehors d'Abidjan ?",
        answer:
          "Oui, nous intervenons partout en Côte d'Ivoire. De nombreux incidents sont aussi résolus à distance, sans attendre un déplacement.",
      },
      {
        question: "Comment savoir si mon réseau a besoin d'une maintenance ?",
        answer:
          "Des signes courants : lenteurs récurrentes, coupures inexpliquées, équipements qui redémarrent seuls ou firmwares qui n'ont pas été mis à jour depuis plus d'un an. Un audit ponctuel permet de dresser un état des lieux précis.",
      },
      {
        question: "La supervision fonctionne-t-elle 24 heures sur 24 ?",
        answer:
          "Oui. Nos outils de supervision surveillent vos équipements en continu et envoient des alertes automatiques dès qu'un seuil critique est atteint, y compris la nuit et le week-end.",
      },
      {
        question: "Quel est le délai d'intervention en cas de panne réseau à Abidjan ?",
        answer:
          "En fonction de votre contrat, nous intervenons sous quelques heures pour les pannes critiques. De nombreux incidents sont résolus à distance en moins d'une heure grâce à nos outils de supervision et d'accès à distance.",
      },
      {
        question: "La maintenance réseau inclut-elle la mise à jour des équipements ?",
        answer:
          "Oui. Les mises à jour de firmwares et les correctifs de sécurité font partie de la maintenance préventive. Nous planifions les mises à jour en dehors des heures de production pour éviter toute interruption.",
      },
    ],
  },
];

export const NETWORK_SERVICE_BY_SLUG = Object.fromEntries(NETWORK_SERVICES.map((s) => [s.slug, s]));

export const NETWORK_FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un intégrateur réseau ?",
    answer:
      "Un intégrateur réseau conçoit, fournit, installe et configure l'ensemble de l'infrastructure réseau d'une entreprise : câblage, fibre, baies, switchs, Wi-Fi, routeurs et pare-feu. Il assure ensuite la maintenance. Avec Voomnet Technology, vous avez un seul interlocuteur pour tout le projet.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Notre équipe est basée à Abidjan (Cocody Angré) et intervient dans toute la Côte d'Ivoire, pour un site unique comme pour des agences multi-sites.",
  },
  {
    question: "Comment obtenir un devis pour mon infrastructure réseau ?",
    answer:
      "Contactez-nous par téléphone ou via le formulaire. Après une visite technique gratuite ou un échange sur plans, nous vous remettons un devis détaillé sous 48h ouvrées.",
  },
  {
    question: "Travaillez-vous sur des bâtiments neufs comme existants ?",
    answer:
      "Oui. Nous intervenons dès la conception sur les bâtiments neufs, et en rénovation ou extension sur des locaux occupés, en planifiant les travaux pour limiter les coupures.",
  },
  {
    question: "Quels délais pour une intervention réseau à Abidjan ?",
    answer:
      "Pour une installation, le délai dépend de l'ampleur du projet. En maintenance, nous intervenons généralement sous quelques heures selon votre contrat, et de nombreux incidents sont résolus à distance en moins d'une heure.",
  },
  {
    question: "Proposez-vous un audit de l'infrastructure réseau existante ?",
    answer:
      "Oui. Nous réalisons un audit complet : inventaire des équipements, tests du câblage, analyse de la configuration et du trafic, puis nous vous remettons un rapport avec nos recommandations d'amélioration chiffrées.",
  },
];

export function faqJsonLd(faq: FaqEntry[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  });
}
