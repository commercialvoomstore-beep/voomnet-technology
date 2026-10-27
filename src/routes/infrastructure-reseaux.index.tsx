import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Cable,
  Network,
  PhoneCall,
  Server,
  Settings,
  Spline,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { NETWORK_FAQ, NETWORK_SERVICES, faqJsonLd } from "@/data/infrastructure-reseaux";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE = "Infrastructure Informatique & Réseau en Côte d'Ivoire | Abidjan";
const DESCRIPTION =
  "Intégrateur réseau en Côte d'Ivoire : installation réseau, LAN, Wi-Fi entreprise, câblage Cat6A, fibre optique, baies, configuration et maintenance à Abidjan.";

const NETWORK_ICONS: Record<string, typeof Network> = {
  "installation-reseau-informatique": Building2,
  "reseau-lan": Network,
  "wifi-professionnel": Wifi,
  "cablage-informatique": Cable,
  "cablage-reseau-cat6a": Zap,
  "fibre-optique": Spline,
  "baie-informatique": Server,
  "configuration-reseau": Settings,
  "maintenance-reseau": Wrench,
};

const STRENGTHS = [
  {
    title: "Un interlocuteur unique",
    description:
      "Étude, fourniture du matériel, câblage, installation, configuration et maintenance : un seul intégrateur réseau pilote tout votre projet.",
  },
  {
    title: "Des installations aux normes",
    description:
      "Câblage structuré selon les règles de l'art, liens testés, repérage normalisé et dossier technique remis à la fin du chantier.",
  },
  {
    title: "Une équipe locale",
    description:
      "Basés à Cocody Angré, nous intervenons rapidement à Abidjan et partout en Côte d'Ivoire, sur site et à distance.",
  },
  {
    title: "Une vision à long terme",
    description:
      "Nous dimensionnons votre infrastructure pour vos besoins actuels et pour la croissance de votre entreprise.",
  },
];

const STEPS = [
  {
    title: "Visite & audit",
    description: "Relevé du site, de l'existant et de vos usages, sans engagement.",
  },
  {
    title: "Conception & devis",
    description: "Architecture, plans d'implantation et devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Déploiement",
    description: "Câblage, installation et configuration planifiés pour limiter les coupures.",
  },
  {
    title: "Recette & suivi",
    description: "Tests, documentation, formation de vos équipes et maintenance.",
  },
];

export const Route = createFileRoute("/infrastructure-reseaux/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "infrastructure informatique Côte d'Ivoire, infrastructure réseau Abidjan, intégrateur réseau Côte d'Ivoire, installation réseau informatique, réseau LAN, Wi-Fi entreprise, câblage réseau Cat6A, fibre optique, baie informatique, maintenance réseau",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/infrastructure-reseaux` },
      { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/infrastructure-reseaux` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(NETWORK_FAQ) }],
  }),
  component: InfrastructureReseauxPage,
});

function InfrastructureReseauxPage() {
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
              Infrastructure & réseaux
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Infrastructure informatique et réseau en Côte d&#x27;Ivoire
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Intégrateur réseau basé à Abidjan, Voomnet Technology conçoit, installe et maintient
              l&#x27;infrastructure réseau des entreprises : câblage, fibre optique, baies, LAN,
              Wi-Fi professionnel, configuration et maintenance.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Demander une visite technique <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                src="/images/infogerance-africa.jpg"
                alt="Techniciens Voomnet Technology installant une infrastructure réseau en baie à Abidjan"
                loading="lazy"
                decoding="async"
                width={1408}
                height={912}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                Votre intégrateur réseau à Abidjan
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                L&#x27;infrastructure réseau est le socle de toute votre informatique : postes,
                serveurs, téléphonie IP, vidéosurveillance, accès Internet et applications cloud en
                dépendent. Une infrastructure mal conçue entraîne lenteurs, coupures et failles de
                sécurité.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Nous prenons en charge votre projet de bout en bout, du câblage structuré à la
                configuration des équipements, pour les bureaux, commerces, hôtels, écoles,
                cliniques, entrepôts et sites industriels. Une fois votre réseau en place, nous
                pouvons en assurer la supervision et la maintenance dans le cadre de notre offre
                d&#x27;
                <Link to="/infogerance" className="font-semibold text-primary hover:underline">
                  infogérance
                </Link>
                . Le réseau local sert aussi de fondation à l&#x27;
                <Link to="/interconnexion-sites" className="font-semibold text-primary hover:underline">
                  interconnexion de vos sites
                </Link>{" "}
                et à l&#x27;hébergement de vos{" "}
                <Link to="/serveurs-systemes" className="font-semibold text-primary hover:underline">
                  serveurs &amp; systèmes
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Nos services d&#x27;infrastructure réseau
              </h2>
              <p className="mt-4 text-muted-foreground">
                Choisissez un service pour découvrir notre approche, nos prestations et les réponses
                à vos questions.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {NETWORK_SERVICES.map((service) => {
                const Icon = NETWORK_ICONS[service.slug] ?? Network;
                return (
                  <li key={service.slug}>
                    <Link
                      to="/infrastructure-reseaux/$service"
                      params={{ service: service.slug }}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                    >
                      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                        {service.name}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {service.summary}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        En savoir plus <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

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
              Comment se déroule votre projet réseau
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
              Questions fréquentes
            </h2>
            <FaqList faq={NETWORK_FAQ} />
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
                Un projet d&#x27;infrastructure réseau ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Visite technique gratuite et devis détaillé sous 48h ouvrées, à Abidjan et partout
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

        <InternalLinks currentPath="/infrastructure-reseaux" relatedPaths={["/interconnexion-sites", "/serveurs-systemes", "/videosurveillance"]} />
      </main>
    </>
  );
}
