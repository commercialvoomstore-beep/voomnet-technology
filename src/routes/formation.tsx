import { createFileRoute, Link } from "@tanstack/react-router";
import { InternalLinks } from "@/components/InternalLinks";
import { FormationPoles } from "@/components/FormationPoles";

export const Route = createFileRoute("/formation")({
  head: () => ({
    meta: [
      { title: "Voomnet Formation — Hôtellerie, Restauration & Technologie à Abidjan | Voomnet Technology" },
      {
        name: "description",
        content:
          "Voomnet Formation, le cabinet de formation du groupe Voomnet, forme aux métiers de l'hôtellerie, de la restauration, du service de chambre et des technologies à Abidjan.",
      },
      {
        name: "keywords",
        content:
          "formation informatique Abidjan, formation hôtellerie restauration Côte d'Ivoire, Voomnet Formation, formation cybersécurité Abidjan, formation service en salle",
      },
      {
        property: "og:title",
        content: "Voomnet Formation — Hôtellerie, Restauration & Technologie à Abidjan | Voomnet Technology",
      },
      {
        property: "og:description",
        content:
          "Voomnet Formation, le cabinet de formation du groupe Voomnet, forme aux métiers de l'hôtellerie, de la restauration, du service de chambre et des technologies à Abidjan.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/formation" },
      { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
    ],
    links: [{ rel: "canonical", href: "/formation" }],
  }),
  component: FormationPage,
});

function FormationPage() {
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
              Voomnet Formation
            </span>
            <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Cabinet de formation en Hôtellerie, Restauration &amp; Technologie
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
              Le centre de formation du groupe Voomnet accompagne la montée en compétences des professionnels et des
              entreprises ivoiriennes, des métiers de l&#x27;hôtellerie-restauration aux technologies du numérique.
            </p>
          </div>
        </section>
        <section className="bg-card px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src="/images/formation-africa.jpg"
              alt="Formatrice Voomnet animant une session de formation digitale à Abidjan"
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
            <div className="relative">
              <img
                alt="Session de formation IT dispensée par Voomnet Formation à Abidjan"
                loading="lazy"
                width={900}
                height={700}
                decoding="async"
                data-nimg="1"
                className="rounded-3xl border border-border shadow-lg"
                style={{ color: "transparent" }}
                src="/images/formation.png"
              />
            </div>
            <div>
              <img
                alt="Logo Voomnet Formation"
                loading="lazy"
                width={437}
                height={128}
                decoding="async"
                data-nimg="1"
                className="mb-8 h-24 w-auto sm:h-32"
                style={{ color: "transparent" }}
                src="/images/logo-voomnet-formation.png"
              />
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Notre approche
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Former pour rendre autonome et performant
              </h2>
              <p className="mt-4 text-muted-foreground">
                Voomnet Formation (Cabinet Voomnet) est le centre de formation du groupe, spécialisé en hôtellerie,
                restauration et technologie. Nous concevons des programmes sur mesure, alignés sur les besoins réels des
                entreprises et les exigences des métiers.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                      className="lucide lucide-users h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <path d="M16 3.128a4 4 0 0 1 0 7.744" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <circle cx="9" cy="7" r="4" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Formations en groupe ou individuelles</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Sessions inter et intra-entreprises adaptées au niveau et aux objectifs de vos équipes.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                      className="lucide lucide-award h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                      <circle cx="12" cy="8" r="6" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Formateurs experts</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Des intervenants issus du terrain, praticiens des technologies enseignées.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                      className="lucide lucide-calendar-clock h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M16 14v2.2l1.6 1" />
                      <path d="M16 2v4" />
                      <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" />
                      <path d="M3 10h5" />
                      <path d="M8 2v4" />
                      <circle cx="16" cy="16" r="6" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Format flexible</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      En présentiel à Abidjan ou à distance, sur des plannings adaptés à votre activité.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                      className="lucide lucide-book-open h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M12 7v14" />
                      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Pédagogie pratique</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Une approche orientée cas concrets et travaux pratiques pour une montée en compétence rapide.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Nos domaines de formation
              </h2>
              <p className="mt-4 text-muted-foreground">
                Un catalogue couvrant les métiers de l&#x27;hôtellerie-restauration et les compétences technologiques
                clés pour les entreprises.
              </p>
            </div>
            <FormationPoles />
            <div className="mt-12 text-center">
              <a
                href="https://www.goafricaonline.com/ci/598601-cabinet-voomnet-centres-formation-abidjan-cote-ivoire"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Voir Voomnet Formation sur GoAfricaOnline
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
                  className="lucide lucide-external-link h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6" />
                  <path d="M10 14 21 3" />
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                </svg>
              </a>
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
                Formez vos équipes avec Voomnet Formation
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
                Contactez-nous pour construire un programme de formation adapté à vos besoins et à votre budget.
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
        <InternalLinks currentPath="/formation" />
      </main>
    </>
  );
}
