import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailPage } from "@/components/DetailPage";
import { FORMATION_POLE_BY_SLUG } from "@/data/formation";

export const Route = createFileRoute("/Formation/$pole/$module")({
  head: ({ params }) => {
    const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(params.pole)];
    const module = pole?.modules.find((m) => m.slug === decodeURIComponent(params.module));
    const title = module
      ? `Formation ${module.name} à Abidjan | Côte d'Ivoire`
      : "Formation Professionnelle à Abidjan | Côte d'Ivoire";
    const description = module?.summary ?? "Nos formations professionnelles à Abidjan.";
    const url = `https://voomnettechnology.ci/Formation/${encodeURIComponent(params.pole)}/${encodeURIComponent(params.module)}`;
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
  component: ModulePage,
});

function ModulePage() {
  const params = Route.useParams();
  const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(params.pole)];
  const module = pole?.modules.find((m) => m.slug === decodeURIComponent(params.module));

  if (!pole || !module) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">Formation introuvable</h1>
        <Link to="/formation" className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">
          Voir Voomnet Formation
        </Link>
      </main>
    );
  }

  return (
    <DetailPage
      kicker={pole.name}
      title={module.name}
      headline={module.summary}
      summary={module.intro}
      intro={pole.intro}
      sections={[
        { title: "Programme de la formation", items: module.program },
        { title: "Public concerné", items: module.audience },
      ]}
      crumbs={[
        { label: "Accueil", to: "/" },
        { label: "Formation", to: "/formation" },
      ]}
      backLabel={`Retour au pôle ${pole.name}`}
      backTo="/formation"
    >
      <div className="mt-12">
        <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">
          Les autres formations du pôle {pole.name}
        </h2>
        <div className="flex flex-wrap gap-3">
          {pole.modules
            .filter((m) => m.slug !== module.slug)
            .map((m) => (
              <Link
                key={m.slug}
                to="/Formation/$pole/$module"
                params={{ pole: pole.slug, module: m.slug }}
                className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {m.name}
              </Link>
            ))}
        </div>
        <Link
          to="/Formation/$pole"
          params={{ pole: pole.slug }}
          className="mt-8 inline-flex rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary"
        >
          Voir tout le pôle {pole.name}
        </Link>
      </div>
    </DetailPage>
  );
}
