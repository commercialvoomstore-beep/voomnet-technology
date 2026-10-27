import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { SERVEURS_SERVICE_BY_SLUG, SERVEURS_SERVICES } from "@/data/serveurs-systemes";

const BASE_URL = "https://voomnettechnology.ci";

export const Route = createFileRoute("/serveurs-systemes/$service")({
  head: ({ params }) => {
    const service = SERVEURS_SERVICE_BY_SLUG[params.service];
    if (!service) {
      return { meta: [{ title: "Serveurs & Systèmes à Abidjan | Côte d'Ivoire" }] };
    }
    const url = `${BASE_URL}/serveurs-systemes/${service.slug}`;
    return {
      meta: [
        { title: service.metaTitle },
        { name: "description", content: service.metaDescription },
        { name: "keywords", content: service.keywords },
        { property: "og:title", content: service.metaTitle },
        { property: "og:description", content: service.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{ type: "application/ld+json", children: faqJsonLd(service.faq) }],
    };
  },
  component: ServeursSystemesServicePage,
});

function ServeursSystemesServicePage() {
  const { service: slug } = Route.useParams();
  const service = SERVEURS_SERVICE_BY_SLUG[slug];

  if (!service) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">
          Service introuvable
        </h1>
        <p className="mt-4 text-muted-foreground">
          Retrouvez l&#x27;ensemble de nos solutions sur la page Serveurs & systèmes.
        </p>
        <Link
          to="/serveurs-systemes"
          className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Voir la page Serveurs & systèmes
        </Link>
      </main>
    );
  }

  return (
    <>
    <DetailPage
      kicker={service.kicker}
      title={service.name}
      headline={service.headline}
      summary={service.summary}
      intro={service.intro}
      sections={[
        { title: "Nos prestations", items: service.actions },
        { title: "Ce que cela vous apporte", items: service.benefits },
      ]}
      crumbs={[
        { label: "Accueil", to: "/" },
        { label: "Serveurs & systèmes", to: "/serveurs-systemes" },
      ]}
      backLabel="Retour à la page Serveurs & systèmes"
      backTo="/serveurs-systemes"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Questions fréquentes
        </h2>
        <FaqList faq={service.faq} />
      </div>
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Nos autres solutions
        </h2>
        <div className="flex flex-wrap gap-3">
          {SERVEURS_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              to="/serveurs-systemes/$service"
              params={{ service: s.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.shortName}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
    <InternalLinks currentPath="/serveurs-systemes" relatedPaths={["/infrastructure-reseaux", "/interconnexion-sites", "/infogerance"]} />
    </>
  );
}
