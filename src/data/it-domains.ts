export type ServiceEntry = {
  slug: string;
  name: string;
  kicker: string;
  headline: string;
  summary: string;
  intro: string;
  actions: string[];
  benefits: string[];
  metaTitle?: string;
  metaDescription?: string;
};

export const IT_DOMAINS: ServiceEntry[] = [
  {
    slug: "Gestion-d-infrastructure",
    name: "Gestion d'infrastructure",
    kicker: "Domaine d'intervention IT",
    headline: "Administration et supervision de votre infrastructure informatique",
    summary:
      "Administration de serveurs physiques et virtuels (VMware, Proxmox), architecture LAN/WAN, VPN, Wi-Fi sécurisé et supervision 24/7.",
    metaTitle: "Gestion d'Infrastructure Informatique & Réseaux à Abidjan",
    metaDescription:
      "Administration de serveurs (VMware, Proxmox) et conception de réseaux LAN/WAN sécurisés à Abidjan par Voomnet Technology. Supervision proactive 24/7.",
    intro:
      "Votre infrastructure est le socle de votre activité. Nous concevons, administrons et surveillons vos serveurs, vos réseaux et vos équipements pour garantir disponibilité, performance et évolutivité, à Abidjan comme sur vos sites distants.",
    actions: [
      "Installation et administration de serveurs physiques et virtualisés (VMware, Proxmox, Hyper-V)",
      "Conception d'architectures réseau LAN/WAN, VLAN, routage et interconnexion multi-sites",
      "Déploiement de VPN et de réseaux Wi-Fi professionnels sécurisés",
      "Supervision proactive des équipements, alerting et rapports d'état",
      "Gestion des salles serveurs, baies, onduleurs et câblage structuré",
    ],
    benefits: [
      "Une infrastructure documentée et maîtrisée",
      "Moins d'interruptions grâce à la détection précoce des incidents",
      "Une capacité d'évolution alignée sur votre croissance",
    ],
  },
  {
    slug: "Support-&-maintenance",
    name: "Support & maintenance",
    kicker: "Domaine d'intervention IT",
    headline: "Un support informatique réactif pour vos utilisateurs",
    summary:
      "Helpdesk N1/N2/N3, ticketing avec SLA, télémaintenance immédiate, interventions sur site et gestion complète du parc informatique.",
    intro:
      "Vos équipes doivent pouvoir travailler sans blocage. Notre helpdesk prend en charge les demandes des utilisateurs, du simple incident bureautique aux problématiques système les plus techniques, avec des engagements de délai clairs.",
    actions: [
      "Helpdesk multi-niveaux (N1, N2, N3) joignable par téléphone, e-mail et ticket",
      "Gestion des incidents et des demandes avec SLA contractualisés",
      "Télémaintenance immédiate et interventions sur site à Abidjan",
      "Gestion du parc informatique : inventaire, cycle de vie, renouvellement",
      "Maintenance préventive des postes, imprimantes et périphériques",
    ],
    benefits: [
      "Des utilisateurs débloqués rapidement",
      "Un point de contact unique pour toute l'informatique",
      "Un parc à jour et suivi dans le temps",
    ],
  },
  {
    slug: "Sécurité-&-cybersécurité",
    name: "Sécurité & cybersécurité",
    kicker: "Domaine d'intervention IT",
    headline: "Protéger vos données, vos accès et votre continuité d'activité",
    summary:
      "Protection Endpoint (EDR), firewall, patch management automatisé, gestion des accès (IAM) et audits de vulnérabilité.",
    intro:
      "La cybersécurité n'est plus une option. Nous mettons en place une défense en profondeur, du poste de travail au périmètre réseau, et nous accompagnons vos équipes sur les bons réflexes du quotidien.",
    actions: [
      "Déploiement et pilotage de solutions antivirus / EDR sur l'ensemble du parc",
      "Installation et administration de firewalls et de filtrage de contenu",
      "Patch management automatisé des systèmes et applications",
      "Gestion des identités et des accès (IAM), politiques de mots de passe et MFA",
      "Audits de vulnérabilité et plans de remédiation priorisés",
      "Sensibilisation des collaborateurs au phishing et aux bonnes pratiques",
    ],
    benefits: [
      "Une surface d'attaque réduite",
      "Une réaction organisée en cas d'incident",
      "Une conformité renforcée dans le traitement des données",
    ],
  },
  {
    slug: "Sauvegarde-&-PRA-PCA",
    name: "Sauvegarde & PRA/PCA",
    kicker: "Domaine d'intervention IT",
    headline: "Des sauvegardes fiables et un plan de reprise éprouvé",
    summary:
      "Sauvegardes locales et externalisées (règle 3-2-1), plans de reprise et de continuité d'activité, réplication et récupération de données.",
    intro:
      "Une donnée non sauvegardée est une donnée perdue. Nous concevons votre stratégie de sauvegarde, la testons régulièrement et formalisons les procédures qui permettent de redémarrer votre activité après un sinistre.",
    actions: [
      "Stratégie de sauvegarde selon la règle 3-2-1 (locale, externalisée, hors site)",
      "Sauvegarde des serveurs, bases de données, postes et environnements SaaS",
      "Réplication et redondance des systèmes critiques",
      "Rédaction et test des plans de reprise (PRA) et de continuité (PCA)",
      "Opérations de restauration et de récupération de données",
    ],
    benefits: [
      "Des restaurations vérifiées, pas seulement planifiées",
      "Un redémarrage cadré après incident",
      "Une perte de données maîtrisée",
    ],
  },
  {
    slug: "Cloud-&-hébergement",
    name: "Cloud & hébergement",
    kicker: "Domaine d'intervention IT",
    headline: "Migrer et exploiter vos services dans le cloud",
    summary:
      "Migration vers AWS, Azure et Google Cloud. Administration des environnements SaaS (Microsoft 365, Google Workspace).",
    intro:
      "Le cloud apporte souplesse et disponibilité, à condition d'être correctement dimensionné et administré. Nous vous accompagnons du cadrage à l'exploitation quotidienne de vos environnements hébergés.",
    actions: [
      "Cadrage et migration vers AWS, Microsoft Azure ou Google Cloud",
      "Hébergement de serveurs, applications métiers et sites web",
      "Déploiement et administration de Microsoft 365 et Google Workspace",
      "Gestion des messageries professionnelles, partage de fichiers et collaboration",
      "Optimisation des coûts et suivi de la consommation cloud",
    ],
    benefits: [
      "Un accès à vos outils depuis n'importe où",
      "Une facturation à l'usage maîtrisée",
      "Moins de matériel à maintenir en interne",
    ],
  },
  {
    slug: "Gestion-applicative",
    name: "Gestion applicative",
    kicker: "Domaine d'intervention IT",
    headline: "Maintenir vos applications métiers en condition opérationnelle",
    summary:
      "Administration de bases de données, mises à jour logicielles, déploiement d'applications métiers et gestion des licences.",
    intro:
      "Vos logiciels métiers portent vos processus. Nous en assurons l'administration, les mises à jour et le suivi des licences pour éviter les ruptures de service et les dérives budgétaires.",
    actions: [
      "Administration et optimisation de bases de données (SQL Server, MySQL, PostgreSQL)",
      "Déploiement, paramétrage et mise à jour des applications métiers et ERP",
      "Gestion du cycle de vie et de la conformité des licences logicielles",
      "Interfaçage entre applications et automatisation des tâches récurrentes",
      "Accompagnement des utilisateurs sur les outils déployés",
    ],
    benefits: [
      "Des applications à jour et supportées",
      "Un portefeuille de licences clair et conforme",
      "Des processus métiers plus fluides",
    ],
  },
  {
    slug: "Audit-&-conseil-SI",
    name: "Audit & conseil SI",
    kicker: "Domaine d'intervention IT",
    headline: "Un état des lieux lucide et une feuille de route claire",
    summary:
      "État des lieux, schéma directeur informatique, conseil en architecture et tableaux de bord de pilotage (KPI).",
    intro:
      "Avant d'investir, il faut comprendre. Nous réalisons un audit complet de votre système d'information et vous remettons un plan d'action hiérarchisé, chiffré et compréhensible par les directions métiers.",
    actions: [
      "Audit technique et organisationnel du système d'information",
      "Cartographie des applications, des flux et des dépendances",
      "Élaboration du schéma directeur informatique et du budget associé",
      "Conseil en architecture, choix de solutions et appels d'offres",
      "Mise en place de tableaux de bord et d'indicateurs de pilotage",
    ],
    benefits: [
      "Des décisions IT fondées sur des faits",
      "Des investissements priorisés",
      "Une visibilité partagée entre DSI et direction",
    ],
  },
  {
    slug: "Gestion-de-projet-IT",
    name: "Gestion de projet IT",
    kicker: "Domaine d'intervention IT",
    headline: "Piloter vos projets informatiques de bout en bout",
    summary:
      "Cadrage, planification, coordination des prestataires et conduite du changement sur vos projets informatiques.",
    intro:
      "Déménagement de site, refonte réseau, migration de messagerie, déploiement d'un ERP : nous assurons la conduite de projet, la coordination des intervenants et la recette jusqu'à la mise en production.",
    actions: [
      "Cadrage des besoins, rédaction du cahier des charges et planning",
      "Coordination des prestataires, fournisseurs et équipes internes",
      "Suivi budgétaire, gestion des risques et comités de pilotage",
      "Recette, mise en production et documentation de fin de projet",
      "Conduite du changement et formation des utilisateurs",
    ],
    benefits: [
      "Des projets livrés dans le cadre défini",
      "Un interlocuteur unique responsable du résultat",
      "Une adoption facilitée par les utilisateurs",
    ],
  },
  {
    slug: "Téléphonie-IP-d-entreprise",
    name: "Téléphonie IP d'entreprise",
    kicker: "Domaine d'intervention IT",
    headline: "Une téléphonie d'entreprise moderne, sur IP",
    summary:
      "Standards téléphoniques IP (IPBX, 3CX), postes SIP, trunk opérateur, serveur vocal interactif, visioconférence et centres d'appels.",
    metaTitle: "Infogérance Téléphonie IP d'Entreprise à Abidjan",
    metaDescription:
      "Infogérance de votre téléphonie IP à Abidjan : administration de l'IPBX (3CX, Asterisk), postes SIP, trunks opérateurs, SVI et supervision par Voomnet Technology.",
    intro:
      "La téléphonie IP unifie voix, mobilité et collaboration sur votre réseau. Nous déployons et administrons votre standard, vos postes et vos usages avancés, avec les marques disponibles dans nos boutiques spécialisées.",
    actions: [
      "Installation et configuration d'IPBX (3CX, Asterisk, solutions cloud)",
      "Déploiement de postes SIP, casques et passerelles (Yealink, Grandstream, 2N)",
      "Raccordement des trunks SIP opérateurs et portabilité des numéros",
      "Serveur vocal interactif (SVI), files d'attente, enregistrement et statistiques",
      "Softphones et mobilité : appels depuis PC et smartphone",
      "Intégration visioconférence et salles de réunion connectées",
      "Supervision de la qualité de service voix (QoS) sur le réseau",
    ],
    benefits: [
      "Des coûts d'appels et d'abonnement réduits",
      "Une joignabilité assurée, au bureau comme en déplacement",
      "Un accueil téléphonique professionnel et mesurable",
    ],
  },
];

export const IT_DOMAIN_BY_SLUG = Object.fromEntries(IT_DOMAINS.map((d) => [d.slug, d]));
