import type { ServiceEntry } from "./it-domains";

export type SeoService = ServiceEntry & { badge: string };

export const SEO_SERVICES: SeoService[] = [
  {
    slug: "SEO-Search-Engine-Optimization",
    badge: "SEO",
    name: "Search Engine Optimization",
    kicker: "Acquisition & référencement",
    headline: "Référencement naturel : gagner durablement les résultats Google",
    summary:
      "Référencement naturel : audit sémantique, optimisation technique, netlinking et contenu pour dominer les résultats Google.",
    intro:
      "Le SEO construit une visibilité qui ne s'arrête pas quand le budget publicitaire s'arrête. Nous travaillons les trois piliers du référencement naturel — technique, contenu et popularité — sur des mots-clés réellement recherchés par vos clients en Côte d'Ivoire.",
    actions: [
      "Audit technique complet : indexation, vitesse, mobile, données structurées",
      "Recherche de mots-clés et architecture sémantique du site",
      "Optimisation des balises, des contenus et du maillage interne",
      "Production de contenus utiles et orientés intention de recherche",
      "Netlinking qualitatif et citations locales",
      "Suivi des positions, du trafic et des conversions",
    ],
    benefits: [
      "Un trafic qualifié qui s'installe dans le temps",
      "Un site plus rapide et plus lisible pour les moteurs comme pour vos visiteurs",
      "Des rapports clairs sur ce qui progresse et pourquoi",
    ],
  },
  {
    slug: "SEA-Search-Engine-Advertising",
    badge: "SEA",
    name: "Search Engine Advertising",
    kicker: "Acquisition & référencement",
    headline: "Campagnes Google Ads pilotées au retour sur investissement",
    summary:
      "Campagnes publicitaires Google Ads au coût par clic pour un retour sur investissement rapide et mesurable.",
    intro:
      "Le SEA apporte des visiteurs dès le premier jour. Nous structurons vos campagnes, écrivons les annonces, contrôlons les enchères et éliminons les dépenses inutiles pour concentrer votre budget sur les requêtes qui convertissent.",
    actions: [
      "Structuration des comptes et campagnes (Search, Shopping, Display, YouTube)",
      "Sélection des mots-clés, exclusions et ciblages géographiques",
      "Rédaction et test des annonces et des extensions",
      "Suivi des conversions et optimisation du coût par acquisition",
      "Gestion du budget et reporting mensuel",
    ],
    benefits: [
      "Des demandes entrantes rapidement",
      "Un budget publicitaire sous contrôle",
      "Des données d'audience réutilisables pour le SEO",
    ],
  },
  {
    slug: "IAO-IA-Optimization",
    badge: "IAO",
    name: "IA Optimization",
    kicker: "Acquisition & référencement",
    headline: "Optimiser votre présence pour les recherches assistées par IA",
    summary:
      "Optimisation pour les moteurs de recherche assistés par intelligence artificielle et assistants conversationnels.",
    intro:
      "Les résultats de recherche sont de plus en plus résumés par des modèles d'intelligence artificielle. L'IAO consiste à structurer votre information pour qu'elle soit correctement comprise, citée et restituée par ces systèmes.",
    actions: [
      "Structuration des contenus en réponses claires et vérifiables",
      "Implémentation de données structurées (Schema.org) et de FAQ",
      "Cohérence des informations d'entreprise sur l'ensemble du web",
      "Pages d'expertise et contenus de référence sur vos métiers",
      "Contrôle de la façon dont votre marque est restituée par les assistants",
    ],
    benefits: [
      "Une information d'entreprise fiable et cohérente",
      "Des contenus exploitables par les moteurs classiques et par l'IA",
      "Une longueur d'avance sur un canal encore peu travaillé localement",
    ],
  },
  {
    slug: "GEO-Generative-Engine-Optimization",
    badge: "GEO",
    name: "Generative Engine Optimization",
    kicker: "Acquisition & référencement",
    headline: "Être visible dans les réponses des moteurs génératifs",
    summary:
      "Visibilité de votre marque dans les réponses des moteurs génératifs (ChatGPT, Gemini, Perplexity).",
    intro:
      "Quand un prospect demande à un moteur génératif quel prestataire choisir, votre entreprise doit faire partie de la réponse. Le GEO travaille les sources sur lesquelles ces moteurs s'appuient pour construire leurs recommandations.",
    actions: [
      "Analyse de la manière dont votre marque apparaît dans les réponses génératives",
      "Renforcement des sources citées par ces moteurs (annuaires, presse, avis)",
      "Contenus comparatifs et pages de preuve autour de vos offres",
      "Cohérence des entités : nom, activités, zones d'intervention, coordonnées",
      "Suivi périodique des mentions et ajustements",
    ],
    benefits: [
      "Une présence sur un nouveau canal de recommandation",
      "Une image de marque cohérente d'une plateforme à l'autre",
      "Des prospects mieux informés avant le premier contact",
    ],
  },
  {
    slug: "GOA-Google-Business-&-Local",
    badge: "GOA",
    name: "Google Business & Local",
    kicker: "Acquisition & référencement",
    headline: "Capter la clientèle de proximité à Abidjan",
    summary:
      "Optimisation Google Business Profile et référencement local pour capter la clientèle de proximité à Abidjan.",
    intro:
      "La majorité des recherches locales aboutissent à un appel ou à une visite. Nous optimisons votre fiche d'établissement et votre présence cartographique pour transformer ces recherches en clients.",
    actions: [
      "Création et optimisation complète de la fiche Google Business Profile",
      "Catégories, services, zones desservies, horaires et photos",
      "Publications régulières et gestion des questions/réponses",
      "Stratégie d'avis clients et réponses aux commentaires",
      "Référencement dans les annuaires et plateformes locales",
      "Suivi des appels, itinéraires et visites générés",
    ],
    benefits: [
      "Plus d'appels et de visites en provenance de votre zone",
      "Une réputation en ligne travaillée",
      "Une visibilité sur Google Maps et dans le pack local",
    ],
  },
];

export const SEO_SERVICE_BY_SLUG = Object.fromEntries(SEO_SERVICES.map((s) => [s.slug, s]));
