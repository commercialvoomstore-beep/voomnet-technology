import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";
import { IT_DOMAINS } from "@/data/it-domains";
import { SEO_SERVICES } from "@/data/seo-services";
import { FORMATION_POLES } from "@/data/formation";
import { NETWORK_SERVICES } from "@/data/infrastructure-reseaux";
import { INTERCONNEXION_SERVICES } from "@/data/interconnexion-sites";
import { TELEPHONIE_SERVICES } from "@/data/telephonie-entreprise";
import { VIDEOSURVEILLANCE_SERVICES } from "@/data/videosurveillance";
import { CONTROLE_ACCES_SERVICES } from "@/data/controle-acces";
import { ALARME_SERVICES } from "@/data/alarme-anti-intrusion";
import { INCENDIE_SERVICES } from "@/data/securite-incendie";
import { SERVEURS_SERVICES } from "@/data/serveurs-systemes";
import { SATELLITE_SERVICES } from "@/data/internet-satellite";

const TITLE = "Services Informatiques Abidjan - Réseau, Sécurité & Cloud";
const DESCRIPTION =
  "Tous nos services IT à Abidjan : installation réseau, caméra de surveillance, contrôle d'accès, serveur, cybersécurité, Microsoft 365, création web et formation. Devis gratuit.";

type ServicePole = {
  to: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: string;
  highlights: string[];
};

const SERVICE_POLES: ServicePole[] = [
  {
    to: "/infogerance",
    kicker: "Pôle Infogérance",
    title: "Infogérance & support IT",
    description:
      "Nous prenons en charge tout ou partie de votre système d'information : infrastructure, support utilisateurs, sécurité, sauvegarde et cloud, avec une supervision 24/7.",
    image: "/images/infogerance-africa.jpg",
    imageAlt: "Techniciens Voomnet Technology intervenant sur une infrastructure réseau à Abidjan",
    cta: "Découvrir l'infogérance",
    highlights: IT_DOMAINS.slice(0, 6).map((domain) => domain.name),
  },
  {
    to: "/infrastructure-reseaux",
    kicker: "Infrastructure & réseaux",
    title: "Infrastructure informatique & réseaux",
    description:
      "Intégrateur réseau en Côte d'Ivoire, nous concevons, installons et maintenons votre infrastructure : câblage, fibre optique, baies, LAN et Wi-Fi professionnel.",
    image: "/images/team-it-abidjan.jpg",
    imageAlt: "Équipe technique Voomnet Technology spécialisée en infrastructure réseau à Abidjan",
    cta: "Découvrir l'infrastructure réseau",
    highlights: NETWORK_SERVICES.slice(0, 6).map((service) => service.shortName),
  },
  {
    to: "/interconnexion-sites",
    kicker: "Interconnexion de sites",
    title: "Interconnexion de sites & d'agences",
    description:
      "Nous relions votre siège, vos agences et vos sites distants en un seul réseau sécurisé, par VPN, liaison dédiée, pont radio ou satellite Starlink.",
    image: "/images/team-office.png",
    imageAlt: "Équipe Voomnet Technology coordonnant l'interconnexion des sites de ses clients",
    cta: "Découvrir l'interconnexion de sites",
    highlights: INTERCONNEXION_SERVICES.map((service) => service.shortName),
  },
  {
    to: "/internet-par-satellite",
    kicker: "Internet par satellite",
    title: "Internet satellite Starlink & VSAT",
    description:
      "Connectez vos sites isolés, chantiers et zones rurales par satellite Starlink ou VSAT, ou ajoutez une liaison de secours indépendante des opérateurs terrestres.",
    image: "/images/hero-datacenter.jpg",
    imageAlt: "Installation d'antenne satellite pour entreprise en Côte d'Ivoire",
    cta: "Découvrir l'Internet par satellite",
    highlights: SATELLITE_SERVICES.map((service) => service.shortName),
  },
  {
    to: "/telephonie-entreprise",
    kicker: "Téléphonie d'entreprise",
    title: "Téléphonie IP & standard téléphonique",
    description:
      "IPBX, standard téléphonique IP, postes fixes, DECT et mobilité : une solution téléphonique d'entreprise moderne, installée et maintenue par nos équipes.",
    image: "/images/team-it-abidjan.jpg",
    imageAlt: "Équipe Voomnet Technology déployant une solution de téléphonie IP en entreprise",
    cta: "Découvrir la téléphonie d'entreprise",
    highlights: TELEPHONIE_SERVICES.map((service) => service.shortName),
  },
  {
    to: "/videosurveillance",
    kicker: "Vidéosurveillance",
    title: "Vidéosurveillance & caméras IP",
    description:
      "Caméras IP, enregistreurs NVR et surveillance à distance : des systèmes de vidéosurveillance conçus, installés et maintenus par nos équipes.",
    image: "/images/infogerance-africa.jpg",
    imageAlt: "Techniciens Voomnet Technology installant un système de vidéosurveillance",
    cta: "Découvrir la vidéosurveillance",
    highlights: VIDEOSURVEILLANCE_SERVICES.map((service) => service.shortName),
  },
  {
    to: "/controle-acces",
    kicker: "Contrôle d'accès",
    title: "Contrôle d'accès & biométrie",
    description:
      "Badges, lecteurs biométriques, badgeuses et serrures électriques : nous sécurisons les accès de vos locaux et gardons une trace de chaque passage.",
    image: "/images/team-office.png",
    imageAlt: "Bureaux d'entreprise équipés d'un système de contrôle d'accès",
    cta: "Découvrir le contrôle d'accès",
    highlights: CONTROLE_ACCES_SERVICES.slice(0, 6).map((service) => service.shortName),
  },
  {
    to: "/alarme-anti-intrusion",
    kicker: "Alarme anti-intrusion",
    title: "Alarme anti-intrusion",
    description:
      "Alarmes pour maisons et entreprises, détecteurs de mouvement et protection périmétrique, avec alertes immédiates sur votre smartphone.",
    image: "/images/infogerance-africa.jpg",
    imageAlt: "Techniciens Voomnet Technology installant un système de sécurité électronique",
    cta: "Découvrir l'alarme anti-intrusion",
    highlights: ALARME_SERVICES.slice(0, 6).map((service) => service.shortName),
  },
  {
    to: "/securite-incendie",
    kicker: "Sécurité incendie",
    title: "Sécurité incendie",
    description:
      "Systèmes de détection incendie : centrales, détecteurs, déclencheurs manuels et alarmes d'évacuation, installés et maintenus par nos équipes.",
    image: "/images/team-it-abidjan.jpg",
    imageAlt: "Équipe technique Voomnet Technology spécialisée en sécurité incendie",
    cta: "Découvrir la sécurité incendie",
    highlights: INCENDIE_SERVICES.slice(0, 6).map((service) => service.shortName),
  },
  {
    to: "/serveurs-systemes",
    kicker: "Serveurs & systèmes",
    title: "Serveurs, systèmes & cybersécurité",
    description:
      "Serveurs Windows et Linux, virtualisation, NAS, sauvegarde, firewall et VPN : une infrastructure IT fiable, sauvegardée et protégée.",
    image: "/images/hero-datacenter.jpg",
    imageAlt: "Salle serveurs et supervision d'une infrastructure IT d'entreprise",
    cta: "Découvrir serveurs & systèmes",
    highlights: SERVEURS_SERVICES.slice(0, 6).map((service) => service.shortName),
  },
  {
    to: "/microsoft-365",
    kicker: "Cloud & collaboration",
    title: "Microsoft 365",
    description:
      "Messagerie professionnelle, Teams, OneDrive et applications Office : licences, migration, déploiement et support assurés par nos équipes à Abidjan.",
    image: "/images/hero-datacenter.jpg",
    imageAlt: "Centre de données hébergeant les services cloud Microsoft 365",
    cta: "Voir les offres Microsoft 365",
    highlights: [
      "Licences Microsoft 365 Business",
      "Messagerie professionnelle Exchange",
      "Migration de vos e-mails et fichiers",
      "Teams, OneDrive et SharePoint",
    ],
  },
  {
    to: "/web-seo",
    kicker: "Pôle Web & SEO",
    title: "Création web, e-commerce & référencement",
    description:
      "Sites vitrines, boutiques en ligne et stratégies d'acquisition pour être trouvé par vos clients sur Google comme dans les moteurs d'IA générative.",
    image: "/images/web-seo-africa.jpg",
    imageAlt: "Équipe web de Voomnet Technology travaillant sur un site internet",
    cta: "Découvrir le pôle Web & SEO",
    highlights: SEO_SERVICES.map((service) => `${service.badge} — ${service.name}`),
  },
  {
    to: "/developpement-application",
    kicker: "Pôle Développement",
    title: "Développement d'applications",
    description:
      "Applications mobiles Android et iOS, plateformes web et logiciels de gestion sur mesure, intégrant le paiement Mobile Money.",
    image: "/images/developpement-app-africa.jpg",
    imageAlt: "Développeurs Voomnet Technology concevant une application mobile",
    cta: "Découvrir le développement",
    highlights: [
      "Applications mobiles Android & iOS",
      "Applications web & portails métiers",
      "E-commerce avec Mobile Money",
      "Logiciels de gestion sur mesure",
    ],
  },
  {
    to: "/formation",
    kicker: "Voomnet Formation",
    title: "Formation professionnelle",
    description:
      "Des formations pratiques et certifiantes pour faire monter vos équipes en compétences, en présentiel à Abidjan ou à distance.",
    image: "/images/formation-africa.jpg",
    imageAlt: "Session de formation professionnelle Voomnet Formation à Abidjan",
    cta: "Découvrir nos formations",
    highlights: FORMATION_POLES.map((pole) => pole.name),
  },
];

const STEPS = [
  {
    title: "Audit gratuit",
    description: "Nous analysons votre existant, vos besoins et vos priorités métier.",
  },
  {
    title: "Proposition sur mesure",
    description: "Vous recevez une recommandation claire et un devis détaillé sous 48h ouvrées.",
  },
  {
    title: "Mise en œuvre",
    description:
      "Nos équipes déploient la solution avec un interlocuteur dédié tout au long du projet.",
  },
  {
    title: "Suivi & support",
    description:
      "Supervision, maintenance et assistance continue pour garantir la performance dans la durée.",
  },
];

export const Route = createFileRoute("/nos-services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "services informatiques Abidjan, ESN Côte d'Ivoire, infogérance Abidjan, Microsoft 365 Côte d'Ivoire, création site web Abidjan, développement application Abidjan, formation informatique Abidjan",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://voomnettechnology.ci/nos-services" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://voomnettechnology.ci/nos-services" }],
  }),
  component: NosServicesPage,
});

function NosServicesPage() {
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
              Nos services
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Toutes nos expertises IT au service de votre entreprise
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              De la gestion de votre parc informatique à la création de vos applications, Voomnet
              Technology accompagne les PME et grandes entreprises à Abidjan et partout en Côte
              d&#x27;Ivoire avec un interlocuteur unique.
            </p>
          </div>
        </section>

        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-16">
            {SERVICE_POLES.map((pole, index) => (
              <article
                key={pole.to}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div
                  className={`overflow-hidden rounded-3xl border border-border shadow-sm ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <img
                    src={pole.image}
                    alt={pole.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/2] h-auto w-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {pole.kicker}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-extrabold text-foreground">
                    {pole.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{pole.description}</p>
                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {pole.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm font-medium text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={pole.to}
                    className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    {pole.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Notre méthode d&#x27;accompagnement
              </h2>
              <p className="mt-4 text-muted-foreground">
                Quel que soit le service, nous suivons la même démarche simple et transparente.
              </p>
            </div>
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

        <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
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
                Un projet ? Parlons-en.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Bénéficiez d&#x27;un audit gratuit et recevez un devis clair sous 48h ouvrées.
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

        <InternalLinks currentPath="/nos-services" />
      </main>
    </>
  );
}
