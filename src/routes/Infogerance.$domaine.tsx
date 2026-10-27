import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { IT_DOMAIN_BY_SLUG, IT_DOMAINS } from "@/data/it-domains";

export const Route = createFileRoute("/Infogerance/$domaine")({
  head: ({ params }) => {
    const domain = IT_DOMAIN_BY_SLUG[decodeURIComponent(params.domaine)];
    const title = domain?.metaTitle
      ? domain.metaTitle
      : domain
        ? `${domain.name} — Infogérance à Abidjan | Côte d'Ivoire`
        : "Domaine d'intervention IT à Abidjan | Côte d'Ivoire";
    const description =
      domain?.metaDescription ??
      domain?.summary ??
      "Découvrez nos domaines d'intervention IT à Abidjan en Côte d'Ivoire.";
    const url = `https://voomnettechnology.ci/Infogerance/${encodeURIComponent(params.domaine)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://voomnettechnology.ci/images/hero-datacenter.jpg" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: DomainePage,
});

function DomainePage() {
  const { domaine } = Route.useParams();
  const domain = IT_DOMAIN_BY_SLUG[decodeURIComponent(domaine)];

  if (!domain) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">Domaine d&#x27;intervention introuvable</h1>
        <p className="mt-4 text-muted-foreground">Retrouvez l&#x27;ensemble de nos domaines d&#x27;intervention IT sur la page Infogérance.</p>
        <Link to="/infogerance" className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Voir l&#x27;infogérance
        </Link>
      </main>
    );
  }

  return (
    <DetailPage
      kicker={domain.kicker}
      title={domain.name}
      headline={domain.headline}
      summary={domain.summary}
      intro={domain.intro}
      sections={[
        { title: "Ce que nous prenons en charge", items: domain.actions },
        { title: "Ce que cela vous apporte", items: domain.benefits },
      ]}
      crumbs={[
        { label: "Accueil", to: "/" },
        { label: "Infogérance", to: "/infogerance" },
      ]}
      backLabel="Retour aux domaines d'intervention IT"
      backTo="/infogerance"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">Autres domaines d&#x27;intervention</h2>
        <div className="flex flex-wrap gap-3">
          {IT_DOMAINS.filter((d) => d.slug !== domain.slug).map((d) => (
            <Link
              key={d.slug}
              to="/Infogerance/$domaine"
              params={{ domaine: d.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {d.name}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
  );
}
