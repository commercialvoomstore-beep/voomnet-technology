import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/DetailPage";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { INTERCONNEXION_SERVICE_BY_SLUG, INTERCONNEXION_SERVICES } from "@/data/interconnexion-sites";

const BASE_URL = "https://voomnettechnology.ci";

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: slug } = await params;
  const service = INTERCONNEXION_SERVICE_BY_SLUG[slug];
  if (!service) return { title: "Interconnexion de Sites à Abidjan | Côte d'Ivoire" };
  const url = `${BASE_URL}/interconnexion-sites/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: { title: service.metaTitle, description: service.metaDescription, type: "article", url, images: [`${BASE_URL}/images/infogerance-africa.jpg`] },
    twitter: { card: "summary_large_image", images: [`${BASE_URL}/images/infogerance-africa.jpg`] },
    alternates: { canonical: url },
  };
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const service = INTERCONNEXION_SERVICE_BY_SLUG[slug];

  if (!service) {
    notFound();
  }

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(service.faq) }} />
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
          Nos autres solutions
        </h2>
        <div className="flex flex-wrap gap-3">
          {INTERCONNEXION_SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
            <Link
              key={s.slug}
              href={`/interconnexion-sites/${s.slug}`}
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
