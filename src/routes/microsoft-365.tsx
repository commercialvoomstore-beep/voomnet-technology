import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Cloud,
  Headset,
  Mail,
  PhoneCall,
  RefreshCcw,
  ShieldCheck,
  Users,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

const TITLE = "Microsoft 365 & Messagerie Professionnelle à Abidjan | Côte d'Ivoire";
const DESCRIPTION =
  "Licences Microsoft 365 pour votre entreprise à Abidjan : messagerie professionnelle, Teams, OneDrive, Word, Excel, PowerPoint. Migration, déploiement et support par nos experts. Devis gratuit sous 48h.";

export const Route = createFileRoute("/microsoft-365")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "microsoft 365 abidjan, office 365 côte d'ivoire, messagerie professionnelle abidjan, licence microsoft 365 entreprise, migration email office 365, teams onedrive entreprise abidjan, microsoft 365 business premium, exchange online abidjan",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://voomnettechnology.ci/microsoft-365" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://voomnettechnology.ci/microsoft-365" }],
  }),
  component: Microsoft365Page,
});

type Plan = {
  name: string;
  audience: string;
  features: string[];
  highlight?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Microsoft 365 Business Basic",
    audience: "Pour les petites équipes qui démarrent",
    features: [
      "Messagerie professionnelle avec boîte aux lettres de 50 Go",
      "Microsoft Teams : réunions, chat et appels",
      "1 To de stockage OneDrive par utilisateur",
      "Versions web et mobiles de Word, Excel, PowerPoint",
      "SharePoint pour le partage de fichiers en équipe",
    ],
  },
  {
    name: "Microsoft 365 Business Standard",
    audience: "La formule la plus choisie par les PME",
    highlight: true,
    features: [
      "Tout Business Basic inclus",
      "Applications Office installables : Word, Excel, PowerPoint, Outlook",
      "Installation sur 5 PC/Mac, 5 tablettes et 5 mobiles par utilisateur",
      "Outils de création et de webinaires (Clipchamp, Forms)",
      "Collaboration en temps réel sur les documents",
    ],
  },
  {
    name: "Microsoft 365 Business Premium",
    audience: "Pour les entreprises exigeantes en sécurité",
    features: [
      "Tout Business Standard inclus",
      "Sécurité avancée avec Microsoft Defender for Business",
      "Gestion des appareils et des accès avec Microsoft Intune",
      "Protection contre le phishing et les rançongiciels",
      "Azure Information Protection pour vos données sensibles",
    ],
  },
  {
    name: "Microsoft 365 Apps for Business",
    audience: "Uniquement les applications Office",
    features: [
      "Word, Excel, PowerPoint, Outlook, OneNote, Publisher (PC)",
      "Applications toujours à jour",
      "1 To de stockage OneDrive par utilisateur",
      "Installation sur plusieurs appareils par utilisateur",
    ],
  },
  {
    name: "Office 365 E3 / Microsoft 365 E3",
    audience: "Pour les grandes organisations",
    features: [
      "Boîte aux lettres de 100 Go et archivage illimité",
      "Outils de conformité et d'eDiscovery",
      "Gestion avancée des identités et de la sécurité",
      "Administration centralisée et rapports d'usage",
      "Déploiement à grande échelle accompagné par nos équipes",
    ],
  },
  {
    name: "Exchange Online",
    audience: "La messagerie professionnelle seule",
    features: [
      "Adresses e-mail professionnelles sur votre nom de domaine",
      "Boîtes aux lettres de 50 Go ou 100 Go selon le plan",
      "Calendriers et contacts partagés",
      "Anti-spam et anti-malware intégrés",
      "Accessible depuis Outlook, le web et les mobiles",
    ],
  },
];

const SERVICES = [
  {
    icon: RefreshCcw,
    title: "Migration de votre messagerie",
    text: "Nous transférons vos e-mails, contacts et calendriers depuis Gmail, un hébergeur mutualisé ou un ancien serveur, sans perte de données ni interruption.",
  },
  {
    icon: BadgeCheck,
    title: "Gestion des licences",
    text: "Nous dimensionnons le nombre de licences, les attribuons à vos collaborateurs et ajustons votre parc au fil de vos recrutements.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurisation des accès",
    text: "Mise en place de l'authentification multifacteur (MFA), des politiques de mots de passe et des règles de protection des données.",
  },
  {
    icon: Users,
    title: "Formation des utilisateurs",
    text: "Prise en main de Teams, OneDrive, SharePoint et Outlook pour que vos équipes exploitent pleinement les outils dès le premier jour.",
  },
  {
    icon: Cloud,
    title: "Sauvegarde de vos données",
    text: "Options de sauvegarde externalisée de vos boîtes mails et fichiers pour vous prémunir contre les suppressions accidentelles.",
  },
  {
    icon: Headset,
    title: "Support local à Abidjan",
    text: "Une équipe joignable par téléphone, e-mail et WhatsApp, avec interventions sur site à Abidjan et assistance à distance partout en Côte d'Ivoire.",
  },
];

const FAQ = [
  {
    q: "Combien de licences nous faut-il ?",
    a: "Une licence par utilisateur. Nous étudions avec vous le profil de chaque collaborateur (bureautique simple, mobilité, besoins de sécurité) pour attribuer la bonne formule à chacun et éviter les dépenses inutiles.",
  },
  {
    q: "Pouvez-vous migrer notre messagerie actuelle ?",
    a: "Oui. Nous migrons vos boîtes depuis Gmail, Yahoo, un hébergement mutualisé (cPanel, OVH…) ou un serveur Exchange existant, en conservant l'intégralité de vos messages, contacts et calendriers.",
  },
  {
    q: "Y a-t-il un engagement de durée ?",
    a: "Les formules sont disponibles en engagement mensuel ou annuel. Nous vous présentons les deux options dans le devis afin que vous choisissiez celle qui convient à votre organisation.",
  },
  {
    q: "Comment se passe le règlement ?",
    a: "Nous facturons en francs CFA, par virement bancaire ou Mobile Money, avec une facture conforme pour votre comptabilité. Le détail des modalités figure dans chaque devis.",
  },
];

function Microsoft365Page() {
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
            Microsoft 365
          </span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Microsoft 365 pour les entreprises à Abidjan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            Messagerie professionnelle sur votre nom de domaine, Word, Excel, PowerPoint, Teams et OneDrive :
            nous déployons, migrons et administrons vos licences Microsoft 365, avec un support local en Côte d&#x27;Ivoire.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+2250100949494"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00 94 94 94
            </a>
          </div>
        </div>
      </section>

      {/* Formules */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Nos formules Microsoft 365
            </h2>
            <p className="mt-4 text-muted-foreground">
              Plusieurs formules adaptées à chaque taille d&#x27;entreprise. Les tarifs dépendent du nombre
              d&#x27;utilisateurs et de vos besoins : demandez un devis personnalisé, gratuit et sans engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${
                  plan.highlight ? "border-primary bg-card ring-1 ring-primary" : "border-border bg-card"
                }`}
              >
                {plan.highlight && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    Recommandée
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{plan.audience}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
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
                  Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services inclus */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Bien plus que des licences
            </h2>
            <p className="mt-4 text-muted-foreground">
              Voomnet Technology vous accompagne de la migration au support quotidien de vos utilisateurs.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div key={service.title} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Questions fréquentes
          </h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-border bg-card p-6 shadow-sm open:border-primary"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-foreground">
                  {item.q}
                  <Mail className="h-4 w-4 flex-shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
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
            style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
              Prêt à passer à Microsoft 365 ?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              Décrivez-nous vos besoins : nous vous envoyons un devis clair et personnalisé sous 48h ouvrées.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/2250100949494?text=Bonjour%20Voomnet%20Technology%2C%20je%20souhaite%20un%20devis%20Microsoft%20365."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> WhatsApp : +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks currentPath="/microsoft-365" />
    </main>
  );
}
