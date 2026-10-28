import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Cctv,
  HardDrive,
  MonitorSmartphone,
  Network,
  PhoneCall,
  Video,
  Wrench,
} from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { VIDEOSURVEILLANCE_FAQ, VIDEOSURVEILLANCE_SERVICES } from "@/data/videosurveillance";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE = "Installation Caméra de Surveillance Abidjan - Vidéosurveillance";
const DESCRIPTION =
  "Installation caméra de surveillance à Abidjan : vidéosurveillance IP, CCTV, enregistreur NVR, surveillance à distance sur smartphone. Devis gratuit en Côte d'Ivoire.";

const SERVICE_ICONS: Record<string, typeof Network> = {
  "installation-camera-surveillance": Cctv,
  "camera-ip": Video,
  "enregistreur-nvr": HardDrive,
  "surveillance-a-distance": MonitorSmartphone,
  "camera-securite-entreprise": Building2,
  "maintenance-videosurveillance": Wrench,
};

const STRENGTHS = [
  {
    title: "Un interlocuteur unique",
    description:
      "Étude, caméras, câblage, enregistreur, accès à distance et maintenance : un seul prestataire pour toute votre vidéosurveillance.",
  },
  {
    title: "La sécurité informatique en plus",
    description:
      "Intégrateur réseau, nous isolons vos caméras et sécurisons les accès : votre vidéosurveillance ne devient pas une porte d'entrée pour les pirates.",
  },
  {
    title: "Une équipe locale",
    description:
      "Basés à Cocody Angré, nous installons et maintenons votre vidéosurveillance à Abidjan et partout en Côte d'Ivoire.",
  },
  {
    title: "Un système respectueux",
    description:
      "Implantation des caméras proportionnée et accès aux images réservé aux personnes autorisées, dans le respect de la vie privée.",
  },
];

const STEPS = [
  {
    title: "Visite & audit",
    description: "Visite du site, analyse des risques et des zones à protéger.",
  },
  {
    title: "Conception & devis",
    description: "Plan d'implantation des caméras et devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Déploiement",
    description: "Câblage, pose des caméras, réglages et configuration de l'enregistreur.",
  },
  {
    title: "Recette & suivi",
    description: "Accès mobile, formation des utilisateurs et maintenance préventive.",
  },
];

export const Route = createFileRoute("/videosurveillance/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "vidéosurveillance Côte d'Ivoire, vidéosurveillance Abidjan, système de vidéosurveillance, installation caméra de surveillance, caméra IP, installation CCTV, NVR, surveillance à distance, caméra de sécurité entreprise, maintenance vidéosurveillance",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/videosurveillance` },
      { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/videosurveillance` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(VIDEOSURVEILLANCE_FAQ) }],
  }),
  component: VideosurveillancePage,
});

function VideosurveillancePage() {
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
              Vidéosurveillance
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Vidéosurveillance à Abidjan et en Côte d&#x27;Ivoire
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Caméras IP, enregistreurs NVR, surveillance à distance : Voomnet Technology conçoit,
              installe et maintient des systèmes de vidéosurveillance pour les entreprises,
              commerces et résidences, à Abidjan et partout en Côte d&#x27;Ivoire.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Sécuriser mes locaux <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                alt="Poste de supervision de vidéosurveillance installé par Voomnet Technology"
                loading="lazy"
                decoding="async"
                width={1408}
                height={912}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-foreground">
                Un système de vidéosurveillance pensé pour votre site
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Un bon système de vidéosurveillance dissuade les intrusions, protège vos biens, vos
                équipes et vos clients, et fournit des images exploitables en cas d&#x27;incident.
                Encore faut-il que les caméras soient bien placées, que l&#x27;image soit nette de
                jour comme de nuit et que les enregistrements soient disponibles le jour où vous en
                avez besoin.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Bureaux, commerces, entrepôts, hôtels, écoles, cliniques, sites industriels et
                résidences : nous concevons chaque installation à partir d&#x27;une visite du site.
                Nos caméras IP s&#x27;appuient sur un{" "}
                <Link
                  to="/infrastructure-reseaux"
                  className="font-semibold text-primary hover:underline"
                >
                  réseau câblé et sécurisé
                </Link>
                , et les caméras de vos agences peuvent être centralisées au siège grâce à l&#x27;
                <Link
                  to="/interconnexion-sites"
                  className="font-semibold text-primary hover:underline"
                >
                  interconnexion de sites
                </Link>
                . Pour une sécurité globale, la vidéosurveillance se combine avec le{" "}
                <Link
                  to="/controle-acces"
                  className="font-semibold text-primary hover:underline"
                >
                  contrôle d&#x27;accès
                </Link>{" "}
                et l&#x27;
                <Link
                  to="/alarme-anti-intrusion"
                  className="font-semibold text-primary hover:underline"
                >
                  alarme anti-intrusion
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
                Nos solutions de vidéosurveillance
              </h2>
              <p className="mt-4 text-muted-foreground">
                Choisissez un service pour découvrir notre approche, nos prestations et les réponses
                à vos questions.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VIDEOSURVEILLANCE_SERVICES.map((service) => {
                const Icon = SERVICE_ICONS[service.slug] ?? Network;
                return (
                  <li key={service.slug}>
                    <Link
                      to="/videosurveillance/$service"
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
              Comment se déroule votre projet de vidéosurveillance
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
            <FaqList faq={VIDEOSURVEILLANCE_FAQ} />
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
                Besoin de sécuriser vos locaux ?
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

        <InternalLinks currentPath="/videosurveillance" relatedPaths={["/controle-acces", "/alarme-anti-intrusion", "/infrastructure-reseaux"]} />
      </main>
    </>
  );
}
