import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import {
  INTERCONNEXION_SERVICE_BY_SLUG,
  INTERCONNEXION_SERVICES,
} from "@/data/interconnexion-sites";

const BASE_URL = "https://voomnettechnology.ci";

export const Route = createFileRoute("/interconnexion-sites/$service")({
  head: ({ params }) => {
    const service = INTERCONNEXION_SERVICE_BY_SLUG[params.service];
    if (!service) {
      return { meta: [{ title: "Interconnexion de Sites à Abidjan | Côte d'Ivoire" }] };
    }
    const url = `${BASE_URL}/interconnexion-sites/${service.slug}`;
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
  component: InterconnexionServicePage,
});

function InterconnexionServicePage() {
  const { service: slug } = Route.useParams();
  const service = INTERCONNEXION_SERVICE_BY_SLUG[slug];

  if (!service) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">
          Service introuvable
        </h1>
        <p className="mt-4 text-muted-foreground">
          Retrouvez l&#x27;ensemble de nos solutions sur la page Interconnexion de sites.
        </p>
        <Link
          to="/interconnexion-sites"
          className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          Voir l&#x27;interconnexion de sites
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
        { label: "Interconnexion de sites", to: "/interconnexion-sites" },
      ]}
      backLabel="Retour à l'interconnexion de sites"
      backTo="/interconnexion-sites"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Questions fréquentes
        </h2>
        <FaqList faq={service.faq} />
      </div>
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Nos autres solutions d&#x27;interconnexion
        </h2>
        <div className="flex flex-wrap gap-3">
          {INTERCONNEXION_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              to="/interconnexion-sites/$service"
              params={{ service: s.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {s.shortName}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
    <InternalLinks currentPath="/interconnexion-sites" relatedPaths={["/infrastructure-reseaux", "/telephonie-entreprise", "/serveurs-systemes"]} />
    </>
  );
}
