import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  MessageSquare,
  ShoppingCart,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

export const Route = createFileRoute("/developpement-application")({
  head: () => ({
    meta: [
      { title: "Développement d'application mobile & web à Abidjan | Voomnet Technology" },
      {
        name: "description",
        content:
          "Agence de développement web et mobile à Abidjan : création d'applications Android et iOS, e-commerce avec Mobile Money, applications de livraison et logiciels de gestion sur mesure en Côte d'Ivoire. Devis gratuit sous 48h.",
      },
      {
        name: "keywords",
        content:
          "développement application mobile abidjan, agence de développement web abidjan, création application mobile côte d'ivoire, entreprise informatique abidjan, développeur application abidjan, société de développement d'applications abidjan, création application e-commerce mobile money, développement application sur mesure, création application de livraison abidjan, application de gestion d'entreprise sur mesure, agence création application android ios, développeur react native abidjan, agence de développement flutter côte d'ivoire, développeur laravel abidjan, création application web et mobile, prix création application mobile côte d'ivoire, tarif développement application abidjan, meilleure agence de développement d'application abidjan, devis application mobile abidjan",
      },
      {
        property: "og:title",
        content: "Développement d'application mobile & web à Abidjan | Voomnet Technology",
      },
      {
        property: "og:description",
        content:
          "Création d'applications mobiles Android/iOS, d'applications web et de solutions métiers sur mesure à Abidjan : e-commerce Mobile Money, livraison, gestion d'entreprise. Devis sous 48h.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/developpement-application" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/developpement-app-africa.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/developpement-app-africa.jpg" },
    ],
    links: [{ rel: "canonical", href: "/developpement-application" }],
  }),
  component: DeveloppementApplicationPage,
});

const SOLUTIONS = [
  {
    icon: Smartphone,
    title: "Applications mobiles Android & iOS",
    description:
      "Création d'applications natives et hybrides (React Native, Flutter) publiées sur Google Play et l'App Store, pensées pour les usages mobiles ivoiriens.",
  },
  {
    icon: Code2,
    title: "Applications web & portails métiers",
    description:
      "Développement d'applications web et mobile performantes avec Laravel, React et Node.js : extranets, portails clients, tableaux de bord et APIs.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce avec Mobile Money",
    description:
      "Création d'application e-commerce Mobile Money : Orange Money, MTN MoMo, Wave, Moov Money et cartes Visa / Mastercard intégrés dès la conception.",
  },
  {
    icon: Truck,
    title: "Applications de livraison",
    description:
      "Création d'application de livraison à Abidjan : suivi GPS en temps réel, gestion des coursiers, notifications et paiement à la livraison ou en ligne.",
  },
  {
    icon: Layers,
    title: "Logiciels de gestion sur mesure",
    description:
      "Application de gestion d'entreprise sur mesure : ERP, CRM, facturation, stock, RH et comptabilité adaptés à vos processus réels.",
  },
  {
    icon: Wallet,
    title: "Fintech & services financiers",
    description:
      "Portefeuilles électroniques, agrégation Mobile Money, scoring et plateformes de paiement sécurisées, conçues pour le marché de la sous-région.",
  },
];

const TECHNOLOGIES = [
  {
    icon: Smartphone,
    title: "React Native",
    description:
      "Nos développeurs React Native à Abidjan construisent une seule base de code pour Android et iOS, avec des performances proches du natif et des coûts maîtrisés.",
  },
  {
    icon: Cpu,
    title: "Flutter",
    description:
      "Agence de développement Flutter en Côte d'Ivoire : interfaces fluides et animées, rendu 60 fps et déploiement simultané sur mobile, web et desktop.",
  },
  {
    icon: Code2,
    title: "Laravel & PHP",
    description:
      "Développeur Laravel à Abidjan pour vos back-ends robustes : APIs REST, authentification, facturation et administration éprouvées.",
  },
  {
    icon: Layers,
    title: "React, Next.js & Node.js",
    description:
      "Création d'applications web et mobile modernes, rapides et référençables, avec architectures cloud scalables et CI/CD automatisés.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Cadrage & cahier des charges",
    description:
      "Ateliers de recueil des besoins, analyse de l'existant et rédaction d'un cahier des charges fonctionnel et technique chiffré.",
  },
  {
    step: "02",
    title: "Maquettes & UX/UI",
    description:
      "Wireframes puis maquettes haute fidélité validées avec vous avant la première ligne de code : vous visualisez l'application avant de l'acheter.",
  },
  {
    step: "03",
    title: "Développement itératif",
    description:
      "Sprints de deux semaines avec démonstrations régulières. Vous suivez l'avancement et testez chaque brique au fur et à mesure.",
  },
  {
    step: "04",
    title: "Tests & recette",
    description:
      "Tests fonctionnels, tests de charge et recette utilisateur sur les vrais réseaux mobiles ivoiriens pour garantir une expérience stable partout.",
  },
  {
    step: "05",
    title: "Déploiement & stores",
    description:
      "Publication sur Google Play et l'App Store, mise en production sur nos infrastructures cloud sécurisées et formation de vos équipes.",
  },
  {
    step: "06",
    title: "Maintenance & évolutions",
    description:
      "Contrat de maintenance corrective et évolutive (TMA), supervision, sauvegardes et feuille de route d'amélioration continue.",
  },
];

const PRICING_FACTORS = [
  "Le périmètre fonctionnel : nombre d'écrans, de profils utilisateurs et de modules",
  "Les technologies retenues : application hybride unique ou versions natives distinctes",
  "Les intégrations : Mobile Money, paiement en ligne, GPS, SMS, APIs tierces ou ERP existant",
  "Le design : interface sur mesure ou basée sur un design system existant",
  "Les exigences de disponibilité et de sécurité : hébergement, sauvegardes, conformité",
];

const FAQ = [
  {
    question: "Quel est le prix d'une création d'application mobile en Côte d'Ivoire ?",
    answer:
      "Le tarif d'un développement d'application à Abidjan dépend du périmètre fonctionnel, des technologies et des intégrations (Mobile Money, GPS, etc.). Une application mobile simple démarre autour de quelques millions de FCFA, tandis qu'une plateforme e-commerce ou un logiciel de gestion sur mesure nécessite un budget plus important. Nous remettons un devis détaillé et gratuit sous 48h ouvrées après le premier échange.",
  },
  {
    question: "Combien de temps faut-il pour développer une application ?",
    answer:
      "Une première version utilisable (MVP) est généralement livrée en 8 à 12 semaines. Un logiciel de gestion complet avec plusieurs modules se construit sur 3 à 6 mois, par itérations successives avec des démonstrations régulières.",
  },
  {
    question: "Faut-il développer séparément pour Android et iOS ?",
    answer:
      "Pas forcément. Avec React Native ou Flutter, une seule base de code couvre Android et iOS, ce qui réduit le coût et le délai. Nous recommandons le développement natif uniquement lorsque les performances ou des fonctionnalités matérielles très spécifiques l'exigent.",
  },
  {
    question: "Pouvez-vous intégrer Orange Money, MTN MoMo et Wave ?",
    answer:
      "Oui. Nous intégrons les principales passerelles Mobile Money utilisées en Côte d'Ivoire (Orange Money, MTN MoMo, Wave, Moov Money) ainsi que les cartes Visa et Mastercard, avec paiement instantané et réconciliation automatique.",
  },
  {
    question: "Assurez-vous la maintenance après la mise en production ?",
    answer:
      "Oui. Chaque projet peut être accompagné d'un contrat de maintenance corrective et évolutive : correction des anomalies, mises à jour de sécurité, supervision des serveurs et évolutions fonctionnelles selon une feuille de route définie ensemble.",
  },
];

function DeveloppementApplicationPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-brand-navy pt-32 pb-16 text-secondary-foreground sm:pt-36 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            Pôle Digital &amp; Web
          </span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Développement d'applications mobiles &amp; web à Abidjan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            Voomnet Technology est une société de développement d'applications à Abidjan. Nous concevons des
            applications Android et iOS, des plateformes e-commerce avec Mobile Money et des logiciels de gestion
            sur mesure pour les entreprises de Côte d'Ivoire.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+2250501667171"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
            >
              +225 05 01 66 71 71
            </a>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border shadow-sm">
          <img
            src="/images/developpement-app-africa.jpg"
            alt="Développeurs Voomnet Technology concevant une application mobile à Abidjan"
            loading="lazy"
            width={1408}
            height={912}
            decoding="async"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Nos expertises
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Création d'applications web et mobile sur mesure
            </h2>
            <p className="mt-4 text-muted-foreground">
              Notre agence de développement web à Abidjan couvre l'ensemble du cycle de vie de votre application :
              conception, développement, déploiement et maintenance.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((solution) => (
              <article
                key={solution.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <solution.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-foreground">{solution.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Technologies
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              React Native, Flutter, Laravel &amp; plus encore
            </h2>
            <p className="mt-4 text-muted-foreground">
              Nous choisissons la technologie adaptée à votre projet, votre budget et vos ambitions de croissance —
              jamais l'inverse.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECHNOLOGIES.map((tech) => (
              <article
                key={tech.title}
                className="flex items-start gap-5 rounded-2xl border border-border bg-card p-7 shadow-sm"
              >
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <tech.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">{tech.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tech.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Méthode
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              De l'idée à l'application en production
            </h2>
            <p className="mt-4 text-muted-foreground">
              Un processus transparent en six étapes, avec des livrables validés à chaque jalon.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((item) => (
              <article
                key={item.step}
                className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">{item.step}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Budget &amp; tarifs
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Combien coûte une application à Abidjan ?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Il n'existe pas de tarif unique : chaque application est un projet sur mesure. Voici les facteurs qui
              déterminent le prix d'une création d'application mobile en Côte d'Ivoire.
            </p>
            <ul className="mt-8 space-y-4">
              {PRICING_FACTORS.map((factor) => (
                <li key={factor} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-foreground">{factor}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <MessageSquare className="h-6 w-6 flex-shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">Devis gratuit sous 48h</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Décrivez-nous votre projet : nous vous remettons une proposition détaillée, chiffrée et
                    compréhensible, sans engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "Application mobile MVP",
                description:
                  "Une première version lancée rapidement : écrans essentiels, authentification et notifications push.",
              },
              {
                title: "E-commerce Mobile Money",
                description:
                  "Boutique en ligne avec catalogue, panier, paiement Orange Money / MTN / Wave et back-office.",
              },
              {
                title: "Application de livraison",
                description:
                  "Suivi GPS, gestion des coursiers, notation clients et paiements en ligne ou à la livraison.",
              },
              {
                title: "Logiciel de gestion",
                description:
                  "ERP / CRM sur mesure : facturation, stock, RH et rapports de pilotage adaptés à vos processus.",
              },
            ].map((offer) => (
              <article
                key={offer.title}
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-foreground">{offer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{offer.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">FAQ</span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Vos questions sur le développement d'applications
            </h2>
          </div>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-border bg-card p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-bold text-foreground">
                  {item.question}
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
              Un projet d'application mobile ou web ?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              Parlons de votre idée. Nos développeurs à Abidjan vous répondent sous 48h avec une proposition claire
              et chiffrée.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+2250501667171"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                +225 05 01 66 71 71
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks currentPath="/developpement-application" />
    </main>
  );
}
