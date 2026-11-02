import { createFileRoute } from "@tanstack/react-router";
import { BellRing, Building2, Fence, House, Radar } from "lucide-react";
import { InlineLink, ServiceHubPage } from "@/components/ServiceHubPage";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { ALARME_FAQ, ALARME_SERVICES } from "@/data/alarme-anti-intrusion";

const BASE_URL = "https://voomnettechnology.ci";
const PATH = "/alarme-anti-intrusion";
const TITLE = "Alarme Anti-Intrusion Abidjan - Installation & Sécurité";
const DESCRIPTION =
  "Installation alarme anti-intrusion à Abidjan : alarme maison, entreprise, détecteur de mouvement, alarme périmétrique et sécurité électronique en Côte d'Ivoire. Devis gratuit.";

export const Route = createFileRoute("/alarme-anti-intrusion/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "alarme anti-intrusion, système anti-intrusion, sécurité électronique, installation alarme, alarme maison, alarme entreprise, alarme professionnelle, détection intrusion, détecteur de mouvement, alarme périmétrique",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}${PATH}` },
      { property: "og:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/infogerance-africa.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}${PATH}` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(ALARME_FAQ) }],
  }),
  component: AlarmeAntiIntrusionPage,
});

function AlarmeAntiIntrusionPage() {
  return (
    <ServiceHubPage
      kicker="Alarme anti-intrusion"
      title="Alarme anti-intrusion et sécurité électronique"
      intro="Alarmes pour maisons et entreprises, détection d'intrusion, protection périmétrique : Voomnet Technology installe et maintient des systèmes anti-intrusion fiables, à Abidjan et partout en Côte d'Ivoire."
      heroCta="Protéger mes locaux"
      image="/images/infogerance-africa.jpg"
      imageAlt="Techniciens Voomnet Technology installant un système de sécurité électronique"
      aboutTitle="Une protection qui alerte au bon moment"
      about={
        <>
          <p>
            Un système anti-intrusion détecte l&#x27;effraction, dissuade l&#x27;intrus avec une
            sirène et vous prévient immédiatement sur votre téléphone. Encore faut-il qu&#x27;il
            soit bien conçu : des détecteurs mal placés laissent des angles morts, des réglages
            approximatifs provoquent des fausses alertes qu&#x27;on finit par ignorer.
          </p>
          <p>
            Nous concevons chaque installation à partir d&#x27;une visite du site, pour les maisons,
            villas, bureaux, commerces, entrepôts et sites industriels. L&#x27;alarme peut être
            complétée par la <InlineLink to="/videosurveillance">vidéosurveillance</InlineLink> pour
            vérifier les alertes et par le{" "}
            <InlineLink to="/controle-acces">contrôle d&#x27;accès</InlineLink>.
          </p>
        </>
      }
      servicesTitle="Nos solutions anti-intrusion"
      services={ALARME_SERVICES}
      basePath={PATH}
      icons={{
        "installation-alarme": BellRing,
        "alarme-maison": House,
        "alarme-entreprise": Building2,
        "detecteur-mouvement": Radar,
        "alarme-perimetrique": Fence,
      }}
      strengths={[
        {
          title: "Un interlocuteur unique",
          description:
            "Étude, centrale, détecteurs, sirènes, transmission et maintenance par un seul prestataire.",
        },
        {
          title: "Peu de fausses alertes",
          description:
            "Des détecteurs adaptés à chaque pièce et un réglage soigné pour une alarme qu'on ne coupe pas.",
        },
        {
          title: "Une équipe locale",
          description:
            "Basés à Cocody Angré, nous intervenons à Abidjan et partout en Côte d'Ivoire.",
        },
        {
          title: "Une sécurité globale",
          description:
            "Alarme, vidéosurveillance et contrôle d'accès peuvent fonctionner ensemble.",
        },
      ]}
      stepsTitle="Comment se déroule votre projet d'alarme"
      steps={[
        {
          title: "Visite & audit",
          description: "Repérage des accès, des zones à protéger et des risques.",
        },
        {
          title: "Conception & devis",
          description: "Plan de détection et devis détaillé sous 48h ouvrées.",
        },
        {
          title: "Installation",
          description: "Pose de la centrale, des détecteurs, des sirènes et du transmetteur.",
        },
        {
          title: "Formation & suivi",
          description: "Prise en main de l'application, essais et maintenance.",
        },
      ]}
      faq={ALARME_FAQ}
      ctaTitle="Besoin d'une alarme ?"
      ctaText="Visite technique gratuite et devis détaillé sous 48h ouvrées, à Abidjan et partout en Côte d'Ivoire."
      relatedPaths={["/videosurveillance", "/controle-acces", "/securite-incendie"]}
    />
  );
}
