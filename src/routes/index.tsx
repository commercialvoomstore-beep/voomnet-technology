import { createFileRoute, Link } from "@tanstack/react-router";
import { HomeExtraSections } from "@/components/HomeExtraSections";
import { InternalLinks } from "@/components/InternalLinks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Entreprise Informatique Abidjan - Réseau, Sécurité & Cloud" },
      {
        name: "description",
        content:
          "Prestataire informatique à Abidjan : installation réseau, cybersécurité, serveur, caméra de surveillance, Microsoft 365 et support IT 24/7. Devis gratuit en Côte d'Ivoire.",
      },
      {
        name: "keywords",
        content:
          "infogérance Abidjan, ESN Côte d'Ivoire, maintenance informatique Abidjan, cybersécurité entreprise Côte d'Ivoire, création site web Abidjan, référencement SEO Côte d'Ivoire, support IT 24/7",
      },
      { property: "og:title", content: "Entreprise Informatique Abidjan - Réseau, Sécurité & Cloud" },
      {
        property: "og:description",
        content:
          "Prestataire informatique à Abidjan : installation réseau, cybersécurité, serveur, caméra de surveillance, Microsoft 365 et support IT 24/7. Devis gratuit en Côte d'Ivoire.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://voomnettechnology.ci/" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://voomnettechnology.ci/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Voomnet Technology",
          url: "https://voomnettechnology.ci",
          telephone: "+2250100949494",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Cocody Angré",
            addressLocality: "Abidjan",
            addressCountry: "CI",
          },
          geo: { "@type": "GeoCoordinates", latitude: 5.36, longitude: -3.99 },
          areaServed: "Côte d'Ivoire",
          description:
            "ESN spécialisée en infrastructure réseau, téléphonie IP, vidéosurveillance, sécurité et infogérance à Abidjan.",
        }),
      },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-brand-navy pt-28 pb-20 text-secondary-foreground sm:pt-32 lg:pt-40 lg:pb-28">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 20%, oklch(0.53 0.21 262 / 0.4), transparent 45%), radial-gradient(circle at 90% 10%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
            }}
            aria-hidden="true"
          ></div>
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-secondary-foreground/90">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
                </span>
                Support IT 24/7 en Côte d&#x27;Ivoire
              </span>
              <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Votre partenaire stratégique en <span className="text-primary">infogérance</span> et solutions
                technologiques
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
                Basée à Abidjan, Voomnet Technology est l&#x27;ESN qui accompagne les PME et grandes entreprises. De la
                gestion complète de votre parc informatique à la création de vos plateformes e-commerce, nous mettons la
                technologie au service de votre croissance.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
                >
                  Demander un audit gratuit{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  to="/infogerance"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-secondary-foreground transition-colors hover:bg-white/10"
                >
                  Découvrir nos services
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-3xl" aria-hidden="true"></div>
              <img
                alt="Technicienne Voomnet supervisant une infrastructure IT à Abidjan"
                width={1000}
                height={800}
                decoding="async"
                data-nimg="1"
                className="relative rounded-3xl border border-white/10 shadow-2xl"
                style={{ color: "transparent" }}
                src="/images/hero-datacenter.jpg"
              />
            </div>
          </div>
        </section>
        <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src="/images/team-it-abidjan.jpg"
              alt="Équipe IT de Voomnet Technology au travail à Abidjan"
              loading="lazy"
              width={1408}
              height={912}
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </section>
        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">24/7</div>
              <div className="mt-1 text-sm text-muted-foreground">Support IT disponible</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">&lt; 1h</div>
              <div className="mt-1 text-sm text-muted-foreground">Délai de réponse urgences</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">6</div>
              <div className="mt-1 text-sm text-muted-foreground">Plateformes e-commerce</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">360°</div>
              <div className="mt-1 text-sm text-muted-foreground">Couverture de vos besoins IT</div>
            </div>
          </div>
        </section>
        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Nos pôles d&#x27;expertise
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Une maîtrise complète de votre écosystème numérique
              </h2>
              <p className="mt-4 text-pretty text-lg text-muted-foreground">
                Nous couvrons l&#x27;intégralité de vos besoins technologiques, de l&#x27;infrastructure à la visibilité
                en ligne.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Link
                to="/infogerance"
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-server h-7 w-7"
                    aria-hidden="true"
                  >
                    <rect width={20} height={8} x="2" y="2" rx="2" ry="2" />
                    <rect width={20} height={8} x="2" y="14" rx="2" ry="2" />
                    <line x1="6" x2="6.01" y1="6" y2="6" />
                    <line x1="6" x2="6.01" y1="18" y2="18" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Infogérance globale IT</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Déléguez la gestion, le support et la maintenance de votre système d&#x27;information à nos experts,
                  sur site ou à distance.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  En savoir plus
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/web-seo"
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-laptop-minimal h-7 w-7"
                    aria-hidden="true"
                  >
                    <rect width={18} height={12} x="3" y="4" rx="2" ry="2" />
                    <line x1="2" x2="22" y1="20" y2="20" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Création web &amp; e-commerce</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Sites vitrines et boutiques en ligne modernes, rapides et orientés conversion, hébergés sur nos
                  infrastructures sécurisées.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  En savoir plus
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/web-seo"
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-search h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="m21 21-4.34-4.34" />
                    <circle cx="11" cy="11" r="8" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Référencement &amp; acquisition</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  SEO, SEA, GEO, IAO et GOA : des stratégies complètes pour vous positionner en tête des moteurs de
                  recherche et IA.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  En savoir plus
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/formation"
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-graduation-cap h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                    <path d="M22 10v6" />
                    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Voomnet Formation</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Notre pôle de formation IT accompagne la montée en compétences de vos équipes sur les technologies
                  clés.
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  En savoir plus
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <img
                alt="Équipe IT de Voomnet Technology au travail à Abidjan"
                loading="lazy"
                width={900}
                height={700}
                decoding="async"
                data-nimg="1"
                className="rounded-3xl border border-border shadow-lg"
                style={{ color: "transparent" }}
                src="/images/team-office.png"
              />
            </div>
            <div>
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Pourquoi Voomnet Technology
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                La proximité d&#x27;un partenaire, l&#x27;exigence d&#x27;un expert
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">
                Nos ingénieurs systèmes, réseaux et développeurs mettent leur savoir-faire au service de la
                transformation digitale des entreprises ivoiriennes.
              </p>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock h-5 w-5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">Réactivité garantie</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Interventions rapides, sur site ou à distance, avec un temps de réponse inférieur à 1h pour les
                      urgences.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-shield-check h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">Sécurité par défaut</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      La protection de vos données sensibles est intégrée à chacun de nos processus et services.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-server h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect width={20} height={8} x="2" y="2" rx="2" ry="2" />
                      <rect width={20} height={8} x="2" y="14" rx="2" ry="2" />
                      <line x1="6" x2="6.01" y1="6" y2="6" />
                      <line x1="6" x2="6.01" y1="18" y2="18" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">Excellence technique</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Veille permanente sur VMware, AWS, Proxmox et les meilleures pratiques pour des solutions de
                      pointe.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Nos Partenaires
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                8 partenaires en ligne spécialisés
              </h2>
              <p className="mt-4 text-pretty text-lg text-muted-foreground">
                Voomnet Technology opère un écosystème de boutiques en ligne couvrant l&#x27;informatique,
                l&#x27;énergie et le bâtiment.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    alt="Logo Voomstore"
                    loading="lazy"
                    width={200}
                    height={64}
                    decoding="async"
                    data-nimg="1"
                    className="h-12 w-auto max-w-[75%] object-contain object-left"
                    style={{ color: "transparent" }}
                    src="/images/logo-voomstore.png"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Voomstore</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  La marketplace généraliste de produits high-tech et bureautiques.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://voomstore.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    voomstore.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://voomstore.ci/fabricants"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Fabricants &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250719191910"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 07 19 19 19 10
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <span className="flex items-center rounded-lg bg-brand-navy px-3 py-2">
                    <img
                      alt="Logo Magasin Informatique"
                      loading="lazy"
                      width={200}
                      height={64}
                      decoding="async"
                      data-nimg="1"
                      className="h-9 w-auto object-contain"
                      style={{ color: "transparent" }}
                      src="/images/logo-magasin-informatique.png"
                    />
                  </span>
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Magasin Informatique</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Ordinateurs, périphériques et composants informatiques.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://magasininformatique.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    magasininformatique.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://magasininformatique.ci/marques"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Marques &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250719191931"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 07 19 19 19 31
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    alt="Logo Onduleurs"
                    loading="lazy"
                    width={200}
                    height={64}
                    decoding="async"
                    data-nimg="1"
                    className="h-12 w-auto max-w-[75%] object-contain object-left"
                    style={{ color: "transparent" }}
                    src="/images/logo-onduleurs.png"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Onduleurs</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Onduleurs, batteries, régulateurs de tension et GE.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://onduleurs.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    onduleurs.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://onduleurs.ci/marques"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Marques &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250501683434"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 05 01 68 34 34
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    alt="Logo Licences"
                    loading="lazy"
                    width={200}
                    height={64}
                    decoding="async"
                    data-nimg="1"
                    className="h-12 w-auto max-w-[75%] object-contain object-left"
                    style={{ color: "transparent" }}
                    src="/images/logo-licences.png"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Licences</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Clés &amp; licences logicielles authentiques et abonnements pro.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://licences.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    licences.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://licences.ci/marques"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Marques &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250501690101"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 05 01 69 01 01
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    alt="Logo Groupes Électrogènes"
                    loading="lazy"
                    width={200}
                    height={64}
                    decoding="async"
                    data-nimg="1"
                    className="h-12 w-auto max-w-[75%] object-contain object-left"
                    style={{ color: "transparent" }}
                    src="/images/logo-groupes-electrogenes.png"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Groupes Électrogènes</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Groupes électrogènes pour entreprises et particuliers.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://groupeselectrogenes.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    groupeselectrogenes.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://groupeselectrogenes.ci/marques"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Marques &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250501683333"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 05 01 68 33 33
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    alt="Logo Le Grand Bâtiment"
                    loading="lazy"
                    width={200}
                    height={64}
                    decoding="async"
                    data-nimg="1"
                    className="h-12 w-auto max-w-[75%] object-contain object-left"
                    style={{ color: "transparent" }}
                    src="/images/logo-le-grand-batiment.png"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Le Grand Bâtiment</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Matériel et équipements pour le bâtiment.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://legrandbatiment.ci"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    legrandbatiment.ci
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-external-link h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M10 14 21 3" />
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    </svg>
                  </a>
                  <a
                    href="https://legrandbatiment.ci/marques"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-tags h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
                      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
                      <circle cx="10.5" cy="6.5" r=".5" fill="currentColor" />
                    </svg>
                    Marques &amp; partenaires
                  </a>
                  <a
                    href="tel:+2250564240505"
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone-call h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    >
                      <path d="M13 2a9 9 0 0 1 9 9" />
                      <path d="M13 6a5 5 0 0 1 5 5" />
                      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                    </svg>
                    +225 05 64 24 05 05
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center">
                  <img
                    src="/images/logo-starlink-ci.svg"
                    alt="Starlink CI"
                    loading="lazy"
                    decoding="async"
                    className="max-h-12 w-auto max-w-[180px] object-contain"
                  />
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Starlink CI</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Internet haut débit par satellite Starlink pour les entreprises et les zones mal desservies en Côte
                  d&#x27;Ivoire.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://www.starlinkci.ci/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    starlinkci.ci
                  </a>
                </div>
              </div>
              <div className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
                <div className="mb-5 flex h-16 items-center gap-3">
                  <img
                    src="/images/logo-entreprise-informatique.svg"
                    alt="Entreprise Informatique"
                    loading="lazy"
                    decoding="async"
                    className="max-h-12 w-auto object-contain"
                  />
                  <span className="font-display text-lg font-extrabold text-primary">Entreprise Informatique</span>
                </div>
                <h3 className="mb-1 font-display text-lg font-bold text-foreground">Entreprise Informatique</h3>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Solutions et équipements informatiques pour les entreprises ivoiriennes.
                </p>
                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                  <a
                    href="https://www.entrepriseinformatique.ci/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    entrepriseinformatique.ci
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Link
                to="/boutiques"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Voir tous nos partenaires{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-arrow-right h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
        <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)" }}
              aria-hidden="true"
            ></div>
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
                Prêt à confier votre informatique à des experts ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Bénéficiez d&#x27;un audit gratuit de votre système d&#x27;information et recevez un devis clair sous
                48h.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Demander un audit gratuit{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-right h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="tel:+2250100949494"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-phone-call h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d="M13 2a9 9 0 0 1 9 9" />
                    <path d="M13 6a5 5 0 0 1 5 5" />
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>{" "}
                  +225 01 00 94 94 94
                </a>
              </div>
            </div>
          </div>
        </section>
        <HomeExtraSections />
        <InternalLinks currentPath="/" />
      </main>
    </>
  );
}
