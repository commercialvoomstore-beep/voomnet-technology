import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Headset,
  Network,
  PhoneCall,
  PhoneForwarded,
  Server,
  Smartphone,
} from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { TELEPHONIE_FAQ, TELEPHONIE_SERVICES } from "@/data/telephonie-entreprise";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE = "Téléphonie IP Côte d'Ivoire : Solutions pour Entreprise | Abidjan";
const DESCRIPTION =
  "Solutions de téléphonie d'entreprise en Côte d'Ivoire : téléphonie IP et VoIP, installation IPBX, standard téléphonique IP, téléphonie LAN et DECT à Abidjan.";

const SERVICE_ICONS: Record<string, typeof Network> = {
  "telephonie-ip-voip": PhoneCall,
  "installation-ipbx": Server,
  "standard-telephonique-ip": PhoneForwarded,
  "telephonie-lan": Network,
  "telephonie-dect": Smartphone,
};

const STRENGTHS = [
  {
    title: "Un interlocuteur unique",
    description:
      "Réseau, IPBX, postes, lignes SIP et maintenance : un seul prestataire pour toute votre téléphonie, sans renvoi de responsabilité.",
  },
  {
    title: "Le réseau maîtrisé",
    description:
      "Intégrateur réseau, nous préparons votre LAN pour la voix : c'est la condition d'appels clairs et sans coupure.",
  },
  {
    title: "Une équipe locale",
    description:
      "Basés à Cocody Angré, nous installons et maintenons votre téléphonie à Abidjan et partout en Côte d'Ivoire.",
  },
  {
    title: "Des solutions ouvertes",
    description:
      "IPBX sur site ou cloud, postes de grandes marques et protocole SIP standard : vous n'êtes pas enfermé chez un fournisseur.",
  },
];

const STEPS = [
  {
    title: "Visite & audit",
    description: "Analyse de votre téléphonie actuelle, de vos lignes et de votre réseau.",
  },
  {
    title: "Conception & devis",
    description: "Choix de l'IPBX, des postes et des lignes, devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Déploiement",
    description: "Installation et bascule des lignes planifiées pour ne perdre aucun appel.",
  },
  {
    title: "Recette & suivi",
    description: "Formation des utilisateurs, supervision et maintenance.",
  },
];

export const Route = createFileRoute("/telephonie-entreprise/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "téléphonie entreprise, solution téléphonique entreprise, téléphonie IP Côte d'Ivoire, téléphonie IP, téléphonie VoIP, IPBX, installation IPBX, standard téléphonique IP, téléphonie LAN, téléphonie DECT",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/telephonie-entreprise` },
      { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/telephonie-entreprise` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(TELEPHONIE_FAQ) }],
  }),
  component: TelephonieEntreprisePage,
});

function TelephonieEntreprisePage() {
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
              Téléphonie d&#x27;entreprise
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Téléphonie IP et solutions téléphoniques pour entreprise en Côte d&#x27;Ivoire
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Standard téléphonique IP, postes fixes, DECT et mobilité : Voomnet Technology conçoit,
              installe et maintient la téléphonie des entreprises à Abidjan et partout en Côte
              d&#x27;Ivoire.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Moderniser ma téléphonie <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                src="/images/team-it-abidjan.jpg"
                alt="Équipe Voomnet Technology déployant une solution de téléphonie IP en entreprise"
                loading="lazy"
                decoding="async"
                width={1408}
                height={912}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                Une téléphonie d&#x27;entreprise moderne et maîtrisée
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Le téléphone reste le premier canal de contact de vos clients. Une solution
                téléphonique d&#x27;entreprise moderne doit garantir que chaque appel aboutit à la
                bonne personne, au bureau comme en déplacement, tout en maîtrisant les coûts de
                communication.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                De la PME au groupe multi-sites, nous déployons des solutions de téléphonie IP
                basées sur des IPBX éprouvés et des postes professionnels. Vos agences partagent le
                même standard grâce à notre offre d&#x27;
                <Link
                  to="/interconnexion-sites"
                  className="font-semibold text-primary hover:underline"
                >
                  interconnexion de sites
                </Link>
                . La qualité de la voix repose sur un{" "}
                <Link to="/infrastructure-reseaux" className="font-semibold text-primary hover:underline">
                  réseau local performant
                </Link>
                , et nous pouvons ensuite administrer votre téléphonie dans le cadre de notre{" "}
                <Link to="/infogerance" className="font-semibold text-primary hover:underline">
                  infogérance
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
                Nos solutions de téléphonie d&#x27;entreprise
              </h2>
              <p className="mt-4 text-muted-foreground">
                Choisissez un service pour découvrir notre approche, nos prestations et les réponses
                à vos questions.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TELEPHONIE_SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.slug] ?? Network;
                return (
                  <li key={service.slug}>
                    <Link
                      to="/telephonie-entreprise/$service"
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
              Comment se déroule votre projet de téléphonie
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
            <FaqList faq={TELEPHONIE_FAQ} />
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
                Envie de moderniser votre téléphonie ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Audit gratuit de votre téléphonie et devis détaillé sous 48h ouvrées, à Abidjan et
                partout en Côte d&#x27;Ivoire.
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

        <InternalLinks currentPath="/telephonie-entreprise" relatedPaths={["/infrastructure-reseaux", "/interconnexion-sites", "/serveurs-systemes"]} />
      </main>
    </>
  );
}
