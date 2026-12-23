import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Clock, Fingerprint, LockKeyhole, Network } from "lucide-react";
import { InlineLink, ServiceHubPage } from "@/components/ServiceHubPage";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { CONTROLE_ACCES_FAQ, CONTROLE_ACCES_SERVICES } from "@/data/controle-acces";

const BASE_URL = "https://voomnettechnology.ci";
const PATH = "/controle-acces";
const TITLE = "Contrôle d'Accès Biométrique Abidjan - Pointeuse & Badge";
const DESCRIPTION =
  "Installation contrôle d'accès à Abidjan : lecteur biométrique, pointeuse, badge, serrure électrique et système IP pour entreprise en Côte d'Ivoire. Devis gratuit.";


export const metadata: Metadata = {
  title: "Contrôle d'Accès Biométrique Abidjan - Pointeuse & Badge",
  keywords: "contrôle d'accès Côte d'Ivoire, contrôle d'accès Abidjan, système de contrôle d'accès, contrôle d'accès biométrique, contrôle d'accès entreprise, badgeuse, lecteur biométrique, serrure électrique, contrôle d'accès IP",
  description: "Installation contrôle d'accès à Abidjan : lecteur biométrique, pointeuse, badge, serrure électrique et système IP pour entreprise en Côte d'Ivoire. Devis gratuit.",
  openGraph: {
    title: "Contrôle d'Accès Biométrique Abidjan - Pointeuse & Badge",
      description: "Installation contrôle d'accès à Abidjan : lecteur biométrique, pointeuse, badge, serrure électrique et système IP pour entreprise en Côte d'Ivoire. Devis gratuit.",
    type: "website",
    url: "https://voomnettechnology.ci/controle-acces",
    images: [{ url: "https://voomnettechnology.ci/images/team-office.png" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://voomnettechnology.ci/images/team-office.png"],
  },
  alternates: {
    canonical: "https://voomnettechnology.ci/controle-acces",
  },
};

export default function Page() {
  return (
    <>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd(CONTROLE_ACCES_FAQ) }}
      />
      <ServiceHubPage
      kicker="Contrôle d'accès"
      title="Contrôle d'accès à Abidjan et en Côte d'Ivoire"
      intro="Badges, biométrie, serrures électriques et contrôle d'accès IP : Voomnet Technology conçoit, installe et maintient des systèmes de contrôle d'accès pour sécuriser vos locaux, à Abidjan et partout en Côte d'Ivoire."
      heroCta="Sécuriser mes accès"
      image="/images/team-office.png"
      imageAlt="Bureaux d'entreprise équipés d'un système de contrôle d'accès"
      aboutTitle="Maîtrisez qui entre dans vos locaux"
      about={
        <>
          <p>
            Clés perdues, badges prêtés, prestataires qui gardent un accès après leur mission : sans
            système de contrôle d&#x27;accès, impossible de savoir qui est entré, où et quand. Un
            système de contrôle d&#x27;accès attribue des droits précis à chaque personne et
            enregistre chaque passage.
          </p>
          <p>
            Nous équipons les entrées, salles serveurs, réserves et zones sensibles des bureaux,
            commerces, entrepôts, hôtels et établissements de santé. Le système peut être associé à
            la <InlineLink href="/videosurveillance">vidéosurveillance</InlineLink> et à l&#x27;
            <InlineLink href="/alarme-anti-intrusion">alarme anti-intrusion</InlineLink> pour une
            sécurité électronique complète.
          </p>
        </>
      }
      servicesTitle="Nos solutions de contrôle d'accès"
      services={CONTROLE_ACCES_SERVICES}
      basePath={PATH}
      icons={{
        "controle-acces-biometrique": Fingerprint,
        "controle-acces-entreprise": Building2,
        badgeuse: Clock,
        "serrure-electrique": LockKeyhole,
        "controle-acces-ip": Network,
      }}
      strengths={[
        {
          title: "Un interlocuteur unique",
          description:
            "Étude, lecteurs, serrures, câblage, logiciel et maintenance : un seul prestataire pour tout votre contrôle d'accès.",
        },
        {
          title: "L'expertise réseau",
          description:
            "Intégrateur réseau, nous raccordons les systèmes IP de façon sécurisée, dans un réseau dédié.",
        },
        {
          title: "Une équipe locale",
          description:
            "Basés à Cocody Angré, nous intervenons à Abidjan et partout en Côte d'Ivoire.",
        },
        {
          title: "Une solution évolutive",
          description:
            "Commencez par quelques portes et étendez le système à d'autres zones et d'autres sites.",
        },
      ]}
      stepsTitle="Comment se déroule votre projet de contrôle d'accès"
      steps={[
        {
          title: "Visite & audit",
          description: "Étude des flux, des portes et des zones sensibles de votre site.",
        },
        {
          title: "Conception & devis",
          description: "Choix des lecteurs, des serrures et du logiciel, devis sous 48h ouvrées.",
        },
        {
          title: "Installation",
          description: "Pose des équipements, câblage et paramétrage des droits d'accès.",
        },
        {
          title: "Formation & suivi",
          description: "Formation des administrateurs, support et maintenance.",
        },
      ]}
      faq={CONTROLE_ACCES_FAQ}
      ctaTitle="Besoin de sécuriser vos accès ?"
      ctaText="Visite technique gratuite et devis détaillé sous 48h ouvrées, à Abidjan et partout en Côte d'Ivoire."
      relatedPaths={["/videosurveillance", "/alarme-anti-intrusion", "/securite-incendie"]}
    />
  );

    </>
  );
}