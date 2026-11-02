import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/InternalLinks";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "ESN Abidjan Cocody - Prestataire Informatique Côte d'Ivoire" },
      {
        name: "description",
        content:
          "ESN à Cocody Angré, Abidjan : infogérance, installation réseau, cybersécurité et développement web pour entreprises en Côte d'Ivoire. Intervention rapide 24/7.",
      },
      {
        name: "keywords",
        content:
          "ESN Abidjan, entreprise informatique Cocody Angré, prestataire IT Côte d'Ivoire, transformation digitale Abidjan",
      },
      { property: "og:title", content: "ESN Abidjan Cocody - Prestataire Informatique Côte d'Ivoire" },
      {
        property: "og:description",
        content:
          "ESN à Cocody Angré, Abidjan : infogérance, installation réseau, cybersécurité et développement web pour entreprises en Côte d'Ivoire. Intervention rapide 24/7.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://voomnettechnology.ci/a-propos" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://voomnettechnology.ci/a-propos" }],
  }),
  component: AProposPage,
});

function AProposPage() {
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
              Voomnet Technology
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Votre expert IT à Abidjan
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Née de la conviction que la technologie doit être un moteur pour les entreprises ivoiriennes, Voomnet
              Technology met l&#x27;humain et l&#x27;expertise au service de votre croissance.
            </p>
          </div>
        </section>
        <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src="/images/team-it-abidjan.jpg"
              alt="Équipe Voomnet Technology dans ses bureaux de Cocody Angré à Abidjan"
              loading="lazy"
              width={1408}
              height={912}
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </section>
        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div className="relative order-2 lg:order-1">
              <img
                alt="L'équipe de Voomnet Technology"
                loading="lazy"
                width={900}
                height={700}
                decoding="async"
                data-nimg="1"
                className="rounded-3xl border border-border shadow-lg"
                style={{ color: "transparent" }}
                src="/images/team-office.png"
              />
              <div className="absolute -bottom-6 -right-4 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-border bg-brand-navy text-center text-secondary-foreground shadow-xl sm:-right-6">
                <span className="font-display text-2xl font-extrabold text-primary">24/7</span>
                <span className="mt-1 text-xs font-semibold uppercase tracking-wider">Support</span>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Notre mission : simplifier et sécuriser votre informatique
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Basée à <strong className="text-foreground">Cocody Angré, Abidjan</strong>, notre ESN est composée de
                passionnés des nouvelles technologies, d&#x27;ingénieurs systèmes et réseaux, et de développeurs web
                chevronnés.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Nous accompagnons les PME, PMI et grandes entreprises dans leur transformation digitale en leur
                fournissant des solutions informatiques robustes, innovantes et alignées sur leurs objectifs
                stratégiques — de l&#x27;infogérance à la création de plateformes e-commerce, en passant par la
                formation.
              </p>
            </div>
          </div>
        </section>
        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Nos valeurs
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                    className="lucide lucide-timer h-6 w-6"
                    aria-hidden="true"
                  >
                    <line x1="10" x2="14" y1="2" y2="2" />
                    <line x1="12" x2="15" y1="14" y2="11" />
                    <circle cx="12" cy="14" r="8" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Proximité et réactivité</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Notre centre de services garantit des interventions rapides, sur site ou à distance, avec des temps de
                  réponse inférieurs à 1 heure pour les urgences.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                    className="lucide lucide-lock h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect width={18} height={11} x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Confidentialité &amp; sécurité</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  La protection de vos données sensibles est au cœur de tous nos processus. Nos équipes sont formées aux
                  meilleures pratiques de cybersécurité.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                    className="lucide lucide-award h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                    <circle cx="12" cy="8" r="6" />
                  </svg>
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">Excellence technique</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Nous investissons dans la veille technologique (VMware, AWS, Proxmox) pour vous offrir des solutions
                  de pointe adaptées à vos besoins.
                </p>
              </div>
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
        <InternalLinks currentPath="/a-propos" />
      </main>
    </>
  );
}
