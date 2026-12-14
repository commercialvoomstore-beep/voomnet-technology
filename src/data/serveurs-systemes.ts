import type { FaqEntry, NetworkService } from "./infrastructure-reseaux";

export const SERVEURS_SERVICES: NetworkService[] = [
  {
    slug: "installation-serveur",
    name: "Serveur informatique & installation de serveur",
    shortName: "Installation serveur",
    kicker: "Serveurs & systèmes",
    headline: "Un serveur informatique dimensionné, installé et prêt pour la production",
    summary:
      "Nous fournissons et installons des serveurs informatiques pour les PME et grandes entreprises : serveurs de fichiers, d'applications, de messagerie ou de bases de données, en salle serveur ou en baie.",
    intro:
      "Le serveur héberge vos fichiers, vos applications métiers et vos comptes utilisateurs. Un serveur mal dimensionné ralentit toute l'entreprise ; un serveur mal installé expose vos données. Nous définissons avec vous les besoins (nombre d'utilisateurs, applications, volume de données, disponibilité attendue), choisissons le matériel, puis réalisons l'installation complète : montage en baie, système d'exploitation, stockage redondant, onduleur, sauvegarde et documentation.",
    metaTitle: "Installation Serveur Informatique Abidjan - Rack & Tour",
    metaDescription:
      "Installation serveur informatique à Abidjan : dimensionnement, montage en baie, stockage redondant, onduleur et sauvegarde. Devis gratuit en Côte d'Ivoire.",
    keywords:
      "serveur informatique, installation serveur, serveur entreprise Abidjan, serveur PME Côte d'Ivoire, serveur de fichiers, mise en place serveur",
    actions: [
      "Analyse des besoins : utilisateurs, applications, volume de données",
      "Choix du serveur : tour, rack, stockage, mémoire, redondance",
      "Montage en baie, alimentation secourue et ventilation",
      "Installation du système Windows Server ou Linux",
      "Configuration du stockage en RAID et des partages",
      "Mise en place de la sauvegarde et documentation",
    ],
    benefits: [
      "Un serveur adapté à votre charge actuelle et future",
      "Des données centralisées et protégées",
      "Une installation propre et documentée",
      "Un accompagnement dans le choix entre serveur physique, cloud ou hybride",
      "Un serveur opérationnel rapidement grâce à une installation clé en main",
    ],
    faq: [
      {
        question: "Serveur sur site ou cloud ?",
        answer:
          "Le serveur sur site convient aux applications locales et aux gros volumes de fichiers ; le cloud évite l'achat de matériel. Une approche hybride est souvent la plus pertinente. Nous vous conseillons selon vos usages et votre connexion Internet.",
      },
      {
        question: "Faut-il une salle serveur ?",
        answer:
          "Pas forcément. Une baie fermée, ventilée et protégée par un onduleur suffit souvent pour une PME. Nous adaptons l'installation à vos locaux.",
      },
      {
        question: "Pouvez-vous migrer nos données depuis un ancien serveur ?",
        answer:
          "Oui. Nous planifions la migration des fichiers, des droits et des applications pour basculer avec une interruption minimale.",
      },
      {
        question: "Un onduleur est-il indispensable pour un serveur à Abidjan ?",
        answer:
          "Absolument. Les micro-coupures et les variations de tension sont fréquentes. Un onduleur protège le matériel, évite la corruption de données et laisse le temps d'un arrêt propre ou d'un relais par groupe électrogène.",
      },
      {
        question: "Quelle est la durée de vie moyenne d'un serveur d'entreprise ?",
        answer:
          "Un serveur professionnel dure généralement 4 à 6 ans. Au-delà, les pannes se multiplient et la garantie constructeur expire. Nous anticipons le renouvellement pour éviter les arrêts imprévus.",
      },
      {
        question: "Quel budget prévoir pour un serveur d'entreprise à Abidjan ?",
        answer:
          "Le budget dépend du type de serveur (tour ou rack), de la puissance et du stockage requis. Nous proposons des solutions adaptées à chaque taille d'entreprise, avec un devis détaillé incluant le matériel, l'installation, l'onduleur et la mise en service.",
      },
      {
        question: "Livrez-vous et installez-vous les serveurs partout en Côte d'Ivoire ?",
        answer:
          "Oui. Nous livrons et installons les serveurs à Abidjan et dans les principales villes de Côte d'Ivoire. L'installation inclut le montage physique, la configuration logicielle et la formation de votre équipe technique.",
      },
    ],
  },
  {
    slug: "administration-serveur",
    name: "Administration de serveurs",
    shortName: "Administration serveur",
    kicker: "Serveurs & systèmes",
    headline: "Des serveurs surveillés, à jour et sécurisés en permanence",
    summary:
      "Nous administrons vos serveurs Windows et Linux : supervision, mises à jour de sécurité, gestion des comptes et des droits, contrôle des sauvegardes et intervention en cas d'incident.",
    intro:
      "Un serveur installé n'est pas un serveur géré. Sans administration régulière, les mises à jour s'accumulent, les disques se remplissent, les sauvegardes échouent sans que personne ne le remarque. Nous prenons en charge l'administration de vos serveurs, sur site ou dans le cloud, avec une supervision qui alerte avant que le problème ne devienne une panne. Cette prestation peut s'intégrer à notre offre d'infogérance.",
    metaTitle: "Administration Serveur Abidjan - Windows & Linux",
    metaDescription:
      "Administration serveur Windows et Linux à Abidjan : supervision, mises à jour, gestion comptes et sauvegardes. Support IT 24/7 en Côte d'Ivoire. Devis gratuit.",
    keywords:
      "administration serveur, administrateur système, gestion serveur entreprise, supervision serveur, maintenance serveur Abidjan",
    actions: [
      "Supervision des ressources, services et disques",
      "Application des mises à jour et correctifs de sécurité",
      "Gestion des utilisateurs, groupes et droits d'accès",
      "Contrôle quotidien des sauvegardes",
      "Analyse des journaux et des alertes",
      "Intervention à distance ou sur site en cas d'incident",
    ],
    benefits: [
      "Des pannes anticipées plutôt que subies",
      "Des serveurs protégés contre les failles connues",
      "Une équipe d'administrateurs sans recrutement interne",
      "Un budget prévisible grâce à un contrat mensuel ou annuel",
      "Une réactivité garantie avec des délais d'intervention contractuels",
    ],
    faq: [
      {
        question: "Administrez-vous des serveurs que vous n'avez pas installés ?",
        answer:
          "Oui. Nous commençons par un audit pour inventorier et documenter les serveurs, puis prenons en charge leur administration.",
      },
      {
        question: "L'administration se fait-elle à distance ?",
        answer:
          "La majorité des tâches se font à distance via un accès sécurisé. Nous intervenons sur site lorsque c'est nécessaire, à Abidjan et en Côte d'Ivoire.",
      },
      {
        question: "Gérez-vous aussi les serveurs dans le cloud ?",
        answer:
          "Oui, nous administrons les serveurs physiques, virtuels et hébergés dans le cloud.",
      },
      {
        question: "Que se passe-t-il en cas de panne la nuit ou le week-end ?",
        answer:
          "Selon votre contrat, nos outils de supervision détectent l'incident et nous alertent. Nous intervenons à distance pour résoudre le problème ou, si nécessaire, nous organisons un déplacement sur site.",
      },
      {
        question: "Pouvez-vous administrer un seul serveur ou faut-il un parc complet ?",
        answer:
          "Nous nous adaptons à votre situation. Que vous ayez un seul serveur ou une dizaine, nous proposons un niveau de service adapté à la taille de votre infrastructure.",
      },
      {
        question: "Comment surveillez-vous les serveurs de vos clients à Abidjan ?",
        answer:
          "Nous utilisons des outils de supervision qui remontent des alertes en temps réel : espace disque, charge processeur, état des services et tentatives d'accès suspectes. Cette surveillance proactive permet d'intervenir avant que l'incident ne touche les utilisateurs.",
      },
      {
        question: "Quel est le délai d'intervention en cas de panne serveur ?",
        answer:
          "Selon votre contrat, nous intervenons à distance dans l'heure et sur site à Abidjan sous quelques heures. Les incidents critiques sont traités en priorité, y compris en dehors des heures de bureau.",
      },
    ],
  },
  {
    slug: "serveur-windows",
    name: "Serveur Windows",
    shortName: "Serveur Windows",
    kicker: "Serveurs & systèmes",
    headline: "Windows Server, Active Directory et services Microsoft pour votre entreprise",
    summary:
      "Nous installons et administrons des serveurs Windows Server : Active Directory, stratégies de groupe, serveur de fichiers, services d'impression, bureau à distance et intégration avec Microsoft 365.",
    intro:
      "Windows Server reste la base de nombreux systèmes d'information d'entreprise. L'Active Directory centralise les comptes et les droits de tous les utilisateurs et ordinateurs, les stratégies de groupe appliquent les mêmes règles de sécurité partout, et le serveur de fichiers organise le partage des documents. Nous déployons ces services selon les bonnes pratiques et les relions à Microsoft 365 lorsque vous l'utilisez.",
    metaTitle: "Active Directory Abidjan - Serveur Windows Entreprise",
    metaDescription:
      "Active Directory et Windows Server à Abidjan : GPO, serveur de fichiers, RDS et intégration Microsoft 365. Installation et support en Côte d'Ivoire.",
    keywords:
      "serveur Windows, Windows Server, Active Directory, contrôleur de domaine, GPO, serveur de fichiers Windows, Windows Server Abidjan",
    actions: [
      "Installation de Windows Server et des licences associées",
      "Active Directory, DNS et DHCP",
      "Stratégies de groupe pour la sécurité des postes",
      "Serveur de fichiers avec droits par service",
      "Bureau à distance et applications publiées",
      "Synchronisation des comptes avec Microsoft 365",
    ],
    benefits: [
      "Une gestion centralisée des utilisateurs et des ordinateurs",
      "Des règles de sécurité appliquées partout",
      "Un environnement Microsoft cohérent du poste au cloud",
      "Un départ de collaborateur géré en quelques clics grâce à l'annuaire centralisé",
      "Une politique de mot de passe et de verrouillage appliquée automatiquement à tous les postes",
    ],
    faq: [
      {
        question: "Pourquoi un Active Directory ?",
        answer:
          "Il permet de créer un compte unique par utilisateur, valable sur tous les ordinateurs et services, et de retirer tous ses accès en une seule action lors d'un départ.",
      },
      {
        question: "Peut-on migrer depuis une ancienne version de Windows Server ?",
        answer:
          "Oui. Les versions qui ne reçoivent plus de mises à jour de sécurité doivent être remplacées ; nous planifions la migration sans perte de données.",
      },
      {
        question: "Fournissez-vous les licences ?",
        answer:
          "Oui, nous vous accompagnons sur le choix et la fourniture des licences Windows Server et des licences d'accès client.",
      },
      {
        question: "Combien de temps dure la mise en place d'un Active Directory ?",
        answer:
          "Pour une PME de 20 à 50 postes, comptez quelques jours entre l'installation, la configuration des stratégies et l'intégration des postes. La bascule est planifiée pour limiter la gêne des équipes.",
      },
      {
        question: "Peut-on utiliser Active Directory avec Microsoft 365 ?",
        answer:
          "Oui, la synchronisation Azure AD Connect permet aux collaborateurs d'utiliser le même identifiant pour le réseau local et les services cloud Microsoft 365, simplifiant la gestion quotidienne.",
      },
      {
        question: "Active Directory est-il nécessaire pour une PME de 10 postes à Abidjan ?",
        answer:
          "Dès 10 postes, l'Active Directory simplifie considérablement la gestion : un seul compte par utilisateur, des droits d'accès centralisés et la possibilité de bloquer tous les accès d'un collaborateur en un clic. C'est un investissement vite rentabilisé en temps d'administration.",
      },
      {
        question: "Pouvez-vous reprendre la gestion d'un serveur Windows existant ?",
        answer:
          "Oui. Nous auditons votre serveur Windows existant, documentons la configuration en place, corrigeons les problèmes identifiés et prenons en charge l'administration courante, que nous l'ayons installé ou non.",
      },
    ],
  },
  {
    slug: "serveur-linux",
    name: "Serveur Linux",
    shortName: "Serveur Linux",
    kicker: "Serveurs & systèmes",
    headline: "Des serveurs Linux robustes pour vos applications et services web",
    summary:
      "Nous installons et administrons des serveurs Linux (Ubuntu, Debian, Red Hat et dérivés) pour vos applications web, bases de données, messagerie, IPBX, supervision et services réseau.",
    intro:
      "Linux est réputé pour sa stabilité, sa sécurité et l'absence de coût de licence pour de nombreuses distributions. Il fait tourner une grande partie des serveurs web, des bases de données et des outils d'infrastructure. Nous déployons vos serveurs Linux avec une configuration durcie, des services correctement isolés et une supervision adaptée, sur matériel physique, en machine virtuelle ou dans le cloud.",
    metaTitle: "Serveur Linux Entreprise Abidjan - Ubuntu & Debian",
    metaDescription:
      "Serveur Linux entreprise à Abidjan : Ubuntu, Debian, Red Hat. Hébergement web, bases de données et services réseau. Installation sécurisée en Côte d'Ivoire.",
    keywords:
      "serveur Linux, administration Linux, serveur Ubuntu, serveur Debian, Red Hat entreprise, hébergement application Linux Abidjan",
    actions: [
      "Choix de la distribution selon vos applications",
      "Installation et durcissement de la configuration",
      "Serveurs web, bases de données et conteneurs",
      "Pare-feu local, accès SSH sécurisé et journaux",
      "Mises à jour et supervision",
      "Sauvegarde des données et des configurations",
    ],
    benefits: [
      "Une plateforme stable et performante",
      "Des coûts de licence réduits",
      "Une sécurité renforcée dès l'installation",
      "Un large écosystème de logiciels open source pour tous les besoins métiers",
      "Une consommation de ressources optimisée pour des performances élevées même sur du matériel modeste",
    ],
    faq: [
      {
        question: "Linux ou Windows Server ?",
        answer:
          "Le choix dépend de vos applications : certaines ne fonctionnent que sous Windows, d'autres sont conçues pour Linux. Beaucoup d'entreprises utilisent les deux. Nous vous conseillons selon vos logiciels.",
      },
      {
        question: "Linux est-il gratuit ?",
        answer:
          "De nombreuses distributions sont gratuites. Certaines distributions d'entreprise proposent un support éditeur payant, utile pour les applications critiques.",
      },
      {
        question: "Pouvez-vous héberger notre site ou application web ?",
        answer:
          "Oui, sur un serveur Linux dans vos locaux ou dans le cloud, avec certificat de sécurité, sauvegardes et supervision.",
      },
      {
        question: "Comment sécurisez-vous un serveur Linux ?",
        answer:
          "Nous appliquons un durcissement complet dès l'installation : désactivation des services inutiles, pare-feu local, accès SSH par clé uniquement, mises à jour automatiques et journalisation centralisée.",
      },
      {
        question: "Administrez-vous des conteneurs Docker ?",
        answer:
          "Oui. Nous déployons et gérons des applications conteneurisées sur vos serveurs Linux, avec supervision, mises à jour et sauvegardes adaptées à cet environnement.",
      },
      {
        question: "Quel serveur Linux choisir pour héberger un site web à Abidjan ?",
        answer:
          "Pour un site web d'entreprise, nous recommandons Ubuntu Server ou Debian, avec un serveur web Nginx ou Apache, un certificat SSL et une sauvegarde automatique. Nous dimensionnons le serveur selon le trafic attendu et le type d'application.",
      },
      {
        question: "Proposez-vous la maintenance de serveurs Linux existants ?",
        answer:
          "Oui. Nous prenons en charge la maintenance de serveurs Linux que nous n'avons pas installés : mises à jour de sécurité, supervision, résolution d'incidents et optimisation des performances.",
      },
    ],
  },
  {
    slug: "virtualisation-serveur",
    name: "Virtualisation de serveurs",
    shortName: "Virtualisation",
    kicker: "Serveurs & systèmes",
    headline: "Plusieurs serveurs sur une même machine, plus souples et plus faciles à protéger",
    summary:
      "Nous mettons en place la virtualisation de vos serveurs avec VMware, Proxmox ou Hyper-V : consolidation, haute disponibilité, sauvegarde des machines virtuelles et migration de vos serveurs physiques.",
    intro:
      "La virtualisation fait fonctionner plusieurs serveurs virtuels sur un même serveur physique. Vous réduisez le nombre de machines à acheter, alimenter et refroidir, vous créez un nouveau serveur en quelques minutes et vous sauvegardez un serveur entier d'un seul bloc. Avec plusieurs hôtes et un stockage partagé, une machine virtuelle peut redémarrer automatiquement sur un autre hôte en cas de panne.",
    metaTitle: "Virtualisation Serveur Abidjan - VMware, Proxmox & Hyper-V",
    metaDescription:
      "Virtualisation serveur à Abidjan : VMware, Proxmox et Hyper-V. Consolidation, haute disponibilité et migration P2V. Devis gratuit en Côte d'Ivoire.",
    keywords:
      "virtualisation serveur, VMware, Proxmox, Hyper-V, machine virtuelle entreprise, haute disponibilité, consolidation serveurs",
    actions: [
      "Étude des serveurs existants et de la charge",
      "Choix de l'hyperviseur : VMware, Proxmox ou Hyper-V",
      "Installation des hôtes et du stockage",
      "Migration des serveurs physiques en machines virtuelles",
      "Haute disponibilité et répartition de charge",
      "Sauvegarde et réplication des machines virtuelles",
    ],
    benefits: [
      "Moins de matériel, moins d'énergie, moins de maintenance",
      "De nouveaux serveurs disponibles en quelques minutes",
      "Une reprise plus rapide après une panne",
      "Une isolation entre les services qui renforce la sécurité",
      "Une réduction significative de la consommation électrique et de la climatisation en salle serveur",
    ],
    faq: [
      {
        question: "Quel hyperviseur choisir ?",
        answer:
          "VMware est très répandu en entreprise, Hyper-V s'intègre naturellement aux environnements Microsoft et Proxmox est une solution open source sans coût de licence. Nous comparons selon votre budget et vos besoins.",
      },
      {
        question: "La virtualisation est-elle utile pour une PME ?",
        answer:
          "Oui. Même avec un seul serveur physique, la virtualisation simplifie la sauvegarde, la restauration et l'ajout de nouveaux services.",
      },
      {
        question: "Peut-on virtualiser nos serveurs actuels ?",
        answer:
          "Oui. Nous convertissons vos serveurs physiques en machines virtuelles et planifions la bascule pour limiter l'interruption.",
      },
      {
        question: "Que se passe-t-il si le serveur physique tombe en panne ?",
        answer:
          "En haute disponibilité, les machines virtuelles redémarrent automatiquement sur un autre hôte. Sans haute disponibilité, la restauration depuis une sauvegarde est plus rapide qu'avec un serveur physique classique.",
      },
      {
        question: "Faut-il un serveur puissant pour virtualiser ?",
        answer:
          "Le serveur doit avoir assez de mémoire et de processeur pour héberger toutes les machines virtuelles prévues. Nous dimensionnons le matériel avec une marge de croissance pour éviter de saturer l'hôte.",
      },
      {
        question: "La virtualisation est-elle adaptée aux entreprises en Côte d'Ivoire ?",
        answer:
          "Oui. La virtualisation réduit le nombre de machines physiques et donc la consommation électrique, un avantage important face aux coûts énergétiques. Elle simplifie aussi la sauvegarde et la reprise après sinistre, essentielles dans un contexte de coupures de courant fréquentes.",
      },
      {
        question: "Peut-on virtualiser un serveur sans interruption de service ?",
        answer:
          "La conversion d'un serveur physique en machine virtuelle nécessite un arrêt planifié, mais de courte durée. Nous planifions la bascule en dehors des heures de production pour minimiser l'impact sur votre activité.",
      },
    ],
  },
  {
    slug: "nas-entreprise",
    name: "NAS entreprise",
    shortName: "NAS entreprise",
    kicker: "Stockage",
    headline: "Un stockage partagé simple et fiable pour vos fichiers",
    summary:
      "Le NAS (Network Attached Storage) centralise les fichiers de l'entreprise sur le réseau. Nous installons des NAS professionnels avec disques redondants, droits par utilisateur, accès à distance et sauvegarde.",
    intro:
      "Les fichiers éparpillés sur les ordinateurs et les clés USB se perdent et ne sont jamais sauvegardés correctement. Un NAS d'entreprise réunit tous les documents partagés en un seul endroit, protégé par des disques redondants et accessible selon les droits de chacun. Il peut aussi servir de cible de sauvegarde pour vos postes et serveurs, et se répliquer vers un second NAS ou vers le cloud.",
    metaTitle: "NAS Entreprise Abidjan - Stockage Réseau & Sauvegarde",
    metaDescription:
      "NAS entreprise à Abidjan : stockage réseau partagé, disques redondants RAID, accès distant sécurisé et réplication. Installation en Côte d'Ivoire. Devis gratuit.",
    keywords:
      "NAS entreprise, NAS Synology, NAS QNAP, stockage partagé entreprise, serveur de fichiers NAS, NAS Abidjan",
    actions: [
      "Dimensionnement de la capacité et choix des disques",
      "Configuration RAID pour la tolérance aux pannes",
      "Dossiers partagés et droits par service",
      "Accès à distance sécurisé",
      "Sauvegarde des postes et serveurs vers le NAS",
      "Réplication vers un second site ou le cloud",
    ],
    benefits: [
      "Tous les fichiers de l'entreprise au même endroit",
      "Une panne de disque sans perte de données",
      "Une solution économique et simple à administrer",
      "Un accès à vos fichiers depuis l'extérieur, en toute sécurité",
      "Une mise en place rapide sans compétences techniques internes requises",
    ],
    faq: [
      {
        question: "Un NAS remplace-t-il une sauvegarde ?",
        answer:
          "Non. Le RAID protège contre la panne d'un disque, pas contre une suppression, un rançongiciel ou un incendie. Le NAS doit lui-même être sauvegardé vers un autre support ou un autre site.",
      },
      {
        question: "NAS ou serveur de fichiers ?",
        answer:
          "Le NAS est plus simple et économique pour le partage de fichiers. Un serveur est préférable si vous avez aussi besoin d'un Active Directory ou d'applications métiers.",
      },
      {
        question: "Peut-on accéder aux fichiers depuis l'extérieur ?",
        answer:
          "Oui, via un accès sécurisé ou un VPN, sans exposer directement le NAS sur Internet.",
      },
      {
        question: "Que se passe-t-il si un disque du NAS tombe en panne ?",
        answer:
          "Grâce au RAID, le NAS continue de fonctionner normalement. Nous remplaçons le disque défaillant et la reconstruction se fait automatiquement, sans perte de données ni interruption de service.",
      },
      {
        question: "Quelle capacité de stockage choisir pour mon NAS ?",
        answer:
          "Nous estimons le volume actuel de vos fichiers et la croissance prévisible sur 3 à 5 ans. Nous recommandons aussi de prévoir un espace supplémentaire pour les sauvegardes locales des postes et serveurs.",
      },
      {
        question: "Quelle marque de NAS recommandez-vous pour une entreprise à Abidjan ?",
        answer:
          "Nous travaillons principalement avec Synology et QNAP, qui offrent une interface simple, des applications intégrées et une fiabilité éprouvée. Le choix dépend du nombre d'utilisateurs, du volume de données et des fonctionnalités souhaitées.",
      },
      {
        question: "Le NAS fonctionne-t-il en cas de coupure de courant ?",
        answer:
          "Sans onduleur, le NAS s'éteint à la coupure. Nous connectons systématiquement le NAS à un onduleur qui lui laisse le temps de s'arrêter proprement, protégeant ainsi les données et les disques contre la corruption.",
      },
    ],
  },
  {
    slug: "sauvegarde-informatique",
    name: "Sauvegarde informatique & solution de sauvegarde",
    shortName: "Sauvegarde informatique",
    kicker: "Protection des données",
    headline: "Des sauvegardes qui permettent vraiment de restaurer vos données",
    summary:
      "Nous mettons en place des solutions de sauvegarde informatique pour vos serveurs, postes et données Microsoft 365 : sauvegarde locale, externalisée et hors ligne, avec tests de restauration réguliers.",
    intro:
      "Panne matérielle, erreur humaine, vol, incendie ou rançongiciel : la sauvegarde est la dernière ligne de défense de vos données. Une bonne solution de sauvegarde respecte la règle 3-2-1 : trois copies des données, sur deux supports différents, dont une hors site. Elle inclut au moins une copie protégée contre la modification, pour résister aux rançongiciels, et surtout des tests de restauration, sans lesquels personne ne sait si la sauvegarde fonctionne vraiment.",
    metaTitle: "Sauvegarde Informatique Abidjan - Backup & Récupération",
    metaDescription:
      "Sauvegarde informatique entreprise à Abidjan : backup local et cloud, protection anti-ransomware, récupération de données. Devis gratuit en Côte d'Ivoire.",
    keywords:
      "sauvegarde informatique, solution de sauvegarde, sauvegarde entreprise Abidjan, sauvegarde externalisée, sauvegarde serveur, sauvegarde Microsoft 365",
    actions: [
      "Inventaire des données critiques et des objectifs de restauration",
      "Sauvegarde des serveurs, machines virtuelles et postes",
      "Sauvegarde des données Microsoft 365",
      "Copie externalisée sur un autre site ou dans le cloud",
      "Copie immuable ou hors ligne contre les rançongiciels",
      "Tests de restauration et rapports réguliers",
    ],
    benefits: [
      "Des données récupérables après n'importe quel incident",
      "Une protection efficace contre les rançongiciels",
      "Des sauvegardes vérifiées, pas seulement lancées",
      "Une restauration possible en quelques heures, pas en quelques jours",
      "Des rapports de sauvegarde réguliers pour une visibilité complète sur la protection de vos données",
    ],
    faq: [
      {
        question: "Qu'est-ce que la règle 3-2-1 ?",
        answer:
          "Conserver trois copies de vos données, sur deux types de supports différents, dont une copie hors du site principal. C'est la base d'une stratégie de sauvegarde fiable.",
      },
      {
        question: "Microsoft 365 sauvegarde-t-il mes données ?",
        answer:
          "Microsoft assure la disponibilité du service, mais une suppression ou un chiffrement par un utilisateur peut se propager. Une sauvegarde indépendante de vos boîtes mail et fichiers est recommandée.",
      },
      {
        question: "À quelle fréquence tester la restauration ?",
        answer:
          "Des tests réguliers, au moins plusieurs fois par an et après chaque changement important, permettent de s'assurer que les sauvegardes sont exploitables.",
      },
      {
        question: "Combien de temps faut-il pour restaurer un serveur complet ?",
        answer:
          "Cela dépend du volume de données et du support utilisé. Avec une sauvegarde locale sur NAS, un serveur standard peut être restauré en quelques heures. Une copie externalisée dans le cloud prend plus de temps selon le débit Internet.",
      },
      {
        question: "Comment protéger les sauvegardes contre les rançongiciels ?",
        answer:
          "Nous mettons en place au moins une copie immuable, c'est-à-dire non modifiable pendant une durée définie, et une copie hors ligne ou hors réseau. Un rançongiciel ne peut pas chiffrer ce qu'il ne peut pas atteindre.",
      },
      {
        question: "Sauvegardez-vous les données des entreprises à Abidjan vers le cloud ?",
        answer:
          "Oui. Nous configurons une copie externalisée de vos données vers un cloud sécurisé, en complément de la sauvegarde locale. Cette copie hors site protège vos données même en cas de sinistre dans vos locaux (incendie, inondation, vol).",
      },
      {
        question: "Comment vérifiez-vous que les sauvegardes fonctionnent correctement ?",
        answer:
          "Nous effectuons des tests de restauration réguliers et vous remettons un rapport. Un test de restauration est la seule façon de confirmer que vos sauvegardes sont réellement exploitables le jour où vous en avez besoin.",
      },
    ],
  },
  {
    slug: "cybersecurite-entreprise",
    name: "Cybersécurité entreprise",
    shortName: "Cybersécurité",
    kicker: "Sécurité informatique",
    headline: "Protégez votre entreprise contre les cyberattaques",
    summary:
      "Rançongiciels, hameçonnage, vol de données : nous renforçons la cybersécurité de votre entreprise avec un audit, la protection des postes et serveurs, la sécurisation des accès et la sensibilisation de vos équipes.",
    intro:
      "Les PME sont aujourd'hui des cibles fréquentes, car souvent moins protégées. Une cyberattaque peut paralyser l'activité pendant des jours. La cybersécurité ne repose pas sur un seul produit mais sur un ensemble de mesures : mises à jour, antivirus de nouvelle génération, authentification forte, pare-feu, sauvegardes protégées et vigilance des utilisateurs. Nous commençons par un audit pour identifier vos points faibles, puis mettons en œuvre un plan d'action priorisé.",
    metaTitle: "Cybersécurité Entreprise Abidjan - Audit & Protection IT",
    metaDescription:
      "Cybersécurité entreprise à Abidjan : audit sécurité, antivirus EDR, pare-feu, authentification forte et sensibilisation. Protection IT en Côte d'Ivoire.",
    keywords:
      "cybersécurité entreprise, sécurité informatique entreprise, protection rançongiciel, audit cybersécurité Abidjan, EDR, authentification multifacteur",
    actions: [
      "Audit de sécurité et plan d'action priorisé",
      "Protection des postes et serveurs (antivirus, EDR)",
      "Authentification multifacteur sur les accès sensibles",
      "Gestion des mises à jour et des correctifs",
      "Sécurisation de la messagerie contre le hameçonnage",
      "Sensibilisation des collaborateurs",
    ],
    benefits: [
      "Un risque de cyberattaque nettement réduit",
      "Une reprise plus rapide en cas d'incident",
      "Des équipes capables de repérer les tentatives d'arnaque",
      "Une conformité renforcée avec les bonnes pratiques de sécurité informatique",
      "Une sensibilisation des collaborateurs qui transforme chaque employé en première ligne de défense",
    ],
    faq: [
      {
        question: "Par quoi commencer ?",
        answer:
          "Par un audit : il identifie les failles les plus critiques et permet de traiter d'abord les mesures qui réduisent le plus le risque, comme l'authentification multifacteur et les sauvegardes protégées.",
      },
      {
        question: "Un antivirus suffit-il ?",
        answer:
          "Non. L'antivirus est une couche parmi d'autres. Les attaques passent souvent par un mot de passe volé ou un e-mail piégé : la sécurité doit couvrir les accès, la messagerie, le réseau et les sauvegardes.",
      },
      {
        question: "Que faire en cas de cyberattaque ?",
        answer:
          "Isolez les machines touchées du réseau, ne payez pas de rançon dans l'urgence et contactez-nous rapidement pour contenir l'attaque et restaurer les données.",
      },
      {
        question: "Les PME en Côte d'Ivoire sont-elles vraiment ciblées par les cyberattaques ?",
        answer:
          "Oui. Les PME sont des cibles de choix car elles sont souvent moins protégées que les grandes entreprises. Les attaques par hameçonnage et les rançongiciels ne font pas de distinction de taille ou de pays.",
      },
      {
        question: "Que comprend un audit de cybersécurité ?",
        answer:
          "Nous examinons vos mots de passe, vos mises à jour, vos sauvegardes, la configuration du réseau et des postes, les accès à distance et la sensibilisation de vos équipes. Vous recevez un rapport avec les actions prioritaires classées par niveau de risque.",
      },
      {
        question: "Proposez-vous des formations en cybersécurité pour les employés à Abidjan ?",
        answer:
          "Oui. Nous organisons des sessions de sensibilisation adaptées à vos équipes : reconnaissance des e-mails de hameçonnage, bonnes pratiques de mot de passe, réflexes en cas de comportement suspect. La formation des utilisateurs est l'un des leviers les plus efficaces pour réduire les risques.",
      },
      {
        question: "Comment protéger une entreprise contre les rançongiciels en Côte d'Ivoire ?",
        answer:
          "La protection repose sur plusieurs couches : antivirus de nouvelle génération (EDR) sur chaque poste, sauvegardes immuables, filtrage des e-mails, mises à jour systématiques et sensibilisation des utilisateurs. Nous mettons en place l'ensemble et vérifions régulièrement que chaque couche fonctionne.",
      },
    ],
  },
  {
    slug: "firewall-entreprise",
    name: "Firewall entreprise",
    shortName: "Firewall entreprise",
    kicker: "Sécurité réseau",
    headline: "Un pare-feu de nouvelle génération pour filtrer ce qui entre et sort",
    summary:
      "Nous installons et configurons des firewalls d'entreprise : filtrage des flux, inspection du trafic, filtrage web, prévention d'intrusion, segmentation du réseau et accès VPN sécurisés.",
    intro:
      "La box opérateur ne protège pas un réseau d'entreprise. Un firewall de nouvelle génération contrôle chaque flux entre Internet et votre réseau, mais aussi entre les différentes parties de votre réseau. Il bloque les sites malveillants, détecte les tentatives d'intrusion, applique des règles par application et par utilisateur, et sert de point d'entrée sécurisé pour les VPN. Sa configuration doit être rigoureuse : un pare-feu trop permissif ne protège rien.",
    metaTitle: "Firewall Entreprise Abidjan - Pare-feu & Sécurité Réseau",
    metaDescription:
      "Firewall entreprise à Abidjan : pare-feu nouvelle génération, filtrage web, IPS, segmentation réseau et VPN. Installation et support en Côte d'Ivoire.",
    keywords:
      "firewall entreprise, pare-feu entreprise, firewall nouvelle génération, UTM, pare-feu Abidjan, filtrage web entreprise",
    actions: [
      "Choix du firewall selon le débit et le nombre d'utilisateurs",
      "Politique de filtrage fermée par défaut",
      "Filtrage web et contrôle des applications",
      "Prévention d'intrusion et antivirus de flux",
      "Segmentation du réseau interne",
      "Haute disponibilité et revue régulière des règles",
    ],
    benefits: [
      "Un réseau protégé des menaces venant d'Internet",
      "Une propagation limitée en cas d'infection interne",
      "Une visibilité sur l'usage d'Internet dans l'entreprise",
      "Une journalisation complète pour analyser les incidents de sécurité",
      "Un contrôle précis de la bande passante pour optimiser les performances des applications métiers",
    ],
    faq: [
      {
        question: "La box de l'opérateur ne suffit-elle pas ?",
        answer:
          "Non. La box offre une protection de base. Un firewall d'entreprise inspecte le trafic, filtre les menaces, segmente le réseau et journalise les événements.",
      },
      {
        question: "Faut-il un firewall dans chaque agence ?",
        answer:
          "Oui, chaque site relié à Internet doit être protégé. Les firewalls des agences servent aussi à établir les VPN vers le siège.",
      },
      {
        question: "Gérez-vous la configuration dans le temps ?",
        answer:
          "Oui. Les règles, les mises à jour et les journaux doivent être suivis. Nous pouvons administrer votre firewall dans le cadre d'un contrat.",
      },
      {
        question: "Comment choisir entre un firewall matériel et un firewall logiciel ?",
        answer:
          "Pour une entreprise, un firewall matériel dédié est recommandé : il est plus performant, plus fiable et conçu pour traiter le trafic réseau sans ralentir les postes. Nous le dimensionnons selon votre débit et votre nombre d'utilisateurs.",
      },
      {
        question: "Le firewall peut-il bloquer les réseaux sociaux pendant les heures de travail ?",
        answer:
          "Oui. Le filtrage web permet de restreindre ou bloquer des catégories de sites par groupe d'utilisateurs ou par horaire, selon la politique de votre entreprise.",
      },
      {
        question: "Quelles marques de firewall installez-vous à Abidjan ?",
        answer:
          "Nous travaillons avec les principaux fabricants de firewalls d'entreprise : Fortinet, Sophos, WatchGuard et pfSense. Le choix dépend de votre débit Internet, du nombre d'utilisateurs et des fonctionnalités requises. Nous vous conseillons la solution la plus adaptée à votre budget.",
      },
      {
        question: "Faut-il remplacer le firewall régulièrement ?",
        answer:
          "Un firewall matériel dure en général 5 à 7 ans. Au-delà, les performances ne suivent plus les débits actuels et les mises à jour de sécurité s'arrêtent. Nous anticipons le renouvellement pour maintenir votre réseau protégé.",
      },
    ],
  },
  {
    slug: "vpn-entreprise",
    name: "VPN entreprise & accès distant",
    shortName: "VPN entreprise",
    kicker: "Sécurité réseau",
    headline: "Un accès sécurisé au réseau de l'entreprise, depuis n'importe où",
    summary:
      "Nous mettons en place des VPN d'entreprise pour vos collaborateurs en télétravail, en déplacement ou en agence : accès chiffré, authentification forte et droits limités aux ressources nécessaires.",
    intro:
      "Accéder aux fichiers et applications de l'entreprise depuis l'extérieur ne doit pas ouvrir une porte aux attaquants. Le VPN d'entreprise crée un tunnel chiffré entre l'ordinateur du collaborateur et votre réseau. Associé à une authentification multifacteur et à des règles d'accès par profil, il garantit que seuls les bons utilisateurs accèdent aux bonnes ressources. Pour relier des sites entiers entre eux, consultez aussi notre page VPN site à site.",
    metaTitle: "VPN Entreprise Abidjan - Accès Distant Sécurisé",
    metaDescription:
      "VPN entreprise à Abidjan : accès distant sécurisé pour télétravail, authentification multifacteur et chiffrement. Installation VPN en Côte d'Ivoire.",
    keywords:
      "VPN entreprise, VPN accès distant, VPN télétravail, VPN nomade, accès distant sécurisé, VPN Abidjan",
    actions: [
      "Choix de la solution VPN intégrée au firewall ou dédiée",
      "Authentification multifacteur des utilisateurs",
      "Droits d'accès limités selon le profil",
      "Déploiement des clients VPN sur les postes",
      "Journalisation des connexions",
      "Support des utilisateurs nomades",
    ],
    benefits: [
      "Un télétravail sécurisé et confortable",
      "Des accès révocables instantanément",
      "Aucun service interne exposé directement sur Internet",
      "Une traçabilité complète de toutes les connexions distantes",
      "Une compatibilité avec tous les appareils : ordinateurs, tablettes et smartphones",
    ],
    faq: [
      {
        question: "Quelle différence avec un VPN grand public ?",
        answer:
          "Le VPN grand public masque votre navigation. Le VPN d'entreprise donne accès au réseau interne de l'entreprise de façon sécurisée et contrôlée.",
      },
      {
        question: "Faut-il une authentification multifacteur ?",
        answer:
          "Oui, c'est fortement recommandé : un mot de passe volé ne suffit alors plus pour accéder au réseau.",
      },
      {
        question: "Peut-on relier une agence entière par VPN ?",
        answer:
          "Oui, c'est le VPN site à site, présenté dans notre section Interconnexion de sites.",
      },
      {
        question: "Le VPN ralentit-il la connexion Internet ?",
        answer:
          "Un léger surcoût de chiffrement existe, mais il est imperceptible sur une connexion fibre ou 4G correcte. Le confort d'utilisation reste identique à celui du bureau pour les applications courantes.",
      },
      {
        question: "Comment gérer les accès VPN quand un collaborateur quitte l'entreprise ?",
        answer:
          "Son compte VPN est désactivé immédiatement. Avec un annuaire centralisé comme Active Directory, la suppression de son compte coupe tous ses accès réseau en une seule action.",
      },
      {
        question: "Le VPN fonctionne-t-il bien avec les connexions Internet en Côte d'Ivoire ?",
        answer:
          "Oui. Le VPN ajoute un léger surcoût de chiffrement, mais il reste fluide sur une connexion fibre ou 4G. Pour les sites avec un débit limité, nous optimisons la configuration pour prioriser les applications essentielles dans le tunnel VPN.",
      },
      {
        question: "Peut-on utiliser un VPN d'entreprise sur un smartphone à Abidjan ?",
        answer:
          "Oui. Nous configurons le VPN sur les smartphones iOS et Android de vos collaborateurs. Ils accèdent aux mêmes ressources internes que depuis un ordinateur au bureau, avec la même authentification sécurisée.",
      },
    ],
  },
];

export const SERVEURS_SERVICE_BY_SLUG = Object.fromEntries(
  SERVEURS_SERVICES.map((s) => [s.slug, s]),
);

export const SERVEURS_FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'une infrastructure IT ?",
    answer:
      "C'est l'ensemble des serveurs, du stockage, des systèmes, du réseau et des outils de sécurité qui font fonctionner l'informatique de l'entreprise. Une infrastructure bien conçue est fiable, sécurisée et évolutive.",
  },
  {
    question: "Intervenez-vous pour les PME ?",
    answer:
      "Oui. Nous dimensionnons chaque solution selon la taille de l'entreprise, du simple NAS avec sauvegarde à l'infrastructure virtualisée multi-sites.",
  },
  {
    question: "Intervenez-vous partout en Côte d'Ivoire ?",
    answer:
      "Oui. Basés à Abidjan, nous intervenons sur site dans toute la Côte d'Ivoire et à distance pour l'administration courante.",
  },
  {
    question: "Proposez-vous un suivi après l'installation ?",
    answer:
      "Oui. Nous assurons l'administration, la supervision et la maintenance de vos serveurs et systèmes, dans le cadre d'un contrat ou de notre offre d'infogérance.",
  },
];
