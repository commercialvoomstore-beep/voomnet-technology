import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  HardHat,
  PhoneCall,
  Satellite,
  ShieldCheck,
  TreePine,
} from "lucide-react";
import { useState } from "react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { SATELLITE_FAQ, SATELLITE_SERVICES } from "@/data/internet-satellite";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE = "Internet par Satellite Abidjan - Starlink & VSAT Côte d'Ivoire";
const DESCRIPTION =
  "Internet par satellite en Côte d'Ivoire : installation Starlink entreprise, VSAT, connexion chantier BTP, backup satellite et Internet zone rurale. Devis gratuit à Abidjan.";

const SERVICE_ICONS: Record<string, typeof Satellite> = {
  "internet-satellite-vsat": Globe,
  "starlink-entreprise": Satellite,
  "internet-satellite-chantier": HardHat,
  "liaison-satellite-secours": ShieldCheck,
  "internet-satellite-zone-rurale": TreePine,
};

const ALL_FAQ = [...SATELLITE_SERVICES.flatMap((s) => s.faq), ...SATELLITE_FAQ];

const STRENGTHS = [
  {
    title: "Internet partout en CI",
    description:
      "Starlink ou VSAT : nous connectons vos sites même sans fibre ni 4G, partout en Côte d'Ivoire.",
  },
  {
    title: "Intégration réseau complète",
    description:
      "Pare-feu, VPN, VLAN, supervision : la liaison satellite est intégrée à votre réseau d'entreprise comme n'importe quel autre accès.",
  },
  {
    title: "Continuité garantie",
    description:
      "En secours de votre fibre, la liaison satellite bascule automatiquement : zéro coupure, zéro intervention.",
  },
  {
    title: "Équipe locale à Abidjan",
    description:
      "Basés à Cocody Angré, nous intervenons rapidement à Abidjan et dans toutes les régions de Côte d'Ivoire.",
  },
];

const STEPS = [
  {
    title: "Étude du site",
    description: "Visite technique, évaluation de la couverture satellite et des besoins en bande passante.",
  },
  {
    title: "Choix & devis",
    description: "Recommandation Starlink ou VSAT, devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Installation",
    description: "Pose de l'antenne, déploiement du réseau Wi-Fi, pare-feu et VPN.",
  },
  {
    title: "Supervision & support",
    description: "Surveillance de la liaison, alertes et maintenance continue.",
  },
];

export const Route = createFileRoute("/internet-par-satellite/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "internet par satellite, internet satellite Côte d'Ivoire, internet satellite Abidjan, Starlink entreprise, VSAT entreprise, internet satellite chantier, backup satellite, internet zone rurale, connexion satellite, internet satellite mine, internet satellite plantation",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/internet-par-satellite` },
      { property: "og:image", content: `${BASE_URL}/images/hero-datacenter.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/hero-datacenter.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/internet-par-satellite` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(ALL_FAQ) }],
  }),
  component: InternetSatellitePage,
});

function ServiceSection({ service, index }: { service: (typeof SATELLITE_SERVICES)[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const Icon = SERVICE_ICONS[service.slug] ?? Satellite;
  const isEven = index % 2 === 0;

  return (
    <article id={service.slug} className={`${isEven ? "bg-background" : "bg-muted"} px-4 py-20 sm:px-6 lg:px-8`}>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              {service.kicker}
            </span>
          </div>
          <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            {service.name}
          </h2>
          <p className="mt-2 text-lg font-medium text-muted-foreground">{service.headline}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{service.intro}</p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 font-display text-xl font-bold text-foreground">Nos prestations</h3>
              <ul className="space-y-3">
                {service.actions.map((action) => (
                  <li key={action} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-display text-xl font-bold text-foreground">Ce que cela vous apporte</h3>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-6 py-4 text-left font-display text-lg font-bold text-foreground transition-colors hover:border-primary"
            >
              Questions fréquentes — {service.shortName}
              <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
            {open && (
              <div className="mt-4">
                <FaqList faq={service.faq} />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function InternetSatellitePage() {
  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-brand-navy pt-32 pb-16 text-secondary-foreground sm:pt-36 sm:pb-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
            }}
            aria-hidden="true"
          ></div>
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              Internet par satellite
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Internet par satellite en Côte d&#x27;Ivoire
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Starlink, VSAT, liaison de secours ou connexion de chantier : Voomnet Technology installe
              et intègre l&#x27;Internet par satellite pour les entreprises à Abidjan et partout en
              Côte d&#x27;Ivoire. Connectez vos sites, même sans fibre ni 4G.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Demander un devis gratuit <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+2250100949494"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </section>

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
              <img
                src="/images/hero-datacenter.jpg"
                alt="Installation d'antenne satellite pour entreprise en Côte d'Ivoire"
                loading="lazy"
                decoding="async"
                width={1408}
                height={912}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                L&#x27;Internet satellite pour les entreprises ivoiriennes
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                En Côte d&#x27;Ivoire, de nombreux sites d&#x27;entreprise ne sont pas couverts par
                la fibre optique ou la 4G : plantations de cacao et d&#x27;hévéa, mines, chantiers
                BTP, entrepôts en zone industrielle, agences en ville secondaire. L&#x27;Internet
                par satellite est la solution pour les connecter au monde et à votre réseau
                d&#x27;entreprise.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Même dans les zones bien desservies, une liaison satellite de secours protège votre
                activité contre les coupures de fibre et les pannes opérateur. Nous installons la
                connexion, déployons le réseau Wi-Fi, configurons le pare-feu et le VPN, et
                supervisons l&#x27;ensemble. Découvrez aussi notre expertise en{" "}
                <Link
                  to="/interconnexion-sites"
                  className="font-semibold text-primary hover:underline"
                >
                  interconnexion de sites
                </Link>{" "}
                et en{" "}
                <Link
                  to="/infrastructure-reseaux"
                  className="font-semibold text-primary hover:underline"
                >
                  infrastructure réseau
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <nav className="border-y border-border bg-muted/60 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3">
            {SATELLITE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] ?? Satellite;
              return (
                <a
                  key={service.slug}
                  href={`#${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {service.shortName}
                </a>
              );
            })}
          </div>
        </nav>

        {SATELLITE_SERVICES.map((service, index) => (
          <ServiceSection key={service.slug} service={service} index={index} />
        ))}

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Pourquoi choisir Voomnet Technology ?
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STRENGTHS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Comment se déroule votre projet
            </h2>
            <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, index) => (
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

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Questions fréquentes — Internet par satellite
            </h2>
            <FaqList faq={SATELLITE_FAQ} />
          </div>
        </section>

        <section className="bg-background px-4 pb-16 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)",
              }}
              aria-hidden="true"
            ></div>
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
                Besoin d&#x27;Internet par satellite ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Étude gratuite de votre site et devis détaillé sous 48h ouvrées, à Abidjan et partout
                en Côte d&#x27;Ivoire.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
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
          </div>
        </section>

        <InternalLinks currentPath="/internet-par-satellite" relatedPaths={["/interconnexion-sites", "/infrastructure-reseaux", "/serveurs-systemes"]} />
      </main>
    </>
  );
}
