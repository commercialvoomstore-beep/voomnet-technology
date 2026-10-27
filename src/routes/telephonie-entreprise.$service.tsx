import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { TELEPHONIE_SERVICE_BY_SLUG, TELEPHONIE_SERVICES } from "@/data/telephonie-entreprise";

const BASE_URL = "https://voomnettechnology.ci";

export const Route = createFileRoute("/telephonie-entreprise/$service")({
  head: ({ params }) => {
    const service = TELEPHONIE_SERVICE_BY_SLUG[params.service];
    if (!service) {
      return { meta: [{ title: "Téléphonie d'Entreprise à Abidjan | Côte d'Ivoire" }] };
    }
    const url = `${BASE_URL}/telephonie-entreprise/${service.slug}`;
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
  component: TelephonieServicePage,
});

function TelephonieServicePage() {
  const { service: slug } = Route.useParams();
  const service = TELEPHONIE_SERVICE_BY_SLUG[slug];

  if (!service) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">
          Service introuvable
        </h1>
        <p className="mt-4 text-muted-foreground">
          Retrouvez l&#x27;ensemble de nos solutions sur la page Téléphonie d&#x27;entreprise.
        </p>
        <Link
          to="/telephonie-entreprise"
          className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Voir la téléphonie d&#x27;entreprise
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
        { label: "Téléphonie d'entreprise", to: "/telephonie-entreprise" },
      ]}
      backLabel="Retour à la téléphonie d'entreprise"
      backTo="/telephonie-entreprise"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Questions fréquentes
        </h2>
        <FaqList faq={service.faq} />
      </div>
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Nos autres solutions de téléphonie
        </h2>
        <div className="flex flex-wrap gap-3">
          {TELEPHONIE_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              to="/telephonie-entreprise/$service"
              params={{ service: s.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.shortName}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
    <InternalLinks currentPath="/telephonie-entreprise" relatedPaths={["/infrastructure-reseaux", "/interconnexion-sites", "/videosurveillance"]} />
    </>
  );
}
