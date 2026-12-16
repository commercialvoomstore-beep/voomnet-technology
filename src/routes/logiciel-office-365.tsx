import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Cloud,
  FileSpreadsheet,
  Headset,
  Laptop,
  Lock,
  Mail,
  MessageSquare,
  Monitor,
  PhoneCall,
  Presentation,
  RefreshCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE =
  "Logiciel Office 365 Abidjan - Installation, Licence & Support Entreprise";
const DESCRIPTION =
  "Achetez et installez les logiciels Office 365 (Word, Excel, PowerPoint, Outlook, Teams) pour votre entreprise à Abidjan. Licence officielle, migration et support en Côte d'Ivoire.";

export const Route = createFileRoute("/logiciel-office-365")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "logiciel office 365 abidjan, office 365 abidjan, microsoft office abidjan, licence office 365 côte d'ivoire, acheter office 365 abidjan, word excel abidjan, logiciel bureautique abidjan, office 365 entreprise abidjan, installer office 365 abidjan, microsoft 365 business abidjan",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: `${BASE_URL}/logiciel-office-365`,
      },
      {
        property: "og:image",
        content: `${BASE_URL}/images/hero-datacenter.jpg`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: `${BASE_URL}/images/hero-datacenter.jpg`,
      },
    ],
    links: [
      { rel: "canonical", href: `${BASE_URL}/logiciel-office-365` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: LogicielOffice365Page,
});

const LOGICIELS = [
  {
    icon: BookOpen,
    name: "Microsoft Word",
    description:
      "Traitement de texte professionnel pour vos rapports, courriers, contrats et documents d'entreprise. Mise en page avancée, publipostage et collaboration en temps réel.",
  },
  {
    icon: FileSpreadsheet,
    name: "Microsoft Excel",
    description:
      "Tableur puissant pour vos budgets, tableaux de bord, bases de données, factures et analyses financières. Formules avancées, tableaux croisés dynamiques et graphiques.",
  },
  {
    icon: Presentation,
    name: "Microsoft PowerPoint",
    description:
      "Créez des présentations percutantes pour vos réunions, appels d'offres et formations. Modèles professionnels, animations et présentations en ligne.",
  },
  {
    icon: Mail,
    name: "Microsoft Outlook",
    description:
      "Messagerie professionnelle sur votre nom de domaine (prenom@votresociete.ci). Calendriers partagés, contacts centralisés et planification de réunions.",
  },
  {
    icon: MessageSquare,
    name: "Microsoft Teams",
    description:
      "Plateforme de communication unifiée : chat d'équipe, visioconférence HD, partage d'écran et collaboration sur documents. Remplace Zoom et Skype.",
  },
  {
    icon: Cloud,
    name: "OneDrive (1 To)",
    description:
      "Stockage cloud sécurisé de 1 To par utilisateur. Accédez à vos fichiers depuis n'importe quel appareil, même hors connexion. Synchronisation automatique.",
  },
];

const FORMULES = [
  {
    name: "Microsoft 365 Business Basic",
    price: "Sur devis",
    audience: "Petites équipes",
    highlight: false,
    features: [
      "Versions web et mobile de Word, Excel, PowerPoint",
      "Messagerie professionnelle Exchange (50 Go)",
      "Microsoft Teams (chat, visio, réunions)",
      "OneDrive 1 To par utilisateur",
      "SharePoint pour le partage de fichiers",
    ],
  },
  {
    name: "Microsoft 365 Business Standard",
    price: "Sur devis",
    audience: "Formule la plus populaire",
    highlight: true,
    features: [
      "Applications Office installables sur PC/Mac",
      "Tout Business Basic inclus",
      "Installation sur 5 PC/Mac + 5 mobiles par utilisateur",
      "Outils de création (Clipchamp, Forms, Bookings)",
      "Collaboration en temps réel sur les documents",
    ],
  },
  {
    name: "Microsoft 365 Business Premium",
    price: "Sur devis",
    audience: "Sécurité renforcée",
    highlight: false,
    features: [
      "Tout Business Standard inclus",
      "Microsoft Defender for Business (antivirus avancé)",
      "Gestion des appareils avec Microsoft Intune",
      "Protection contre le phishing et les rançongiciels",
      "Azure Information Protection (données sensibles)",
    ],
  },
];

const SERVICES = [
  {
    icon: Laptop,
    title: "Installation des logiciels Office 365",
    text: "Nous installons et configurons Word, Excel, PowerPoint et Outlook sur tous vos postes (PC, Mac, tablettes, smartphones) et activons les licences.",
  },
  {
    icon: RefreshCcw,
    title: "Migration de votre messagerie",
    text: "Transfert de vos e-mails, contacts et calendriers depuis Gmail, Yahoo, cPanel ou un ancien serveur Exchange vers Office 365, sans perte de données.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurisation des accès",
    text: "Authentification multifacteur (MFA), politiques de mots de passe, chiffrement des données et protection contre le phishing.",
  },
  {
    icon: Users,
    title: "Création des comptes utilisateurs",
    text: "Configuration des boîtes mail professionnelles sur votre domaine, attribution des licences et paramétrage des droits d'accès par service.",
  },
  {
    icon: BarChart3,
    title: "Formation de vos équipes",
    text: "Sessions de prise en main sur site ou à distance : Word, Excel, Outlook, Teams et OneDrive pour que vos collaborateurs soient opérationnels dès le premier jour.",
  },
  {
    icon: Headset,
    title: "Support technique local",
    text: "Équipe joignable par téléphone, e-mail et WhatsApp à Abidjan. Interventions sur site et assistance à distance partout en Côte d'Ivoire.",
  },
];

const AVANTAGES = [
  {
    icon: Monitor,
    title: "Logiciels toujours à jour",
    description:
      "Avec Office 365, vous disposez toujours de la dernière version de Word, Excel et PowerPoint. Plus besoin d'acheter une nouvelle licence à chaque mise à jour.",
  },
  {
    icon: Cloud,
    title: "Travaillez de partout",
    description:
      "Accédez à vos documents depuis le bureau, la maison ou en déplacement. OneDrive synchronise vos fichiers sur tous vos appareils automatiquement.",
  },
  {
    icon: Users,
    title: "Collaboration en temps réel",
    description:
      "Plusieurs collaborateurs peuvent modifier un même document Word ou Excel simultanément. Fini les versions v1, v2, v3 par e-mail.",
  },
  {
    icon: Lock,
    title: "Sécurité de niveau entreprise",
    description:
      "Chiffrement des données, anti-phishing, anti-rançongiciel et authentification multifacteur. Vos données sont protégées par l'infrastructure Microsoft.",
  },
];

const FAQ = [
  {
    q: "Quelle est la différence entre Office 365 et Microsoft 365 ?",
    a: "Office 365 est l'ancien nom de la suite bureautique cloud de Microsoft, renommée Microsoft 365 en 2020. Les deux désignent le même produit : Word, Excel, PowerPoint, Outlook, Teams et OneDrive avec des mises à jour continues et un stockage cloud inclus.",
  },
  {
    q: "Combien coûte une licence Office 365 à Abidjan ?",
    a: "Le prix dépend de la formule choisie (Basic, Standard ou Premium) et du nombre d'utilisateurs. Contactez-nous pour un devis personnalisé en francs CFA, sans engagement. Nous facturons par virement bancaire ou Mobile Money.",
  },
  {
    q: "Puis-je installer Office 365 sur plusieurs ordinateurs ?",
    a: "Oui, avec les formules Business Standard et Premium, chaque utilisateur peut installer les logiciels Office sur jusqu'à 5 PC ou Mac, 5 tablettes et 5 smartphones. La formule Business Basic donne accès aux versions web et mobile uniquement.",
  },
  {
    q: "Pouvez-vous migrer nos e-mails vers Office 365 ?",
    a: "Oui, nous assurons la migration complète depuis Gmail, Yahoo, un hébergement cPanel/OVH ou un ancien serveur Exchange. Tous vos e-mails, contacts et calendriers sont transférés sans perte de données ni interruption de service.",
  },
  {
    q: "Office 365 fonctionne-t-il sans connexion Internet ?",
    a: "Oui. Les applications installées (Word, Excel, PowerPoint, Outlook) fonctionnent hors connexion. Vos documents sont synchronisés automatiquement dès que vous retrouvez une connexion Internet.",
  },
  {
    q: "Quelle formule Office 365 choisir pour une PME à Abidjan ?",
    a: "Pour la plupart des PME, nous recommandons Microsoft 365 Business Standard : elle inclut les applications Office installables, Teams, OneDrive et la messagerie Exchange. Les entreprises avec des besoins de sécurité avancés opteront pour Business Premium.",
  },
  {
    q: "Proposez-vous un support technique après l'installation ?",
    a: "Oui, notre équipe basée à Abidjan Cocody assure le support technique par téléphone, e-mail et WhatsApp. Nous intervenons sur site à Abidjan et à distance dans toute la Côte d'Ivoire pour résoudre vos problèmes Office 365.",
  },
  {
    q: "Comment payer les licences Office 365 en Côte d'Ivoire ?",
    a: "Nous facturons en francs CFA avec une facture conforme. Le règlement se fait par virement bancaire, chèque ou Mobile Money (Orange Money, Wave, MTN Money). Les licences sont disponibles en engagement mensuel ou annuel.",
  },
  {
    q: "Office 365 inclut-il un antivirus ?",
    a: "La formule Business Premium inclut Microsoft Defender for Business, un antivirus et anti-malware avancé. Les formules Basic et Standard bénéficient de la protection anti-spam et anti-phishing intégrée à Exchange Online.",
  },
  {
    q: "Peut-on ajouter ou supprimer des utilisateurs facilement ?",
    a: "Oui, nous ajustons le nombre de licences en fonction de vos recrutements et départs. L'ajout ou la suppression d'un utilisateur se fait sous 24h, avec facturation au prorata.",
  },
];

function LogicielOffice365Page() {
  return (
    <main>
      {/* Hero */}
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
            Logiciels Office 365
          </span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Logiciel Office 365 pour entreprise à Abidjan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            Word, Excel, PowerPoint, Outlook et Teams : nous installons,
            configurons et administrons vos logiciels Office 365 avec un support
            local en Côte d&#x27;Ivoire. Licence officielle Microsoft,
            migration de messagerie et formation incluses.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              Demander un devis gratuit{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+2250100949494"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00 94
              94 94
            </a>
          </div>
        </div>
      </section>

      {/* Image + intro */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="flex items-center justify-center">
            <img
              src="/images/office-365-logiciels.png"
              alt="Logiciels Microsoft Office 365 : Outlook, PowerPoint, OneDrive, Teams, Word, OneNote, Excel"
              loading="lazy"
              decoding="async"
              width={600}
              height={500}
              className="h-auto w-full max-w-md object-contain"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold text-foreground">
              La suite Office 365 pour votre entreprise à Abidjan
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Office 365 (désormais Microsoft 365) regroupe tous les logiciels
              bureautiques dont votre entreprise a besoin : Word pour vos
              documents, Excel pour vos tableaux et analyses, PowerPoint pour
              vos présentations, Outlook pour votre messagerie professionnelle
              et Teams pour la communication d&#x27;équipe.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Contrairement aux anciennes licences Office achetées une fois,
              Office 365 est un abonnement qui vous garantit toujours la
              dernière version des logiciels, 1 To de stockage cloud par
              utilisateur et des mises à jour de sécurité automatiques.
              Voomnet Technology installe et administre vos licences à Abidjan
              et partout en Côte d&#x27;Ivoire.
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
              >
                Obtenir un devis gratuit <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Logiciels inclus */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Les logiciels inclus dans Office 365
            </h2>
            <p className="mt-4 text-muted-foreground">
              Une suite complète de logiciels bureautiques professionnels,
              accessibles sur tous vos appareils et toujours à jour.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LOGICIELS.map((logiciel) => (
              <div
                key={logiciel.name}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <logiciel.icon
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {logiciel.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {logiciel.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Pourquoi passer à Office 365 ?
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AVANTAGES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formules */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Nos formules Office 365
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choisissez la formule adaptée à votre entreprise. Devis
              personnalisé gratuit, facturation en francs CFA.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FORMULES.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                  plan.highlight
                    ? "border-primary bg-card ring-1 ring-primary"
                    : "border-border bg-card"
                }`}
              >
                {plan.highlight && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    Recommandée
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {plan.audience}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <BadgeCheck
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-md transition-transform hover:-translate-y-0.5 ${
                    plan.highlight
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                  }`}
                >
                  Demander un devis{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Notre accompagnement Office 365
            </h2>
            <p className="mt-4 text-muted-foreground">
              De l&#x27;achat des licences au support quotidien, Voomnet
              Technology gère tout pour votre entreprise à Abidjan.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Comment installer Office 365 avec Voomnet ?
          </h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Étude de vos besoins",
                description:
                  "Nous évaluons le nombre d'utilisateurs, les logiciels nécessaires et vos contraintes de sécurité pour recommander la bonne formule.",
              },
              {
                title: "Devis & licences",
                description:
                  "Devis personnalisé en francs CFA sous 48h. Nous achetons et activons vos licences officielles Microsoft.",
              },
              {
                title: "Installation & migration",
                description:
                  "Installation des logiciels sur tous vos postes, migration de votre messagerie et configuration des comptes utilisateurs.",
              },
              {
                title: "Formation & support",
                description:
                  "Formation de vos équipes sur Word, Excel, Teams et Outlook. Support technique continu à Abidjan et en Côte d'Ivoire.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Questions fréquentes — Logiciel Office 365
          </h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-border bg-card p-6 shadow-sm open:border-primary"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-foreground">
                  {item.q}
                  <CheckCircle2
                    className="h-4 w-4 flex-shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-background px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
              Prêt à équiper votre entreprise avec Office 365 ?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              Devis gratuit et personnalisé sous 48h ouvrées. Licence officielle
              Microsoft, installation et support à Abidjan.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Demander un devis{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/2250100949494?text=Bonjour%20Voomnet%20Technology%2C%20je%20souhaite%20un%20devis%20Office%20365."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> WhatsApp :
                +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks
        currentPath="/logiciel-office-365"
        relatedPaths={[
          "/microsoft-365",
          "/serveurs-systemes",
          "/infrastructure-reseaux",
        ]}
      />
    </main>
  );
}
