import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DetailPage } from "@/components/DetailPage";
import { FORMATION_POLES, FORMATION_POLE_BY_SLUG } from "@/data/formation";

export const Route = createFileRoute("/Formation/$pole/")({
  head: ({ params }) => {
    const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(params.pole)];
    const title = pole
      ? `Formation ${pole.name} à Abidjan | Côte d'Ivoire`
      : "Pôle de formation à Abidjan | Côte d'Ivoire";
    const description = pole?.summary ?? "Nos pôles de formation professionnelle à Abidjan.";
    const url = `https://voomnettechnology.ci/Formation/${encodeURIComponent(params.pole)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: "https://voomnettechnology.ci/images/formation.png" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://voomnettechnology.ci/images/formation.png" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: PolePage,
});

function PolePage() {
  const { pole: raw } = Route.useParams();
  const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(raw)];

  if (!pole) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">Pôle de formation introuvable</h1>
        <Link to="/formation" className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Voir Voomnet Formation
        </Link>
      </main>
    );
  }

  return (
    <DetailPage
      kicker="Pôle de formation"
      title={pole.name}
      headline={pole.headline}
      summary={pole.summary}
      intro={pole.intro}
      sections={[]}
      crumbs={[
        { label: "Accueil", to: "/" },
        { label: "Formation", to: "/formation" },
      ]}
      backLabel="Retour à Voomnet Formation"
      backTo="/formation"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">Les formations de ce pôle</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {pole.modules.map((module) => (
            <Link
              key={module.slug}
              to="/Formation/$pole/$module"
              params={{ pole: pole.slug, module: module.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
            >
              <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">{module.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{module.summary}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Voir le programme <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">L&#x27;autre pôle de formation</h2>
        <div className="flex flex-wrap gap-3">
          {FORMATION_POLES.filter((p) => p.slug !== pole.slug).map((p) => (
            <Link
              key={p.slug}
              to="/Formation/$pole"
              params={{ pole: p.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {p.name}
            </Link>
          ))}
        </div>
      </div>
    </DetailPage>
  );
}
