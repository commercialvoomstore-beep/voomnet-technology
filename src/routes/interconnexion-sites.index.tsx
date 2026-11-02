import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building,
  LockKeyhole,
  Network,
  PhoneCall,
  RadioTower,
  Satellite,
  Waypoints,
} from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { INTERCONNEXION_FAQ, INTERCONNEXION_SERVICES } from "@/data/interconnexion-sites";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE = "Interconnexion de Sites Abidjan - VPN & Liaison Radio";
const DESCRIPTION =
  "Interconnexion de sites en Côte d'Ivoire : VPN site à site, liaison point à point, radio longue distance, Starlink entreprise. Installation réseau multi-sites à Abidjan.";

const SERVICE_ICONS: Record<string, typeof Network> = {
  "vpn-site-a-site": LockKeyhole,
  "liaison-point-a-point": Waypoints,
  "liaison-radio-longue-distance": RadioTower,
  "interconnexion-agences": Building,
  "reseau-multi-sites": Network,
  "starlink-entreprise": Satellite,
};

const STRENGTHS = [
  {
    title: "Un interlocuteur unique",
    description:
      "Étude, fourniture des équipements, installation, configuration et supervision de toutes vos liaisons par un seul intégrateur.",
  },
  {
    title: "La bonne technologie pour chaque site",
    description:
      "VPN, fibre, radio, 4G/5G ou satellite : nous comparons les options disponibles et retenons la plus adaptée à chaque implantation.",
  },
  {
    title: "Une équipe locale",
    description:
      "Basés à Cocody Angré, nous intervenons à Abidjan et dans toutes les régions de Côte d'Ivoire, en ville comme en zone rurale.",
  },
  {
    title: "La continuité avant tout",
    description:
      "Liaisons de secours, basculement automatique et supervision : vos sites restent connectés même en cas de panne d'un opérateur.",
  },
];

const STEPS = [
  {
    title: "Visite & audit",
    description: "Relevé de vos sites, des accès disponibles et des flux à échanger.",
  },
  {
    title: "Conception & devis",
    description: "Choix des liaisons, architecture et devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Déploiement",
    description: "Installation site par site, sans interrompre votre activité.",
  },
  {
    title: "Recette & suivi",
    description: "Mesures de débit, documentation, supervision et maintenance.",
  },
];

export const Route = createFileRoute("/interconnexion-sites/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "interconnexion de sites, interconnexion réseau, réseau inter-sites, interconnexion de sites Abidjan, interconnexion réseau Côte d'Ivoire, VPN site à site, liaison point à point, liaison radio, réseau multi-sites, Starlink entreprise Côte d'Ivoire",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/interconnexion-sites` },
      { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/interconnexion-sites` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(INTERCONNEXION_FAQ) }],
  }),
  component: InterconnexionSitesPage,
});

function InterconnexionSitesPage() {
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
              Interconnexion de sites
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Interconnexion de sites et réseau inter-sites en Côte d&#x27;Ivoire
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Siège, agences, entrepôts, usines, chantiers : Voomnet Technology relie tous vos sites
              en un seul réseau sécurisé, à Abidjan et partout en Côte d&#x27;Ivoire, par VPN,
              liaison point à point, liaison radio ou satellite Starlink.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Étudier mon interconnexion <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                alt="Supervision centralisée des liaisons entre les sites d'une entreprise"
                loading="lazy"
                decoding="async"
                width={1408}
                height={912}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                Un seul réseau pour tous vos sites
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Quand votre entreprise s&#x27;étend sur plusieurs implantations, chaque site doit
                accéder aux mêmes applications, fichiers, serveurs et à la même téléphonie.
                L&#x27;interconnexion réseau relie ces sites entre eux de façon sécurisée, avec le
                débit et la disponibilité qu&#x27;exige votre activité.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Banques et microfinances, distribution, santé, industrie, BTP, agriculture : nous
                choisissons pour chaque site la liaison la plus adaptée, ajoutons une liaison de
                secours et supervisons l&#x27;ensemble. À l&#x27;intérieur de chaque site, nous
                réalisons aussi le câblage, le Wi-Fi et la baie via notre pôle{" "}
                <Link
                  to="/infrastructure-reseaux"
                  className="font-semibold text-primary hover:underline"
                >
                  infrastructure &amp; réseaux
                </Link>
                . Les liaisons inter-sites supportent aussi la{" "}
                <Link
                  to="/telephonie-entreprise"
                  className="font-semibold text-primary hover:underline"
                >
                  téléphonie IP
                </Link>{" "}
                entre vos agences.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Nos solutions d&#x27;interconnexion
              </h2>
              <p className="mt-4 text-muted-foreground">
                Choisissez un service pour découvrir notre approche, nos prestations et les réponses
                à vos questions.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {INTERCONNEXION_SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.slug] ?? Network;
                return (
                  <li key={service.slug}>
                    <Link
                      to="/interconnexion-sites/$service"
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
              Comment se déroule votre projet d&#x27;interconnexion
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
            <FaqList faq={INTERCONNEXION_FAQ} />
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
                Des sites à relier ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Étude gratuite de vos sites et devis détaillé sous 48h ouvrées, à Abidjan et partout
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

        <InternalLinks currentPath="/interconnexion-sites" relatedPaths={["/infrastructure-reseaux", "/telephonie-entreprise", "/serveurs-systemes"]} />
      </main>
    </>
  );
}
