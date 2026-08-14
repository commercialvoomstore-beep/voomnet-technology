export type FormationModule = {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  program: string[];
  audience: string[];
};

export type FormationPole = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  intro: string;
  modules: FormationModule[];
};

export const FORMATION_POLES: FormationPole[] = [
  {
    slug: "Technologie-&-Digital",
    name: "Technologie & Digital",
    headline: "Monter en compétences sur les technologies du numérique",
    summary:
      "Systèmes, réseaux, cybersécurité, cloud, bureautique, web et marketing digital : les compétences technologiques clés pour vos équipes.",
    intro:
      "Le pôle Technologie & Digital de Voomnet Formation prépare vos collaborateurs aux outils qu'ils utilisent au quotidien et aux technologies qui structurent votre système d'information. Les sessions sont animées par des praticiens du terrain, en présentiel à Abidjan ou à distance.",
    modules: [
      {
        slug: "Administration-systèmes-&-réseaux",
        name: "Administration systèmes & réseaux",
        summary: "Installer, configurer et exploiter des serveurs et des réseaux d'entreprise.",
        intro:
          "Une formation opérationnelle pour prendre en main l'administration d'un parc serveur et d'une infrastructure réseau d'entreprise, du poste utilisateur à l'interconnexion de sites.",
        program: [
          "Fondamentaux des systèmes Windows Server et Linux",
          "Annuaire, comptes, droits et stratégies de groupe",
          "Adressage IP, VLAN, routage et commutation",
          "Virtualisation et gestion des machines virtuelles",
          "Supervision, sauvegarde et documentation d'exploitation",
        ],
        audience: [
          "Techniciens et administrateurs systèmes",
          "Responsables informatiques de PME",
          "Profils en reconversion vers l'IT",
        ],
      },
      {
        slug: "Cybersécurité-&-protection-des-données",
        name: "Cybersécurité & protection des données",
        summary: "Comprendre les menaces et appliquer les bons réflexes de sécurité.",
        intro:
          "De la sensibilisation des collaborateurs à la mise en œuvre technique des protections, cette formation donne les clés pour réduire concrètement le risque cyber dans votre organisation.",
        program: [
          "Panorama des menaces : phishing, rançongiciels, fraude au président",
          "Hygiène numérique, mots de passe et authentification multifacteur",
          "Sécurisation des postes, des serveurs et du réseau",
          "Gestion des sauvegardes et réaction en cas d'incident",
          "Protection des données personnelles et obligations de l'entreprise",
        ],
        audience: [
          "Tous les collaborateurs (module sensibilisation)",
          "Équipes IT (module technique)",
          "Dirigeants et responsables conformité",
        ],
      },
      {
        slug: "Cloud-AWS-Azure-Microsoft-365",
        name: "Cloud (AWS, Azure, Microsoft 365)",
        summary: "Exploiter les services cloud et les outils collaboratifs Microsoft 365.",
        intro:
          "Cette formation couvre les usages et l'administration des principaux environnements cloud, avec un focus pratique sur Microsoft 365 et les services d'infrastructure AWS et Azure.",
        program: [
          "Modèles de services cloud (IaaS, PaaS, SaaS) et facturation à l'usage",
          "Administration des utilisateurs et des licences Microsoft 365",
          "Messagerie, Teams, SharePoint et OneDrive en entreprise",
          "Machines virtuelles, stockage et réseaux sur AWS et Azure",
          "Sécurité et sauvegarde des environnements cloud",
        ],
        audience: [
          "Administrateurs et référents informatiques",
          "Chefs de projet digital",
          "Utilisateurs avancés de Microsoft 365",
        ],
      },
      {
        slug: "Bureautique-&-outils-collaboratifs",
        name: "Bureautique & outils collaboratifs",
        summary: "Gagner en efficacité sur Word, Excel, PowerPoint et le travail collaboratif.",
        intro:
          "Des sessions par niveau, du perfectionnement à l'expertise, pour que vos équipes exploitent réellement la puissance des outils bureautiques et collaboratifs déjà présents dans l'entreprise.",
        program: [
          "Word : documents longs, styles, modèles et publipostage",
          "Excel : formules, tableaux croisés dynamiques, graphiques et tableaux de bord",
          "PowerPoint : structuration et mise en forme de présentations professionnelles",
          "Travail collaboratif : partage de fichiers, coédition, visioconférence",
          "Organisation personnelle : messagerie, agenda et tâches",
        ],
        audience: [
          "Personnel administratif et assistants de direction",
          "Comptables, commerciaux et chargés de projet",
          "Toute équipe souhaitant gagner du temps au quotidien",
        ],
      },
      {
        slug: "Création-et-gestion-de-sites-web",
        name: "Création et gestion de sites web",
        summary: "Créer, mettre à jour et administrer un site vitrine ou e-commerce.",
        intro:
          "Apprenez à gérer votre site en autonomie : structure des pages, contenus, images, produits, formulaires et bonnes pratiques de mise à jour et de sécurité.",
        program: [
          "Fondamentaux du web : nom de domaine, hébergement, certificat SSL",
          "Prise en main d'un CMS et de son back-office",
          "Rédaction et mise en page de contenus efficaces",
          "Gestion d'un catalogue e-commerce : produits, stocks, commandes",
          "Sauvegardes, mises à jour et sécurité du site",
        ],
        audience: [
          "Responsables communication et marketing",
          "Gestionnaires de boutiques en ligne",
          "Entrepreneurs et indépendants",
        ],
      },
      {
        slug: "Référencement-SEO-&-marketing-digital",
        name: "Référencement SEO & marketing digital",
        summary: "Attirer et convertir des clients grâce au référencement et aux réseaux sociaux.",
        intro:
          "Une formation orientée résultats pour comprendre comment vos clients vous cherchent en ligne et comment capter ce trafic, du référencement naturel aux campagnes payantes.",
        program: [
          "Recherche de mots-clés et intentions de recherche",
          "Optimisation technique et éditoriale des pages",
          "Fiche Google Business Profile et référencement local",
          "Campagnes Google Ads et réseaux sociaux",
          "Mesure de la performance avec les outils d'analyse d'audience",
        ],
        audience: [
          "Équipes marketing et communication",
          "Community managers",
          "Dirigeants de TPE/PME",
        ],
      },
    ],
  },
  {
    slug: "Hôtellerie-&-Restauration",
    name: "Hôtellerie & Restauration",
    headline: "Professionnaliser les métiers de l'accueil et du service",
    summary:
      "Service en salle, room service, réception, cuisine, gouvernance et hygiène alimentaire : les fondamentaux de l'excellence hôtelière.",
    intro:
      "Le pôle Hôtellerie & Restauration de Voomnet Formation forme les équipes des hôtels, résidences, restaurants et traiteurs aux standards de service attendus par une clientèle exigeante, avec une pédagogie centrée sur la pratique.",
    modules: [
      {
        slug: "Techniques-de-service-en-salle",
        name: "Techniques de service en salle",
        summary: "Maîtriser les gestes, la posture et le déroulé d'un service de qualité.",
        intro:
          "Cette formation transmet les techniques professionnelles du service en salle, de la mise en place à l'encaissement, en insistant sur la relation client et la coordination avec la cuisine.",
        program: [
          "Mise en place de la salle et dressage des tables",
          "Accueil, placement et prise de commande",
          "Techniques de service et de débarrassage",
          "Service des boissons et notions de sommellerie",
          "Gestion des réclamations et fidélisation du client",
        ],
        audience: [
          "Serveurs et chefs de rang",
          "Personnel de restaurants et de traiteurs",
          "Débutants souhaitant intégrer la restauration",
        ],
      },
      {
        slug: "Service-de-chambre-room-service",
        name: "Service de chambre (room service)",
        summary: "Assurer un service en chambre rapide, discret et irréprochable.",
        intro:
          "Le room service est un moment clé de l'expérience client. Cette formation couvre l'organisation, le dressage des plateaux et les règles de présentation et de sécurité alimentaire.",
        program: [
          "Organisation et coordination du room service",
          "Prise de commande téléphonique et conseil client",
          "Dressage des plateaux et chariots, maintien des températures",
          "Protocole d'entrée en chambre, discrétion et courtoisie",
          "Récupération, facturation et suivi de la satisfaction",
        ],
        audience: [
          "Personnel d'étage et de restauration hôtelière",
          "Équipes de nuit",
          "Responsables de service hôtelier",
        ],
      },
      {
        slug: "Accueil-&-réception-hôtelière",
        name: "Accueil & réception hôtelière",
        summary: "Piloter la réception, du check-in à la facturation.",
        intro:
          "La réception est la vitrine de l'établissement. Cette formation professionnalise l'accueil physique et téléphonique, la gestion des réservations et l'usage des outils de gestion hôtelière.",
        program: [
          "Standards d'accueil et communication professionnelle",
          "Gestion des réservations, check-in et check-out",
          "Utilisation d'un logiciel de gestion hôtelière (PMS)",
          "Facturation, encaissement et clôture de journée",
          "Gestion des situations difficiles et des demandes particulières",
        ],
        audience: [
          "Réceptionnistes et chefs de réception",
          "Personnel de conciergerie",
          "Gérants de résidences et maisons d'hôtes",
        ],
      },
      {
        slug: "Arts-culinaires-&-cuisine",
        name: "Arts culinaires & cuisine",
        summary: "Techniques de base et organisation professionnelle en cuisine.",
        intro:
          "Une formation pratique en cuisine : techniques de préparation, cuissons, dressage et organisation du poste de travail dans le respect des règles d'hygiène.",
        program: [
          "Organisation de la cuisine et des postes de travail",
          "Techniques de découpe, de préparation et de cuisson",
          "Sauces, garnitures et bases de la pâtisserie",
          "Dressage et présentation des assiettes",
          "Gestion des stocks, des coûts matières et des fiches techniques",
        ],
        audience: [
          "Commis et cuisiniers",
          "Traiteurs et restaurateurs",
          "Personnes en reconversion vers la cuisine",
        ],
      },
      {
        slug: "Gouvernance-&-étages",
        name: "Gouvernance & étages",
        summary: "Organiser et contrôler l'entretien des chambres et des espaces communs.",
        intro:
          "Cette formation s'adresse aux équipes d'étages et à leurs responsables : méthodes de nettoyage, contrôle qualité, gestion du linge et encadrement d'équipe.",
        program: [
          "Protocoles de nettoyage et de remise en état des chambres",
          "Produits, matériels et règles de sécurité",
          "Gestion du linge, des lingeries et des consommables",
          "Contrôle qualité et fiches de suivi",
          "Encadrement d'équipe et planification du travail",
        ],
        audience: [
          "Femmes et valets de chambre",
          "Gouvernantes et responsables d'étages",
          "Directions d'établissements hôteliers",
        ],
      },
      {
        slug: "Hygiène-et-sécurité-alimentaire-HACCP",
        name: "Hygiène et sécurité alimentaire (HACCP)",
        summary: "Appliquer la méthode HACCP et sécuriser vos process alimentaires.",
        intro:
          "Formation indispensable pour toute activité de restauration : comprendre les risques alimentaires, mettre en place un plan de maîtrise sanitaire et le faire vivre au quotidien.",
        program: [
          "Microbiologie et dangers alimentaires",
          "Principes de la méthode HACCP et points critiques",
          "Chaîne du froid, chaîne du chaud et traçabilité",
          "Nettoyage, désinfection et lutte contre les nuisibles",
          "Plan de maîtrise sanitaire et documents de contrôle",
        ],
        audience: [
          "Personnel de cuisine et de service",
          "Responsables qualité et gérants",
          "Traiteurs et unités de production alimentaire",
        ],
      },
    ],
  },
];

export const FORMATION_POLE_BY_SLUG = Object.fromEntries(FORMATION_POLES.map((p) => [p.slug, p]));
