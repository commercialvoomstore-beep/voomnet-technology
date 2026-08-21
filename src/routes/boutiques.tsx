import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/InternalLinks";
import { BrandsSlider } from "@/components/BrandsSlider";

export const Route = createFileRoute("/boutiques")({
  head: () => ({
    meta: [
      { title: "Nos Partenaires | Voomnet Technology" },
      {
        name: "description",
        content:
          "Découvrez les partenaires de Voomnet Technology : Voomstore, Magasin Informatique, Onduleurs, Licences, Groupes Électrogènes, Le Grand Bâtiment, Starlink CI et Entreprise Informatique.",
      },
      {
        name: "keywords",
        content:
          "partenaires Voomnet Technology, starlinkci.ci, entrepriseinformatique.ci, boutiques en ligne Côte d'Ivoire, voomstore.ci, magasin informatique Abidjan, onduleurs Abidjan, licences logicielles Côte d'Ivoire, groupes électrogènes, marques partenaires",
      },
      { property: "og:title", content: "Nos Partenaires | Voomnet Technology" },
      {
        property: "og:description",
        content:
          "Découvrez les partenaires de Voomnet Technology : Voomstore, Magasin Informatique, Onduleurs, Licences, Groupes Électrogènes, Le Grand Bâtiment, Starlink CI et Entreprise Informatique.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/boutiques" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "/boutiques" }],
  }),
  component: BoutiquesPage,
});

function BoutiquesPage() {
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
              Nos Partenaires
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Un écosystème de 8 partenaires spécialisés
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Voomnet Technology conçoit, héberge et opère plusieurs plateformes e-commerce couvrant
              l&#x27;informatique, l&#x27;énergie et le bâtiment, au service des professionnels et des particuliers
              ivoiriens.
            </p>
          </div>
        </section>
        <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src="/images/team-it-abidjan.jpg"
              alt="Équipe Voomnet Technology à Abidjan accompagnant les partenaires e-commerce"
              loading="lazy"
              width={1408}
              height={912}
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
        </section>
        <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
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
                    src="/__l5e/assets-v1/8e1d045b-7bb4-4226-a72a-0f4ef41e662b/starlink.jpg"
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
                    src="/__l5e/assets-v1/8236bfb3-eb7f-4175-94a3-7afc032fa1be/entreprise-informatique.png"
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
          </div>
        </section>
        <section className="border-t border-border bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Marques &amp; Partenaires
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Des produits authentiques, issus de marques de référence
              </h2>
              <p className="mt-4 text-muted-foreground">
                Voomnet Technology travaille avec des fabricants et distributeurs reconnus. Explorez les marques et
                partenaires disponibles sur chacune de nos plateformes.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <a
                href="https://voomstore.ci/fabricants"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Voomstore</span>
                  <span className="text-sm text-muted-foreground">Fabricants &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <a
                href="https://magasininformatique.ci/marques"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Magasin Informatique</span>
                  <span className="text-sm text-muted-foreground">Marques &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <a
                href="https://onduleurs.ci/marques"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Onduleurs</span>
                  <span className="text-sm text-muted-foreground">Marques &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <a
                href="https://licences.ci/marques"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Licences</span>
                  <span className="text-sm text-muted-foreground">Marques &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <a
                href="https://groupeselectrogenes.ci/marques"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Groupes Électrogènes</span>
                  <span className="text-sm text-muted-foreground">Marques &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <a
                href="https://legrandbatiment.ci/marques"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span>
                  <span className="block font-display font-bold text-foreground">Le Grand Bâtiment</span>
                  <span className="text-sm text-muted-foreground">Marques &amp; partenaires</span>
                </span>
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
                  className="lucide lucide-arrow-up-right h-5 w-5 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              Vous souhaitez lancer votre propre boutique en ligne ?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fort de son expérience à opérer ses propres plateformes de vente, Voomnet Technology met son savoir-faire
              e-commerce au service de votre projet : conception, paiement en ligne, logistique digitale et
              référencement.
            </p>
          </div>
        </section>
        <BrandsSlider />
        <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)" }}
              aria-hidden="true"
            ></div>
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
                Créons ensemble votre plateforme e-commerce
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                De la boutique en ligne clé en main au référencement, nous vous accompagnons de bout en bout.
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
                  href="tel:+2250501667171"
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
                  +225 05 01 66 71 71
                </a>
              </div>
            </div>
          </div>
        </section>
        <InternalLinks currentPath="/boutiques" />
      </main>
    </>
  );
}
