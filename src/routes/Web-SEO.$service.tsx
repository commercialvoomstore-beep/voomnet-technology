import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { SEO_SERVICES, SEO_SERVICE_BY_SLUG } from "@/data/seo-services";

export const Route = createFileRoute("/Web-SEO/$service")({
  head: ({ params }) => {
    const service = SEO_SERVICE_BY_SLUG[decodeURIComponent(params.service)];
    const title = service
      ? `${service.badge} — ${service.name} à Abidjan | Côte d'Ivoire`
      : "Acquisition & Référencement à Abidjan | Côte d'Ivoire";
    const description = service?.summary ?? "SEO, SEA, IAO, GEO et GOA par nos experts à Abidjan en Côte d'Ivoire.";
    const url = `https://voomnettechnology.ci/Web-SEO/${encodeURIComponent(params.service)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: "https://voomnettechnology.ci/images/web-seo.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://voomnettechnology.ci/images/web-seo.png" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: SeoServicePage,
});

function SeoServicePage() {
  const { service: raw } = Route.useParams();
  const service = SEO_SERVICE_BY_SLUG[decodeURIComponent(raw)];

  if (!service) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">Service introuvable</h1>
        <p className="mt-4 text-muted-foreground">Retrouvez nos leviers d&#x27;acquisition sur la page Web &amp; SEO.</p>
        <Link to="/web-seo" className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Voir Web &amp; SEO
        </Link>
      </main>
    );
  }

  return (
    <DetailPage
      kicker={`${service.badge} — ${service.kicker}`}
      title={service.name}
      headline={service.headline}
      summary={service.summary}
      intro={service.intro}
      sections={[
        { title: "Notre méthode", items: service.actions },
        { title: "Ce que cela vous apporte", items: service.benefits },
      ]}
      crumbs={[
        { label: "Accueil", to: "/" },
        { label: "Web & SEO", to: "/web-seo" },
      ]}
      backLabel="Retour à Web & SEO"
      backTo="/web-seo"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">Les autres leviers</h2>
        <div className="flex flex-wrap gap-3">
          {SEO_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              to="/Web-SEO/$service"
              params={{ service: s.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <span className="mr-2 font-extrabold text-primary">{s.badge}</span>
              {s.name}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
  );
}
