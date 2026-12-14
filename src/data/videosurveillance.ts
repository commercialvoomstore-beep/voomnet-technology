import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const VIDEOSURVEILLANCE_SERVICES: NetworkService[] = [
  {
    slug: "installation-camera-surveillance",
    name: "Installation de caméras de surveillance & CCTV",
    shortName: "Installation caméras",
    kicker: "Vidéosurveillance",
    headline: "Des caméras de surveillance installées au bon endroit, sans angle mort",
    summary:
      "Voomnet Technology réalise l'installation de caméras de surveillance et de systèmes CCTV pour les bureaux, commerces, entrepôts, hôtels, écoles et résidences à Abidjan et partout en Côte d'Ivoire.",
    intro:
      "Une installation de vidéosurveillance efficace commence par une visite du site : zones à protéger, points d'entrée, éclairage de nuit, distances et contraintes de câblage. Nous définissons l'emplacement et le type de chaque caméra, puis nous réalisons une pose propre et durable : câblage protégé, alimentation PoE, fixation adaptée à l'intérieur comme à l'extérieur, réglage des angles et de l'enregistrement. Nous intervenons aussi bien sur des installations neuves que sur la modernisation d'un système CCTV analogique existant.",
    metaTitle: "Installation Caméra de Surveillance Entreprise Abidjan",
    metaDescription:
      "Sécurisez vos locaux et entrepôts à Abidjan avec notre installation de caméras de vidéosurveillance CCTV. Équipement professionnel pour entreprises en CI",
    keywords:
      "installation caméra de surveillance, installation CCTV, installation vidéosurveillance Abidjan, pose caméra surveillance Côte d'Ivoire, CCTV entreprise",
    actions: [
      "Visite technique et plan d'implantation des caméras",
      "Choix des caméras selon chaque zone : intérieur, extérieur, vision de nuit",
      "Câblage réseau protégé et alimentation PoE",
      "Pose, fixation et réglage des angles de vue",
      "Installation et configuration de l'enregistreur",
      "Accès sur smartphone et formation des utilisateurs",
      "Modernisation des installations CCTV analogiques existantes",
    ],
    benefits: [
      "Une couverture complète des zones sensibles",
      "Des images nettes de jour comme de nuit",
      "Une installation propre, discrète et durable",
      "Un seul interlocuteur de l'étude à la mise en service",
      "Un devis gratuit avec plan d'implantation détaillé sous 48h",
    ],
    faq: [
      {
        question: "Combien de caméras faut-il pour sécuriser mes locaux ?",
        answer:
          "Cela dépend de la surface, du nombre d'accès et des zones à surveiller. La visite technique permet de déterminer le nombre et le type de caméras nécessaires, sans en installer de superflues.",
      },
      {
        question: "Quelle différence entre CCTV et vidéosurveillance IP ?",
        answer:
          "Le CCTV désigne historiquement les systèmes analogiques reliés par câble coaxial. La vidéosurveillance IP utilise le réseau informatique et offre une meilleure définition, une alimentation PoE et un accès à distance plus simple. Nous installons principalement des systèmes IP.",
      },
      {
        question: "Peut-on réutiliser une installation analogique existante ?",
        answer:
          "Oui, en partie. Selon l'état du câblage, nous pouvons conserver certains éléments avec des équipements hybrides ou planifier une migration progressive vers l'IP.",
      },
      {
        question: "Les caméras fonctionnent-elles pendant les coupures de courant ?",
        answer:
          "Oui, si les switchs PoE et l'enregistreur sont protégés par un onduleur. Nous dimensionnons l'onduleur pour maintenir le système actif pendant les coupures courtes fréquentes à Abidjan.",
      },
      {
        question: "Peut-on recevoir une alerte sur son téléphone en cas d'intrusion ?",
        answer:
          "Oui. Les caméras avec détection intelligente envoient des notifications sur votre smartphone dès qu'un mouvement ou une présence est détecté dans une zone définie, avec un extrait vidéo pour vérifier immédiatement.",
      },
      {
        question: "Quel est le délai d'installation d'un système de vidéosurveillance à Abidjan ?",
        answer:
          "Pour un site standard (bureau ou commerce), l'installation prend 1 à 2 jours après la visite technique. Les grands sites (entrepôts, usines) peuvent nécessiter 3 à 5 jours selon le nombre de caméras et la complexité du câblage.",
      },
      {
        question: "Proposez-vous un devis gratuit pour l'installation de caméras à Abidjan ?",
        answer:
          "Oui. Nous réalisons une visite technique gratuite de vos locaux à Abidjan et dans toute la Côte d'Ivoire, suivie d'un devis détaillé sous 48 heures avec le plan d'implantation des caméras.",
      },
    ],
  },
  {
    slug: "camera-ip",
    name: "Caméra IP",
    shortName: "Caméra IP",
    kicker: "Vidéosurveillance IP",
    headline: "Des caméras IP haute définition pour des images exploitables",
    summary:
      "Les caméras IP transmettent une image haute définition sur votre réseau informatique. Nous sélectionnons et installons des caméras IP dôme, bullet ou motorisées adaptées à chaque zone de votre site.",
    intro:
      "Une image floue ne permet ni d'identifier une personne ni de lire une plaque. Les caméras IP offrent des résolutions bien supérieures aux anciennes caméras analogiques, une vision de nuit infrarouge, des fonctions d'analyse vidéo (détection de personnes, de véhicules, franchissement de ligne) et une alimentation par le câble réseau grâce au PoE. Nous choisissons pour chaque emplacement le modèle, l'objectif et la résolution qui permettent d'obtenir une image réellement exploitable.",
    metaTitle: "Installation Caméra IP PoE Abidjan | cote d'ivoire",
    metaDescription:
      "Déploiement professionnel de caméras IP PoE à Abidjan. Alimentation et réseau sur un seul câble RJ45 pour une vidéosurveillance d'entreprise fiable",
    keywords:
      "caméra IP, caméra IP Abidjan, caméra IP PoE, caméra dôme, caméra bullet, caméra PTZ, caméra vision nocturne",
    actions: [
      "Choix des modèles : dôme, bullet, PTZ motorisée, fisheye",
      "Définition de la résolution et de l'objectif selon la distance",
      "Caméras extérieures étanches et anti-vandalisme",
      "Vision de nuit infrarouge ou couleur",
      "Configuration de la détection intelligente et des alertes",
      "Intégration dans un VLAN dédié pour la sécurité du réseau",
    ],
    benefits: [
      "Des images nettes pour identifier personnes et véhicules",
      "Moins de fausses alertes grâce à la détection intelligente",
      "Une installation simplifiée avec un seul câble par caméra",
      "Un large choix de modèles adaptés à chaque environnement (intérieur, extérieur, anti-vandalisme)",
      "Une évolutivité simple : ajoutez des caméras sans changer l'infrastructure",
    ],
    faq: [
      {
        question: "Quelle résolution choisir pour une caméra IP ?",
        answer:
          "La résolution dépend de ce que vous voulez voir et à quelle distance. Pour une vue d'ensemble, une résolution standard suffit ; pour identifier un visage ou une plaque à distance, il faut une résolution plus élevée ou un objectif plus serré. Nous dimensionnons chaque caméra selon l'usage.",
      },
      {
        question: "Les caméras IP fonctionnent-elles la nuit ?",
        answer:
          "Oui. Les caméras équipées d'infrarouge filment dans l'obscurité totale, et certains modèles offrent une image couleur de nuit grâce à un capteur très sensible ou un éclairage d'appoint.",
      },
      {
        question: "Les caméras IP sont-elles vulnérables au piratage ?",
        answer:
          "Mal configurées, elles peuvent l'être. Nous changeons les mots de passe par défaut, mettons à jour les firmwares, isolons les caméras dans un réseau dédié et n'exposons jamais directement les caméras sur Internet.",
      },
      {
        question: "Quelle est la différence entre une caméra dôme et une caméra bullet ?",
        answer:
          "La caméra dôme est discrète et résistante au vandalisme, idéale en intérieur ou sous un auvent. La caméra bullet offre une portée supérieure en infrarouge et convient mieux à la surveillance extérieure de longue distance, comme un parking ou un périmètre.",
      },
      {
        question: "Les caméras résistent-elles à la chaleur et à la poussière d'Abidjan ?",
        answer:
          "Oui. Nous sélectionnons des modèles avec un indice de protection IP66 ou IP67, conçus pour fonctionner sous forte chaleur, pluie et poussière. L'étanchéité des boîtiers est vérifiée à chaque visite de maintenance.",
      },
      {
        question: "Combien coûte une caméra IP professionnelle à Abidjan ?",
        answer:
          "Le prix dépend de la résolution, des fonctions (PTZ, vision nocturne couleur, détection IA) et de la marque. Nous proposons des caméras IP adaptées à chaque budget d'entreprise, avec un devis détaillé incluant la pose et la configuration.",
      },
      {
        question: "Peut-on ajouter des caméras IP à un système existant ?",
        answer:
          "Oui. Les caméras IP s'ajoutent facilement sur un réseau existant, à condition que le NVR et le switch PoE disposent de ports libres. Nous vérifions la compatibilité et intégrons les nouvelles caméras à votre système en place.",
      },
    ],
  },
  {
    slug: "enregistreur-nvr",
    name: "Enregistreur NVR",
    shortName: "Enregistreur NVR",
    kicker: "Enregistrement vidéo",
    headline: "Un enregistrement fiable et une durée de conservation maîtrisée",
    summary:
      "Le NVR (Network Video Recorder) enregistre les images de vos caméras IP. Nous dimensionnons votre enregistreur, ses disques et sa durée de conservation, et sécurisons l'accès aux enregistrements.",
    intro:
      "L'enregistreur est la mémoire de votre système de vidéosurveillance : sans lui, impossible de retrouver un incident. Le choix du NVR dépend du nombre de caméras, de leur résolution, du mode d'enregistrement (continu ou sur détection) et de la durée de conservation souhaitée. Nous calculons la capacité de stockage nécessaire, installons le NVR en baie ou en local technique, le protégeons par un onduleur et paramétrons la recherche et l'export des séquences.",
    metaTitle: "Installation d'enregistreur NVR Abidjan / cote d'ivoire",
    metaDescription:
      "Boostez votre sécurité avec un NVR intelligent à Abidjan. Reconnaissance faciale, lecture de plaques (LAPI) et détection d'intrusion avancée en CI",
    keywords:
      "NVR, enregistreur NVR, enregistreur vidéosurveillance, NVR PoE, stockage vidéosurveillance, DVR NVR Abidjan",
    actions: [
      "Calcul de la capacité selon le nombre de caméras et la durée de conservation",
      "Choix du NVR et des disques adaptés à la vidéosurveillance",
      "Redondance des disques pour éviter la perte d'enregistrements",
      "Installation en baie ou local technique avec onduleur",
      "Enregistrement continu, planifié ou sur détection",
      "Gestion des droits d'accès et export des séquences",
    ],
    benefits: [
      "Des enregistrements disponibles quand vous en avez besoin",
      "Une durée de conservation conforme à vos besoins",
      "Un accès aux images réservé aux personnes autorisées",
      "Une alerte automatique en cas de défaillance d'un disque",
      "Un enregistrement qui continue même en cas de coupure Internet",
      "Un accès distant sécurisé aux enregistrements depuis smartphone ou PC",
    ],
    faq: [
      {
        question: "Quelle différence entre un DVR et un NVR ?",
        answer:
          "Le DVR enregistre des caméras analogiques reliées par câble coaxial. Le NVR enregistre des caméras IP via le réseau. Le NVR est la solution actuelle, plus souple et de meilleure qualité d'image.",
      },
      {
        question: "Combien de temps les images sont-elles conservées ?",
        answer:
          "Cela dépend de la capacité des disques, du nombre de caméras et du mode d'enregistrement. Nous dimensionnons le stockage pour atteindre la durée dont vous avez besoin, dans le respect de la réglementation sur les données personnelles.",
      },
      {
        question: "Que se passe-t-il si un disque tombe en panne ?",
        answer:
          "Avec une configuration redondante, les enregistrements sont préservés et le disque défectueux peut être remplacé sans perte. Le NVR alerte en cas de problème de disque.",
      },
      {
        question: "Peut-on enregistrer uniquement sur détection de mouvement ?",
        answer:
          "Oui. L'enregistrement sur détection réduit considérablement l'espace disque utilisé et facilite la recherche des événements. Nous configurons des plages horaires et des zones de détection adaptées à votre activité.",
      },
      {
        question: "Où installer le NVR pour le protéger ?",
        answer:
          "L'enregistreur doit être placé dans un local fermé à clé, ventilé et protégé par un onduleur. En entreprise, la baie informatique ou le local technique est l'emplacement idéal. Nous le mettons hors de portée pour éviter tout vol ou sabotage.",
      },
      {
        question: "Quel NVR choisir pour 16 caméras ou plus à Abidjan ?",
        answer:
          "Pour 16 caméras et plus, nous recommandons un NVR professionnel avec au moins 2 baies de disques pour la redondance. Nous dimensionnons la capacité selon la résolution de vos caméras et la durée de conservation souhaitée, et installons le tout en baie informatique.",
      },
      {
        question: "Peut-on accéder aux enregistrements du NVR à distance depuis Abidjan ?",
        answer:
          "Oui. Le NVR est accessible via une application mobile ou un navigateur web, de façon sécurisée. Vous pouvez relire les enregistrements, exporter des séquences et recevoir des alertes où que vous soyez.",
      },
    ],
  },
  {
    slug: "surveillance-a-distance",
    name: "Surveillance à distance",
    shortName: "Surveillance à distance",
    kicker: "Vidéosurveillance connectée",
    headline: "Vos sites sous les yeux, depuis votre smartphone ou un poste central",
    summary:
      "Consultez vos caméras en direct et vos enregistrements depuis votre smartphone, votre ordinateur ou un poste de supervision centralisé, avec des alertes en temps réel en cas de détection.",
    intro:
      "La surveillance à distance permet aux dirigeants, responsables de sécurité et gestionnaires de sites de garder un œil sur leurs locaux où qu'ils soient. Nous configurons un accès sécurisé à vos caméras, des notifications ciblées en cas d'intrusion ou de présence en dehors des horaires, et, pour les entreprises multi-sites, un poste de supervision qui regroupe toutes les caméras de vos agences sur un même écran.",
    metaTitle: "Caméra Surveillance sur Smartphone Abidjan - Accès à Distance",
    metaDescription:
      "Surveillance à distance à Abidjan : caméras en direct sur smartphone, alertes intrusion, supervision multi-sites. Accès sécurisé en Côte d'Ivoire. Devis gratuit.",
    keywords:
      "surveillance à distance, vidéosurveillance à distance, caméra sur smartphone, supervision vidéo multi-sites, alerte intrusion caméra",
    actions: [
      "Application mobile et accès web sécurisés",
      "Alertes en temps réel sur détection de personnes ou de véhicules",
      "Plages horaires de surveillance et zones de détection",
      "Mur d'images et poste de supervision centralisé",
      "Regroupement des caméras de plusieurs sites",
      "Gestion des utilisateurs et des droits d'accès",
    ],
    benefits: [
      "Une réaction rapide en cas d'incident",
      "Une vision de tous vos sites depuis un même écran",
      "Moins de déplacements pour vérifier une situation",
      "Des alertes ciblées qui réduisent les rondes inutiles",
      "Un accès fluide en 4G depuis votre smartphone, même en déplacement",
    ],
    faq: [
      {
        question: "L'accès à distance est-il sécurisé ?",
        answer:
          "Oui. Nous utilisons des accès chiffrés, des mots de passe robustes et, selon le cas, un VPN. Les caméras ne sont jamais exposées directement sur Internet.",
      },
      {
        question: "Faut-il une bonne connexion Internet ?",
        answer:
          "Pour visionner à distance, le site doit disposer d'un débit montant suffisant. Nous ajustons la qualité des flux distants pour qu'ils restent fluides, même sur une connexion modeste, sans dégrader l'enregistrement local.",
      },
      {
        question: "Peut-on centraliser les caméras de plusieurs agences ?",
        answer:
          "Oui. Grâce à l'interconnexion de vos sites, toutes les caméras peuvent être visionnées et administrées depuis un poste central au siège.",
      },
      {
        question: "Quel débit Internet faut-il pour la surveillance à distance ?",
        answer:
          "Le débit nécessaire dépend du nombre de caméras visionnées simultanément et de la qualité du flux. Un débit montant de 2 à 5 Mb/s suffit généralement pour consulter quelques caméras en bonne qualité. Nous optimisons les flux pour s'adapter à votre connexion.",
      },
      {
        question: "Peut-on programmer des alertes uniquement la nuit ou le week-end ?",
        answer:
          "Oui. Les plages horaires de détection et de notification sont entièrement paramétrables. Vous recevez des alertes uniquement aux moments où vos locaux doivent être vides, sans être dérangé pendant les heures de travail.",
      },
      {
        question: "Quelle application mobile utiliser pour surveiller ses caméras à Abidjan ?",
        answer:
          "L'application dépend de la marque de votre NVR (Hik-Connect, DMSS, Reolink, etc.). Nous installons et configurons l'application sur votre smartphone lors de la mise en service, avec un accès sécurisé et des notifications paramétrées.",
      },
      {
        question: "La surveillance à distance fonctionne-t-elle avec une connexion 4G en Côte d'Ivoire ?",
        answer:
          "Oui. L'accès à distance fonctionne en 4G depuis votre smartphone. Nous optimisons la qualité du flux vidéo pour qu'il reste fluide même sur un réseau mobile, tout en conservant l'enregistrement en haute qualité sur le NVR local.",
      },
    ],
  },
  {
    slug: "camera-securite-entreprise",
    name: "Caméra de sécurité pour entreprise",
    shortName: "Caméra de sécurité entreprise",
    kicker: "Sécurité des entreprises",
    headline: "Une vidéosurveillance professionnelle adaptée à votre secteur",
    summary:
      "Banques, commerces, entrepôts, industries, hôtels, cliniques, écoles : nous concevons des systèmes de caméras de sécurité pour entreprise adaptés aux risques et aux contraintes de chaque activité.",
    intro:
      "Les besoins d'une entreprise vont au-delà d'une caméra à l'entrée : protection des caisses et des stocks, contrôle des quais de chargement, surveillance des parkings et des clôtures, sécurité du personnel et des visiteurs. Nous analysons vos risques, puis concevons un système cohérent qui peut s'intégrer à votre contrôle d'accès, à votre alarme et à votre réseau informatique, en respectant la vie privée de vos collaborateurs.",
    metaTitle: "Vidéosurveillance Entreprise Abidjan - Commerce & Entrepôt",
    metaDescription:
      "Vidéosurveillance entreprise à Abidjan : caméras de sécurité pour commerces, entrepôts, banques, hôtels. Étude des risques et installation en Côte d'Ivoire.",
    keywords:
      "caméra de sécurité entreprise, vidéosurveillance entreprise Abidjan, caméra surveillance magasin, vidéosurveillance entrepôt, sécurité entreprise Côte d'Ivoire",
    actions: [
      "Analyse des risques et des zones sensibles de votre activité",
      "Surveillance des accès, caisses, stocks, quais et parkings",
      "Caméras de lecture de plaques et de comptage selon les besoins",
      "Intégration avec le contrôle d'accès et l'alarme",
      "Affichage d'information et respect de la vie privée des salariés",
      "Paramétrage des droits d'accès aux images",
    ],
    benefits: [
      "Un effet dissuasif sur les vols et les intrusions",
      "Des preuves exploitables en cas d'incident",
      "Un système respectueux de la vie privée de vos collaborateurs",
      "Une intégration possible avec le contrôle d'accès et l'alarme anti-intrusion",
      "Des solutions adaptées à chaque secteur : commerce, hôtel, industrie, résidence",
    ],
    faq: [
      {
        question: "La vidéosurveillance en entreprise est-elle réglementée ?",
        answer:
          "Oui. En Côte d'Ivoire, les images de personnes sont des données personnelles protégées par la loi, sous le contrôle de l'ARTCI. Il faut notamment informer les personnes filmées et accomplir les formalités prévues. Ces démarches restent à la charge de l'entreprise ; de notre côté, nous concevons une implantation des caméras proportionnée à l'objectif de sécurité.",
      },
      {
        question: "Peut-on filmer les postes de travail des salariés ?",
        answer:
          "La surveillance doit rester proportionnée à l'objectif de sécurité. Filmer en permanence un salarié à son poste est en principe à éviter. Nous concevons l'implantation des caméras pour protéger les biens sans porter atteinte à la vie privée.",
      },
      {
        question: "Proposez-vous des solutions pour les commerces ?",
        answer:
          "Oui : surveillance des caisses, des rayons, des réserves et des entrées, avec un accès à distance pour le gérant.",
      },
      {
        question: "La vidéosurveillance réduit-elle vraiment les vols ?",
        answer:
          "Oui. L'effet dissuasif est prouvé : les caméras visibles découragent les vols internes et externes. En cas d'incident, les images permettent d'identifier les auteurs et de fournir des preuves exploitables.",
      },
      {
        question: "Peut-on intégrer la vidéosurveillance à notre système d'alarme ?",
        answer:
          "Oui. Les caméras peuvent déclencher l'alarme sur détection d'intrusion, et inversement, une levée de doute vidéo permet de vérifier visuellement une alerte avant d'envoyer une intervention. Nous concevons les deux systèmes pour fonctionner ensemble.",
      },
      {
        question: "Quelles marques de caméras professionnelles installez-vous à Abidjan ?",
        answer:
          "Nous travaillons avec des marques reconnues dans la vidéosurveillance professionnelle (Hikvision, Dahua, Axis, etc.), sélectionnées pour leur fiabilité dans les conditions climatiques d'Abidjan. Le choix dépend de vos besoins et de votre budget.",
      },
      {
        question: "Installez-vous des caméras pour les hôtels et résidences à Abidjan ?",
        answer:
          "Oui. Nous concevons des systèmes adaptés aux hôtels, résidences et copropriétés : surveillance des accès, parkings, couloirs et espaces communs, avec un accès centralisé pour le responsable de sécurité et le respect de la vie privée des résidents.",
      },
    ],
  },
  {
    slug: "maintenance-videosurveillance",
    name: "Maintenance de vidéosurveillance",
    shortName: "Maintenance vidéosurveillance",
    kicker: "Vidéosurveillance",
    headline: "Un système de vidéosurveillance toujours opérationnel",
    summary:
      "Nos contrats de maintenance de vidéosurveillance garantissent que vos caméras filment et que vos enregistrements sont disponibles : contrôles préventifs, nettoyage, mises à jour et dépannage.",
    intro:
      "Une caméra déréglée, un objectif sale ou un disque plein peuvent passer inaperçus pendant des semaines, jusqu'au jour où vous avez besoin des images. La maintenance de vidéosurveillance prévient ces mauvaises surprises : nous vérifions régulièrement chaque caméra, l'enregistrement et les accès à distance, appliquons les mises à jour de sécurité et intervenons rapidement en cas de panne. Nous reprenons aussi la maintenance de systèmes installés par d'autres prestataires.",
    metaTitle: "Maintenance Vidéosurveillance Abidjan - Dépannage Caméra",
    metaDescription:
      "Maintenance vidéosurveillance à Abidjan : contrôle caméras, nettoyage, mises à jour NVR, dépannage rapide. Contrat maintenance préventive en Côte d'Ivoire.",
    keywords:
      "maintenance vidéosurveillance, maintenance caméra surveillance Abidjan, dépannage vidéosurveillance, contrat maintenance CCTV Côte d'Ivoire",
    actions: [
      "Contrôle de chaque caméra : image, angle, vision de nuit",
      "Nettoyage des caméras et des boîtiers extérieurs",
      "Vérification de l'enregistrement, des disques et de la durée de conservation",
      "Mises à jour des firmwares et des mots de passe",
      "Dépannage et remplacement des équipements défectueux",
      "Rapport d'intervention et recommandations",
    ],
    benefits: [
      "Des enregistrements disponibles le jour où vous en avez besoin",
      "Un système protégé contre les failles de sécurité",
      "Une durée de vie prolongée de vos équipements",
      "Un budget de maintenance prévisible grâce au contrat annuel",
      "Une reprise de maintenance possible même sur les systèmes installés par d'autres",
    ],
    faq: [
      {
        question: "À quelle fréquence faut-il entretenir une vidéosurveillance ?",
        answer:
          "Une visite préventive au moins une à deux fois par an est recommandée, davantage pour les caméras extérieures exposées à la poussière et aux intempéries. La fréquence est définie dans le contrat selon votre installation.",
      },
      {
        question: "Pouvez-vous maintenir un système installé par un autre prestataire ?",
        answer:
          "Oui. Nous réalisons d'abord un état des lieux de l'installation, récupérons les accès et documentons le système avant de prendre en charge la maintenance.",
      },
      {
        question: "Une caméra ne fonctionne plus, intervenez-vous rapidement ?",
        answer:
          "Oui. De nombreux problèmes se diagnostiquent à distance, et nous intervenons sur site à Abidjan et partout en Côte d'Ivoire lorsque c'est nécessaire.",
      },
      {
        question: "Les mises à jour de firmware sont-elles importantes ?",
        answer:
          "Oui. Les mises à jour corrigent des failles de sécurité et améliorent la stabilité. Nous les appliquons dans le cadre de la maintenance après les avoir testées, pour éviter tout risque d'incompatibilité.",
      },
      {
        question: "Que comprend une visite de maintenance préventive ?",
        answer:
          "Chaque visite inclut le nettoyage des caméras, la vérification des angles, de la vision nocturne, de l'enregistrement, de l'état des disques, de l'onduleur et des accès à distance. Un rapport vous est remis avec les éventuelles recommandations.",
      },
      {
        question: "Combien coûte un contrat de maintenance vidéosurveillance à Abidjan ?",
        answer:
          "Le tarif dépend du nombre de caméras, de la fréquence des visites et du niveau de service (préventif seul ou avec dépannage inclus). Nous établissons un devis personnalisé après un état des lieux de votre installation.",
      },
      {
        question: "Que faire si mes caméras ont été installées par un autre prestataire qui ne répond plus ?",
        answer:
          "Nous prenons en charge la maintenance de systèmes installés par d'autres entreprises à Abidjan. Nous réalisons un audit complet, récupérons les accès administrateur et remettons votre système en état de marche avant de proposer un contrat de suivi.",
      },
    ],
  },
];

export const VIDEOSURVEILLANCE_SERVICE_BY_SLUG = Object.fromEntries(
  VIDEOSURVEILLANCE_SERVICES.map((s) => [s.slug, s]),
);

export const VIDEOSURVEILLANCE_FAQ: FaqEntry[] = [
  {
    question: "Combien coûte un système de vidéosurveillance ?",
    answer:
      "Le coût dépend du nombre et du type de caméras, de la durée d'enregistrement et des travaux de câblage. Après une visite technique gratuite, nous vous remettons un devis détaillé sous 48h ouvrées.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous installons et maintenons des systèmes de vidéosurveillance dans toute la Côte d'Ivoire.",
  },
  {
    question: "Peut-on voir les caméras depuis son téléphone ?",
    answer:
      "Oui. Tous nos systèmes peuvent être consultés en direct et en relecture depuis une application mobile sécurisée.",
  },
  {
    question: "Que se passe-t-il en cas de coupure de courant ?",
    answer:
      "Nous protégeons l'enregistreur et les switchs PoE par un onduleur, ce qui maintient les caméras et l'enregistrement pendant les coupures courtes. Pour les coupures longues, un groupe électrogène peut prendre le relais.",
  },
];
