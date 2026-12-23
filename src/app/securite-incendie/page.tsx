import type { Metadata } from "next";
import Link from "next/link";
import { AlarmSmoke, Flame, Hand, PanelsTopLeft, Siren, Thermometer, Wrench } from "lucide-react";
import { InlineLink, ServiceHubPage } from "@/components/ServiceHubPage";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { INCENDIE_FAQ, INCENDIE_SERVICES } from "@/data/securite-incendie";

const BASE_URL = "https://voomnettechnology.ci";
const PATH = "/securite-incendie";
const TITLE = "Détection Incendie Abidjan - Alarme & Sécurité Incendie";
const DESCRIPTION =
  "Installation système de détection incendie à Abidjan : centrale incendie, détecteur de fumée, détecteur thermique, alarme évacuation. Maintenance en Côte d'Ivoire.";


export const metadata: Metadata = {
  title: "Détection Incendie Abidjan - Alarme & Sécurité Incendie",
  keywords: "sécurité incendie Côte d'Ivoire, détection incendie Abidjan, système de détection incendie, installation détection incendie, centrale incendie, détecteur de fumée, détecteur thermique, déclencheur manuel, alarme incendie, maintenance système incendie",
  description: "Installation système de détection incendie à Abidjan : centrale incendie, détecteur de fumée, détecteur thermique, alarme évacuation. Maintenance en Côte d'Ivoire.",
  openGraph: {
    title: "Détection Incendie Abidjan - Alarme & Sécurité Incendie",
      description: "Installation système de détection incendie à Abidjan : centrale incendie, détecteur de fumée, détecteur thermique, alarme évacuation. Maintenance en Côte d'Ivoire.",
    type: "website",
    url: "https://voomnettechnology.ci/securite-incendie",
    images: [{ url: "https://voomnettechnology.ci/images/team-it-abidjan.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://voomnettechnology.ci/images/team-it-abidjan.jpg"],
  },
  alternates: {
    canonical: "https://voomnettechnology.ci/securite-incendie",
  },
};

export default function Page() {
  return (
    <>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd(INCENDIE_FAQ) }}
      />
      <ServiceHubPage
      kicker="Sécurité incendie"
      title="Sécurité incendie et détection incendie en Côte d'Ivoire"
      intro="Centrales, détecteurs de fumée et thermiques, déclencheurs manuels et alarmes d'évacuation : Voomnet Technology installe et maintient des systèmes de détection incendie à Abidjan et partout en Côte d'Ivoire."
      heroCta="Protéger mon bâtiment"
      image="/images/team-it-abidjan.jpg"
      imageAlt="Équipe technique Voomnet Technology spécialisée en sécurité incendie"
      aboutTitle="Détecter tôt pour évacuer vite"
      about={
        <>
          <p>
            Un incendie se propage en quelques minutes. Un système de détection incendie repère le
            sinistre dès ses premiers signes et déclenche l&#x27;alarme pour que les occupants
            évacuent à temps. C&#x27;est une protection essentielle pour la vie des personnes comme
            pour la continuité de votre activité.
          </p>
          <p>
            Nous concevons, installons et maintenons des systèmes de détection incendie pour les
            bureaux, entrepôts, hôtels, écoles, cliniques et sites industriels, en tenant compte des
            exigences de votre bureau de contrôle et de votre assureur. Pour protéger aussi vos
            locaux contre les intrusions, découvrez notre offre d&#x27;
            <InlineLink href="/alarme-anti-intrusion">alarme anti-intrusion</InlineLink> et
            de <InlineLink href="/controle-acces">contrôle d&#x27;accès</InlineLink>.
          </p>
        </>
      }
      servicesTitle="Nos solutions de sécurité incendie"
      services={INCENDIE_SERVICES}
      basePath={PATH}
      icons={{
        "installation-detection-incendie": Flame,
        "centrale-incendie": PanelsTopLeft,
        "detecteur-fumee": AlarmSmoke,
        "detecteur-thermique": Thermometer,
        "declencheur-manuel": Hand,
        "alarme-incendie": Siren,
        "maintenance-systeme-incendie": Wrench,
      }}
      strengths={[
        {
          title: "Un interlocuteur unique",
          description:
            "Étude, fourniture, installation, mise en service et maintenance de votre système incendie.",
        },
        {
          title: "Le bon détecteur au bon endroit",
          description:
            "Fumée, chaleur ou déclenchement manuel : chaque local reçoit la détection adaptée.",
        },
        {
          title: "Une équipe locale",
          description:
            "Basés à Cocody Angré, nous intervenons à Abidjan et partout en Côte d'Ivoire.",
        },
        {
          title: "Un système documenté",
          description: "Plans, programmation et rapports d'intervention remis pour vos contrôles.",
        },
      ]}
      stepsTitle="Comment se déroule votre projet de détection incendie"
      steps={[
        {
          title: "Visite & étude",
          description: "Analyse des locaux, de leur usage et des exigences à respecter.",
        },
        {
          title: "Conception & devis",
          description: "Découpage en zones, choix des équipements et devis sous 48h ouvrées.",
        },
        {
          title: "Installation",
          description: "Pose, câblage, programmation de la centrale et essais.",
        },
        {
          title: "Maintenance",
          description: "Vérifications périodiques, remplacements et dépannage.",
        },
      ]}
      faq={INCENDIE_FAQ}
      ctaTitle="Un bâtiment à protéger ?"
      ctaText="Étude gratuite et devis détaillé sous 48h ouvrées, à Abidjan et partout en Côte d'Ivoire."
      relatedPaths={["/alarme-anti-intrusion", "/controle-acces", "/videosurveillance"]}
    />
  );

    </>
  );
}