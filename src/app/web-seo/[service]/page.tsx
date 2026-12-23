import type { Metadata } from "next";
import Link from "next/link";
import { DetailPage } from "@/components/DetailPage";
import { SEO_SERVICES, SEO_SERVICE_BY_SLUG } from "@/data/seo-services";


export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: raw } = await params;
  const service = SEO_SERVICE_BY_SLUG[decodeURIComponent(raw)];
  const title = service
    ? `${service.badge} — ${service.name} à Abidjan | Côte d'Ivoire`
    : "Acquisition & Référencement à Abidjan | Côte d'Ivoire";
  const description = service?.summary ?? "SEO, SEA, IAO, GEO et GOA par nos experts à Abidjan en Côte d'Ivoire.";
  const url = `https://voomnettechnology.ci/Web-SEO/${encodeURIComponent(raw)}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url,
      images: ["https://voomnettechnology.ci/images/web-seo.png"],
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://voomnettechnology.ci/images/web-seo.png"],
    },
    alternates: { canonical: url },
  };
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service: raw } = await params;
  const service = SEO_SERVICE_BY_SLUG[decodeURIComponent(raw)];

  if (!service) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-40 pb-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-extrabold text-foreground">Service introuvable</h1>
        <p className="mt-4 text-muted-foreground">Retrouvez nos leviers d&#x27;acquisition sur la page Web &amp; SEO.</p>
        <Link href="/web-seo" className="mt-8 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground">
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
              href={`/web-seo/${s.slug}`}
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
