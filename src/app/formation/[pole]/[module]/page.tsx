import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/DetailPage";
import { FORMATION_POLE_BY_SLUG } from "@/data/formation";

const BASE_URL = "https://voomnettechnology.ci";

export async function generateMetadata({ params }: { params: Promise<{ pole: string; module: string }> }): Promise<Metadata> {
  const { pole: rawPole, module: rawModule } = await params;
  const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(rawPole)];
  const mod = pole?.modules.find((m) => m.slug === decodeURIComponent(rawModule));
  const title = mod
    ? `Formation ${mod.name} à Abidjan | Côte d'Ivoire`
    : "Formation Professionnelle à Abidjan | Côte d'Ivoire";
  const description = mod?.summary ?? "Nos formations professionnelles à Abidjan.";
  const url = `${BASE_URL}/Formation/${encodeURIComponent(rawPole)}/${encodeURIComponent(rawModule)}`;
  return {
    title,
    description,
    openGraph: { title, description, type: "article", url, images: [`${BASE_URL}/images/formation.png`] },
    twitter: { card: "summary_large_image", images: [`${BASE_URL}/images/formation.png`] },
    alternates: { canonical: url },
  };
}

export default async function Page({ params }: { params: Promise<{ pole: string; module: string }> }) {
  const { pole: rawPole, module: rawModule } = await params;
  const pole = FORMATION_POLE_BY_SLUG[decodeURIComponent(rawPole)];
  const mod = pole?.modules.find((m) => m.slug === decodeURIComponent(rawModule));

  if (!pole || !mod) {
    notFound();
  }

  return (
    <DetailPage
      kicker={pole.name}
      title={mod.name}
      headline={mod.summary}
      summary={mod.intro}
      intro={pole.intro}
      sections={[
        { title: "Programme de la formation", items: mod.program },
        { title: "Public concerné", items: mod.audience },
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
            .filter((m) => m.slug !== mod.slug)
            .map((m) => (
              <Link
                key={m.slug}
                href={`/formation/${pole.slug}/${m.slug}`}
                className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {m.name}
              </Link>
            ))}
        </div>
        <Link
          href={`/formation/${pole.slug}`}
          className="mt-8 inline-flex rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary"
        >
          Voir tout le pôle {pole.name}
        </Link>
      </div>
    </DetailPage>
  );
}
