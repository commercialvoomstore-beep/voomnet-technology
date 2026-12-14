import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const CONTROLE_ACCES_SERVICES: NetworkService[] = [
  {
    slug: "controle-acces-biometrique",
    name: "Contrôle d'accès biométrique & lecteur biométrique",
    shortName: "Contrôle d'accès biométrique",
    kicker: "Contrôle d'accès",
    headline: "L'empreinte ou le visage comme clé : impossible à prêter ou à perdre",
    summary:
      "Nous installons des lecteurs biométriques à empreinte digitale ou à reconnaissance faciale pour sécuriser les accès sensibles de votre entreprise : salles serveurs, caisses, entrepôts, laboratoires, directions.",
    intro:
      "Un badge peut se prêter, se perdre ou se copier ; une empreinte ou un visage, non. Le contrôle d'accès biométrique garantit que la personne qui entre est bien celle qui est autorisée. Nous choisissons le type de lecteur adapté à chaque porte (empreinte, visage, ou combinaison badge et biométrie), l'installons avec la serrure ou la gâche électrique correspondante et l'intégrons au logiciel de gestion des accès.",
    metaTitle: "Contrôle d'Accès Biométrique Abidjan - Empreinte & Visage",
    metaDescription:
      "Contrôle d'accès biométrique à Abidjan : lecteur empreinte digitale, reconnaissance faciale, gestion des accès. Installation en Côte d'Ivoire. Devis gratuit 48h.",
    keywords:
      "contrôle d'accès biométrique, lecteur biométrique, lecteur d'empreinte digitale, reconnaissance faciale entreprise, biométrie Abidjan",
    actions: [
      "Choix des lecteurs : empreinte digitale, reconnaissance faciale ou mixte",
      "Installation sur portes, tourniquets ou portails",
      "Raccordement à la serrure, à la gâche ou à la ventouse électrique",
      "Enrôlement des utilisateurs et gestion des droits par zone et horaire",
      "Journal des passages consultable à tout moment",
      "Intégration au système de pointage si besoin",
    ],
    benefits: [
      "Aucun badge à gérer, perdre ou remplacer",
      "Une identification fiable de chaque personne",
      "Une traçabilité complète des accès aux zones sensibles",
      "Un système combinable avec le pointage des heures de présence",
      "Une technologie adaptée aux conditions climatiques d'Abidjan (humidité, chaleur)",
    ],
    faq: [
      {
        question: "Empreinte digitale ou reconnaissance faciale ?",
        answer:
          "L'empreinte est économique et éprouvée. La reconnaissance faciale est sans contact, plus rapide aux heures de pointe et fonctionne avec des gants. Nous vous conseillons selon le flux de personnes et l'environnement.",
      },
      {
        question: "Que se passe-t-il en cas de coupure de courant ?",
        answer:
          "Les lecteurs et serrures sont secourus par une alimentation avec batterie. Le comportement de chaque porte en cas de coupure (ouverte ou fermée) est défini selon les règles de sécurité et d'évacuation.",
      },
      {
        question: "Les données biométriques sont-elles protégées ?",
        answer:
          "Les données biométriques sont des données personnelles sensibles. Nous privilégions des équipements qui stockent des modèles chiffrés plutôt que des images, et limitons les accès à l'administration du système.",
      },
      {
        question: "Combien de personnes un lecteur biométrique peut-il enregistrer ?",
        answer:
          "Les lecteurs professionnels stockent entre 1 000 et 10 000 empreintes ou visages selon le modèle. Nous dimensionnons la capacité en fonction de vos effectifs actuels et de votre croissance prévue.",
      },
      {
        question: "La reconnaissance faciale fonctionne-t-elle avec un masque ou des lunettes ?",
        answer:
          "Les lecteurs récents intègrent des algorithmes capables de reconnaître un visage avec des lunettes ou un masque chirurgical. Nous testons la fiabilité lors de l'installation et ajustons les seuils si nécessaire.",
      },
      {
        question: "Le contrôle biométrique fonctionne-t-il avec l'humidité d'Abidjan ?",
        answer:
          "Oui. Les lecteurs professionnels que nous installons sont conçus pour fonctionner dans des environnements chauds et humides. Nous sélectionnons des modèles adaptés au climat tropical de la Côte d'Ivoire.",
      },
      {
        question: "Peut-on installer un contrôle biométrique dans une banque ou une pharmacie à Abidjan ?",
        answer:
          "Oui. Les banques, pharmacies, bijouteries et autres locaux à forte valeur sont les premiers bénéficiaires du contrôle biométrique. Nous sécurisons les coffres, les réserves de médicaments et les zones de caisse avec des lecteurs à empreinte ou à reconnaissance faciale.",
      },
    ],
  },
  {
    slug: "controle-acces-entreprise",
    name: "Contrôle d'accès pour entreprise",
    shortName: "Contrôle d'accès entreprise",
    kicker: "Contrôle d'accès",
    headline: "Qui entre, où et quand : gardez le contrôle de vos locaux",
    summary:
      "Nous concevons des systèmes de contrôle d'accès pour les entreprises de toutes tailles : bureaux, sièges, agences, usines, hôtels et établissements de santé, du simple lecteur de badge au système multi-sites centralisé.",
    intro:
      "Les clés mécaniques ne permettent ni de savoir qui est entré, ni de retirer un droit sans changer la serrure. Un système de contrôle d'accès d'entreprise attribue à chaque collaborateur, prestataire ou visiteur des droits précis par porte et par plage horaire, révocables instantanément. Nous partons de vos flux et de vos zones sensibles pour définir les portes à équiper, le type d'identifiant et l'architecture du système.",
    metaTitle: "Contrôle d'Accès Entreprise Abidjan - Badge & Biométrie",
    metaDescription:
      "Système contrôle d'accès entreprise à Abidjan : badges, biométrie, gestion visiteurs, droits par zone et horaire. Installation en Côte d'Ivoire, devis gratuit.",
    keywords:
      "contrôle d'accès entreprise, contrôle d'accès bureau, gestion des accès entreprise, contrôle d'accès Côte d'Ivoire, gestion visiteurs",
    actions: [
      "Étude des flux, des zones sensibles et des portes à équiper",
      "Lecteurs de badges, codes ou biométrie selon le niveau de sécurité",
      "Droits d'accès par personne, par zone et par plage horaire",
      "Gestion des visiteurs et des prestataires",
      "Intégration avec la vidéosurveillance et l'alarme",
      "Administration centralisée de plusieurs sites",
    ],
    benefits: [
      "Des droits retirés en un clic en cas de départ ou de perte de badge",
      "Une traçabilité de tous les passages",
      "Une sécurité adaptée à chaque zone de votre site",
      "Une gestion centralisée de tous vos sites depuis un seul logiciel",
      "Un investissement rentabilisé par la réduction des pertes et des vols internes",
    ],
    faq: [
      {
        question: "Peut-on équiper seulement quelques portes ?",
        answer:
          "Oui. Beaucoup d'entreprises commencent par l'entrée principale et la salle serveurs, puis étendent le système. Nous concevons une solution évolutive.",
      },
      {
        question: "Comment gérer les visiteurs ?",
        answer:
          "Des badges temporaires ou des codes à durée limitée peuvent être attribués aux visiteurs et prestataires, avec un historique de leurs passages.",
      },
      {
        question: "Le système fonctionne-t-il en cas de panne réseau ?",
        answer:
          "Oui. Les contrôleurs de porte conservent les droits en mémoire et continuent de fonctionner de façon autonome, puis se synchronisent au retour du réseau.",
      },
      {
        question: "Quel est le délai d'installation d'un contrôle d'accès ?",
        answer:
          "Pour un site de 5 à 10 portes, comptez généralement une à deux semaines entre la visite technique, la livraison du matériel et la mise en service. Le planning précis dépend du câblage existant et du type de verrouillage choisi.",
      },
      {
        question: "Peut-on intégrer le contrôle d'accès à notre vidéosurveillance existante ?",
        answer:
          "Oui. Nous connectons le système de contrôle d'accès à votre enregistreur vidéo pour associer automatiquement chaque passage à l'image de la caméra correspondante, facilitant les vérifications en cas d'incident.",
      },
      {
        question: "Quel budget prévoir pour un contrôle d'accès d'entreprise à Abidjan ?",
        answer:
          "Le budget dépend du nombre de portes, du type de lecteurs et du verrouillage choisi. Après une visite technique gratuite, nous fournissons un devis précis sous 48h avec plusieurs options adaptées à votre budget.",
      },
      {
        question: "Peut-on gérer les accès des prestataires et livreurs à Abidjan ?",
        answer:
          "Oui. Des badges temporaires ou des codes à durée limitée sont attribués aux visiteurs, prestataires et livreurs. L'historique de leurs passages est conservé et consultable à tout moment par vos responsables.",
      },
    ],
  },
  {
    slug: "badgeuse",
    name: "Badgeuse & pointeuse",
    shortName: "Badgeuse",
    kicker: "Gestion des temps",
    headline: "Un pointage fiable des heures de présence de vos équipes",
    summary:
      "Nous installons des badgeuses et pointeuses à badge, empreinte ou reconnaissance faciale pour enregistrer les heures d'arrivée et de départ de vos collaborateurs, avec export vers vos outils de paie.",
    intro:
      "Les feuilles de présence papier sont longues à traiter et faciles à contester. Une badgeuse enregistre automatiquement les entrées et sorties de chaque collaborateur. Avec un modèle biométrique, le pointage pour un collègue absent devient impossible. Les données sont centralisées et exportables pour le calcul des heures, des retards et des absences.",
    metaTitle: "Pointeuse Biométrique Abidjan - Badgeuse & Gestion Présence",
    metaDescription:
      "Pointeuse biométrique et badgeuse à Abidjan : empreinte, visage ou badge. Suivi présences, retards, export paie. Installation en Côte d'Ivoire, devis gratuit.",
    keywords:
      "badgeuse, pointeuse, pointeuse biométrique, badgeuse Abidjan, gestion des temps de présence, pointage employés Côte d'Ivoire",
    actions: [
      "Choix de la badgeuse : badge, empreinte, visage ou code",
      "Installation aux entrées du personnel",
      "Paramétrage des horaires, équipes et règles de pointage",
      "Centralisation des pointages de plusieurs sites",
      "Rapports de présence, retards et heures travaillées",
      "Export des données vers vos outils de paie",
    ],
    benefits: [
      "Un suivi des présences objectif et incontestable",
      "Un gain de temps pour les RH et la paie",
      "La fin du pointage pour un collègue",
      "Des rapports automatiques de présence et de retards",
      "Une conformité avec le code du travail ivoirien sur le suivi du temps de travail",
    ],
    faq: [
      {
        question: "La badgeuse peut-elle aussi ouvrir la porte ?",
        answer:
          "Oui. Une même borne peut servir de pointeuse et de contrôle d'accès, en commandant l'ouverture de la porte du personnel.",
      },
      {
        question: "Peut-on gérer plusieurs sites ?",
        answer:
          "Oui. Les pointages de toutes vos agences remontent vers un logiciel central, consultable par les RH depuis le siège.",
      },
      {
        question: "Les données sont-elles compatibles avec notre logiciel de paie ?",
        answer:
          "Les pointages sont exportables dans des formats standard. Nous vérifions avec vous le format attendu par votre logiciel de paie.",
      },
      {
        question: "Comment gérer les employés qui travaillent en équipes ou en horaires décalés ?",
        answer:
          "Le logiciel permet de définir des plannings par équipe avec des règles de calcul spécifiques : heures supplémentaires, travail de nuit, week-end. Chaque profil de pointage est paramétré selon votre convention.",
      },
      {
        question: "La badgeuse fonctionne-t-elle sans connexion Internet ?",
        answer:
          "Oui. La badgeuse stocke les pointages en mémoire locale et les synchronise automatiquement dès que la connexion est rétablie. Aucun pointage n'est perdu en cas de coupure réseau.",
      },
      {
        question: "La pointeuse biométrique est-elle adaptée aux grandes entreprises à Abidjan ?",
        answer:
          "Oui. Nous installons des pointeuses capables de gérer plusieurs milliers d'employés, avec des rapports centralisés pour toutes vos agences en Côte d'Ivoire. Le logiciel gère les équipes, les plannings et les heures supplémentaires.",
      },
      {
        question: "Comment éviter le pointage frauduleux entre collègues ?",
        answer:
          "La pointeuse biométrique (empreinte ou reconnaissance faciale) rend le pointage par un collègue physiquement impossible. Chaque pointage est lié à l'identité réelle de l'employé, sans possibilité de substitution.",
      },
    ],
  },
  {
    slug: "serrure-electrique",
    name: "Serrure électrique, gâche & ventouse",
    shortName: "Serrure électrique",
    kicker: "Contrôle d'accès",
    headline: "Le bon verrouillage électrique pour chaque porte",
    summary:
      "Gâches électriques, ventouses électromagnétiques, serrures motorisées : nous choisissons et posons le verrouillage adapté à chaque porte, raccordé à votre contrôle d'accès, interphone ou bouton de sortie.",
    intro:
      "Le lecteur de badge ou d'empreinte ne fait que donner l'ordre d'ouverture : c'est la serrure électrique qui tient la porte fermée. Son choix dépend du type de porte (bois, métal, vitrée), du niveau de sécurité, du sens d'ouverture et des règles d'évacuation. Nous installons le verrouillage, le bouton de sortie, le boîtier bris de glace si nécessaire et l'alimentation secourue.",
    metaTitle: "Serrure Électrique Abidjan - Gâche & Ventouse Magnétique",
    metaDescription:
      "Serrure électrique, gâche et ventouse électromagnétique à Abidjan. Raccordement contrôle d'accès, interphone et visiophone. Installation en Côte d'Ivoire.",
    keywords:
      "serrure électrique, gâche électrique, ventouse électromagnétique, serrure électrique porte, installation serrure électrique Abidjan",
    actions: [
      "Choix du verrouillage selon la porte et l'usage",
      "Pose de gâches, ventouses ou serrures motorisées",
      "Bouton de sortie et boîtier bris de glace",
      "Alimentation secourue par batterie",
      "Raccordement au lecteur, à l'interphone ou au visiophone",
      "Réglage du ferme-porte pour une fermeture fiable",
    ],
    benefits: [
      "Des portes qui se verrouillent automatiquement",
      "Une ouverture à distance depuis l'accueil",
      "Une évacuation possible en toute situation",
      "Un raccordement compatible avec les interphones et visiophones existants",
      "Une durabilité renforcée grâce à du matériel professionnel résistant à l'usage intensif",
    ],
    faq: [
      {
        question: "Gâche électrique ou ventouse ?",
        answer:
          "La gâche s'intègre dans le chambranle et convient à la plupart des portes. La ventouse se pose en applique, sans modifier la serrure existante, et convient bien aux portes vitrées ou à double battant.",
      },
      {
        question: "La porte reste-t-elle fermée pendant une coupure de courant ?",
        answer:
          "Cela dépend du type de verrouillage et des règles d'évacuation. Une alimentation secourue maintient le fonctionnement pendant les coupures, et le mode de sécurité de chaque porte est défini à l'installation.",
      },
      {
        question: "Peut-on ouvrir la porte depuis l'accueil ?",
        answer:
          "Oui, avec un bouton d'ouverture à l'accueil ou un interphone vidéo raccordé à la serrure électrique.",
      },
      {
        question: "Quelle est la durée de vie d'une serrure électrique ?",
        answer:
          "Une serrure électrique de qualité professionnelle dure généralement 5 à 10 ans selon la fréquence de passage. Nous recommandons un contrôle annuel pour vérifier l'usure mécanique et le bon fonctionnement du verrouillage.",
      },
      {
        question: "Peut-on installer une serrure électrique sur une porte existante ?",
        answer:
          "Oui, dans la majorité des cas. Les ventouses se posent en applique sans modifier la porte, et les gâches s'intègrent dans le cadre. Nous vérifions la compatibilité lors de la visite technique.",
      },
      {
        question: "Quelle serrure électrique choisir pour un portail d'entreprise à Abidjan ?",
        answer:
          "Pour un portail lourd ou coulissant, nous recommandons une ventouse électromagnétique haute résistance ou une serrure motorisée. Le choix dépend du poids du portail, de la fréquence de passage et du niveau de sécurité souhaité.",
      },
      {
        question: "La serrure électrique résiste-t-elle aux tentatives d'effraction ?",
        answer:
          "Les ventouses professionnelles exercent une force de maintien de 300 à 600 kg, ce qui rend l'ouverture par la force très difficile. Les gâches renforcées et les serrures motorisées offrent également une résistance élevée à l'effraction.",
      },
    ],
  },
  {
    slug: "controle-acces-ip",
    name: "Contrôle d'accès IP",
    shortName: "Contrôle d'accès IP",
    kicker: "Contrôle d'accès connecté",
    headline: "Un contrôle d'accès en réseau, administrable de partout",
    summary:
      "Le contrôle d'accès IP relie vos lecteurs et contrôleurs au réseau informatique : administration centralisée, ajout de portes et de sites sans recâblage, alertes en temps réel et intégration avec la vidéosurveillance.",
    intro:
      "Les systèmes de contrôle d'accès autonomes se gèrent porte par porte. Un contrôle d'accès IP s'appuie sur votre réseau : tous les contrôleurs remontent vers un logiciel unique, accessible depuis le siège ou à distance. Vous créez ou supprimez un badge pour tous vos sites en une seule opération et recevez une alerte en cas de porte forcée ou laissée ouverte. Nous intégrons le système à votre réseau de manière sécurisée, dans un VLAN dédié.",
    metaTitle: "Contrôle d'Accès IP Multi-Sites Abidjan - Centralisé",
    metaDescription:
      "Contrôle d'accès IP à Abidjan : administration centralisée multi-sites, alertes temps réel et intégration vidéosurveillance. Installation en Côte d'Ivoire.",
    keywords:
      "contrôle d'accès IP, contrôle d'accès en réseau, contrôle d'accès multi-sites, contrôleur de porte IP, contrôle d'accès PoE",
    actions: [
      "Contrôleurs de porte raccordés au réseau, alimentés en PoE si possible",
      "Logiciel de gestion centralisé, accessible à distance",
      "Ajout de portes et de sites sans modifier l'existant",
      "Alertes porte forcée, porte maintenue ouverte, badge refusé",
      "Levée de doute vidéo associée aux événements d'accès",
      "Isolement du système dans un réseau dédié et sécurisé",
    ],
    benefits: [
      "Une administration unique pour toutes vos portes et tous vos sites",
      "Une réaction rapide en cas d'événement anormal",
      "Un système évolutif au rythme de votre croissance",
      "Une intégration native avec la vidéosurveillance IP",
      "Un déploiement possible sur le réseau informatique existant, sans câblage supplémentaire",
    ],
    faq: [
      {
        question: "Faut-il un câblage spécifique ?",
        answer:
          "Les contrôleurs IP se raccordent au réseau informatique, souvent sur le même câblage que vos postes. Nous vérifions la disponibilité des prises et des switchs, et ajoutons le câblage nécessaire.",
      },
      {
        question: "Peut-on gérer plusieurs agences ?",
        answer:
          "Oui. Grâce à l'interconnexion de vos sites, un seul logiciel gère les accès de toutes vos agences.",
      },
      {
        question: "Le contrôle d'accès IP est-il exposé aux cyberattaques ?",
        answer:
          "Comme tout équipement connecté, il doit être sécurisé. Nous l'isolons dans un réseau dédié, changeons les mots de passe par défaut et maintenons les équipements à jour.",
      },
      {
        question: "Le système IP est-il plus cher qu'un système autonome ?",
        answer:
          "Le coût par porte peut être légèrement supérieur, mais l'administration centralisée réduit fortement le temps de gestion au quotidien. Pour un site multi-portes ou multi-agences, le rapport qualité/prix est nettement en faveur de l'IP.",
      },
      {
        question: "Peut-on recevoir des alertes en temps réel sur son téléphone ?",
        answer:
          "Oui. Le logiciel de gestion envoie des notifications en cas de porte forcée, de badge refusé ou de porte laissée ouverte trop longtemps. Vous pouvez aussi consulter l'historique des accès à distance.",
      },
      {
        question: "Le contrôle d'accès IP fonctionne-t-il entre Abidjan et les villes de l'intérieur ?",
        answer:
          "Oui. Dès lors que vos sites disposent d'une connexion Internet (fibre, liaison radio ou satellite), le logiciel centralise les accès de toutes vos agences, qu'elles soient à Abidjan, Bouaké, San Pedro ou ailleurs en Côte d'Ivoire.",
      },
      {
        question: "Peut-on migrer un ancien système de contrôle d'accès vers l'IP ?",
        answer:
          "Oui. Nous réalisons un audit de votre installation existante et proposons une migration progressive : remplacement des contrôleurs, conservation du câblage si possible, et mise en place du logiciel centralisé. L'objectif est de minimiser les interruptions.",
      },
    ],
  },
];

export const CONTROLE_ACCES_SERVICE_BY_SLUG = Object.fromEntries(
  CONTROLE_ACCES_SERVICES.map((s) => [s.slug, s]),
);

export const CONTROLE_ACCES_FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un système de contrôle d'accès ?",
    answer:
      "C'est un ensemble de lecteurs (badge, code, biométrie), de serrures électriques et d'un logiciel qui autorise ou refuse l'ouverture de chaque porte selon la personne et l'horaire, et enregistre tous les passages.",
  },
  {
    question: "Badge ou biométrie ?",
    answer:
      "Le badge est simple et économique ; la biométrie empêche le prêt d'identifiant. On combine souvent les deux : badge pour les portes courantes, biométrie pour les zones sensibles.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous installons et maintenons des systèmes de contrôle d'accès dans toute la Côte d'Ivoire.",
  },
  {
    question: "Le contrôle d'accès peut-il s'intégrer à la vidéosurveillance ?",
    answer:
      "Oui. Chaque événement d'accès peut être associé à l'image de la caméra correspondante, ce qui facilite la vérification en cas d'incident.",
  },
];
