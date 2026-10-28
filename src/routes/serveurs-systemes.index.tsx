import { createFileRoute } from "@tanstack/react-router";
import {
  AppWindow,
  BrickWall,
  DatabaseBackup,
  HardDrive,
  KeyRound,
  Layers,
  Server,
  Settings,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { InlineLink, ServiceHubPage } from "@/components/ServiceHubPage";
import { faqJsonLd } from "@/data/infrastructure-reseaux";
import { SERVEURS_FAQ, SERVEURS_SERVICES } from "@/data/serveurs-systemes";

const BASE_URL = "https://voomnettechnology.ci";
const PATH = "/serveurs-systemes";
const TITLE = "Serveur Informatique Abidjan - Cybersécurité & Sauvegarde";
const DESCRIPTION =
  "Installation serveur à Abidjan : Windows, Linux, virtualisation VMware, NAS, sauvegarde données, cybersécurité, firewall et VPN entreprise en Côte d'Ivoire.";

export const Route = createFileRoute("/serveurs-systemes/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "infrastructure IT, serveur informatique, installation serveur, administration serveur, serveur Windows, serveur Linux, virtualisation serveur, NAS entreprise, sauvegarde informatique, cybersécurité entreprise, firewall entreprise, VPN entreprise",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}${PATH}` },
      { property: "og:image", content: `${BASE_URL}/images/hero-datacenter.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${BASE_URL}/images/hero-datacenter.jpg` },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}${PATH}` }],
    scripts: [{ type: "application/ld+json", children: faqJsonLd(SERVEURS_FAQ) }],
  }),
  component: ServeursSystemesPage,
});

function ServeursSystemesPage() {
  return (
    <ServiceHubPage
      kicker="Serveurs & systèmes"
      title="Serveurs, systèmes et infrastructure IT pour entreprise"
      intro="Serveurs Windows et Linux, virtualisation, stockage, sauvegarde et cybersécurité : Voomnet Technology conçoit et administre l'infrastructure IT des entreprises à Abidjan et partout en Côte d'Ivoire."
      heroCta="Faire auditer mon infrastructure"
      image="/images/hero-datacenter.jpg"
      imageAlt="Salle serveurs et supervision d'une infrastructure IT d'entreprise"
      aboutTitle="Une infrastructure IT fiable et sécurisée"
      about={
        <>
          <p>
            Vos serveurs, votre stockage et vos systèmes de sécurité font tourner toute votre
            activité : fichiers, applications métiers, messagerie, comptabilité. Une panne ou une
            cyberattaque peut tout arrêter. Une infrastructure IT bien conçue, sauvegardée et
            protégée réduit fortement ces risques.
          </p>
          <p>
            Nous installons et administrons vos serveurs, mettons en place la virtualisation, le
            stockage et des sauvegardes testées, et renforçons votre cybersécurité. Le tout repose
            sur un <InlineLink to="/infrastructure-reseaux">réseau solide</InlineLink> et peut être
            pris en charge au quotidien dans le cadre de notre{" "}
            <InlineLink to="/infogerance">infogérance</InlineLink>.
          </p>
        </>
      }
      servicesTitle="Nos solutions serveurs & systèmes"
      services={SERVEURS_SERVICES}
      basePath={PATH}
      icons={{
        "installation-serveur": Server,
        "administration-serveur": Settings,
        "serveur-windows": AppWindow,
        "serveur-linux": Terminal,
        "virtualisation-serveur": Layers,
        "nas-entreprise": HardDrive,
        "sauvegarde-informatique": DatabaseBackup,
        "cybersecurite-entreprise": ShieldCheck,
        "firewall-entreprise": BrickWall,
        "vpn-entreprise": KeyRound,
      }}
      strengths={[
        {
          title: "Un interlocuteur unique",
          description:
            "Serveurs, stockage, sauvegarde, sécurité et réseau : une vision d'ensemble de votre infrastructure.",
        },
        {
          title: "La sécurité dès la conception",
          description:
            "Mises à jour, accès limités, sauvegardes protégées : la sécurité fait partie de chaque installation.",
        },
        {
          title: "Une équipe locale",
          description:
            "Basés à Cocody Angré, nous intervenons sur site et à distance, partout en Côte d'Ivoire.",
        },
        {
          title: "Des solutions ouvertes",
          description:
            "Windows, Linux, VMware, Proxmox ou Hyper-V : nous choisissons selon vos besoins, pas selon une marque.",
        },
      ]}
      stepsTitle="Comment se déroule votre projet d'infrastructure IT"
      steps={[
        {
          title: "Audit",
          description: "Inventaire de vos serveurs, données, sauvegardes et risques de sécurité.",
        },
        {
          title: "Conception & devis",
          description: "Architecture cible et devis détaillé sous 48h ouvrées.",
        },
        {
          title: "Déploiement",
          description: "Installation et migration planifiées pour limiter l'interruption.",
        },
        {
          title: "Administration",
          description: "Supervision, mises à jour, sauvegardes contrôlées et support.",
        },
      ]}
      faq={SERVEURS_FAQ}
      ctaTitle="Votre infrastructure IT est-elle prête ?"
      ctaText="Audit gratuit et devis détaillé sous 48h ouvrées, à Abidjan et partout en Côte d'Ivoire."
      relatedPaths={["/infrastructure-reseaux", "/interconnexion-sites", "/infogerance"]}
    />
  );
}
