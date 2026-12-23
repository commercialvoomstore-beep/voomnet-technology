import type { MetadataRoute } from "next";
import { IT_DOMAINS } from "@/data/it-domains";
import { SEO_SERVICES } from "@/data/seo-services";
import { FORMATION_POLES } from "@/data/formation";
import { NETWORK_SERVICES } from "@/data/infrastructure-reseaux";
import { INTERCONNEXION_SERVICES } from "@/data/interconnexion-sites";
import { TELEPHONIE_SERVICES } from "@/data/telephonie-entreprise";
import { VIDEOSURVEILLANCE_SERVICES } from "@/data/videosurveillance";
import { CONTROLE_ACCES_SERVICES } from "@/data/controle-acces";
import { ALARME_SERVICES } from "@/data/alarme-anti-intrusion";
import { INCENDIE_SERVICES } from "@/data/securite-incendie";
import { SERVEURS_SERVICES } from "@/data/serveurs-systemes";

const BASE_URL = "https://voomnettechnology.ci";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/a-propos`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/nos-services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/boutiques`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/formation`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/infogerance`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/web-seo`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/developpement-application`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/microsoft-365`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/logiciel-office-365`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/boutique-informatique`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/infrastructure-reseaux`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/interconnexion-sites`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/telephonie-entreprise`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/videosurveillance`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/controle-acces`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/alarme-anti-intrusion`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/securite-incendie`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/serveurs-systemes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/internet-par-satellite`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];

  const boutiqueCategories = [
    "ordinateurs", "serveurs", "reseau", "securite", "onduleurs", "imprimantes",
    "logiciels", "windows-10", "microsoft-office", "microsoft-365",
    "gestion-de-projet", "windows-server", "logiciel-de-caisse",
    "microsoft-system-center", "autodesk", "multimedia", "fortinet",
  ].map((cat) => ({
    url: `${BASE_URL}/boutique-informatique/${cat}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const boutiqueProducts = [
    { cat: "windows-10", slugs: ["windows-10-pro", "windows-10-pro-usb", "windows-10-education", "windows-10-pro-n-kn", "windows-10-enterprise", "windows-10-enterprise-n", "windows-10-enterprise-ltsb-2015", "windows-10-enterprise-n-ltsc-2019", "windows-10-enterprise-vda", "windows-10-enterprise-n-ltsb-2015", "windows-10-enterprise-ltsc-2021", "windows-10-iot-enterprise-ltsc-2019", "windows-10-pro-workstation"] },
    { cat: "microsoft-office", slugs: ["office-2021-pro-plus", "office-2021-ltsc-mac", "office-2021-home-student-mac", "office-2024-pro-plus", "office-2024-ltsc-mac", "office-2024-home-business"] },
    { cat: "microsoft-365", slugs: ["microsoft-365-business-basic", "microsoft-365-business-premium", "microsoft-365-business-standard"] },
    { cat: "gestion-de-projet", slugs: ["project-2019-pro", "project-2024-pro", "visio-2016-pro", "visio-2019-pro", "visio-2024-pro", "project-2021-pro-poste", "project-2021-pro-compte", "visio-2021-pro-poste", "visio-2021-pro-compte"] },
    { cat: "windows-server", slugs: ["windows-server-standard-2019", "windows-server-standard-2022", "windows-server-2022-rds-50-user", "windows-server-2022-rds-50-device", "windows-server-2022-datacenter", "windows-server-2022-essentials", "windows-server-2022-datacenter-addon", "windows-server-2025-datacenter", "windows-server-2019-user-cal", "core-cal-suite-device-2019", "enterprise-cal-suite-device-2019"] },
    { cat: "logiciel-de-caisse", slugs: ["lotus-pecas-alacarte", "lotus-pecas-onset", "lotus-pecas-retail", "lotus-pecas-beauty", "lotus-pecas-alacarte-pizzeria", "lotus-pecas-onset-boulangerie", "lotus-pecas-onset-glacier", "lotus-pecas-retail-boucherie", "lotus-pecas-retail-supermarche", "lotus-pecas-retail-distributeur", "lotus-pecas-retail-fleuriste", "lotus-pecas-beauty-coiffure", "lotus-pecas-beauty-spa", "lotus-pecas-alacarte-chicha", "lotus-pecas-retail-meubles", "lotus-pecas-retail-vetements", "lotus-pecas-onset-cafe", "lotus-pecas-beauty-massage"] },
    { cat: "microsoft-system-center", slugs: ["system-center-2025-datacenter", "enterprise-cal-suite-device-2022", "enterprise-cal-suite-device-2019-sc", "enterprise-cal-suite-device-2016"] },
    { cat: "autodesk", slugs: ["autodesk-aec-collection", "autodesk-maya", "autodesk-autocad-1an", "autodesk-autocad-3ans"] },
    { cat: "multimedia", slugs: ["coreldraw-graphics-suite-365", "sketchup-pro-2025"] },
    { cat: "fortinet", slugs: ["fortigate-50g-sfp-rma", "fortigate-71f-forticonverter", "fortigate-71f-upgrade-elite", "fortigate-30g-forticare-premium"] },
  ].flatMap(({ cat, slugs }) =>
    slugs.map((slug) => ({
      url: `${BASE_URL}/boutique-informatique/${cat}/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  );

  const serviceDetails: MetadataRoute.Sitemap = [
    ...NETWORK_SERVICES.map((s) => ({ url: `${BASE_URL}/infrastructure-reseaux/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...INTERCONNEXION_SERVICES.map((s) => ({ url: `${BASE_URL}/interconnexion-sites/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...TELEPHONIE_SERVICES.map((s) => ({ url: `${BASE_URL}/telephonie-entreprise/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...VIDEOSURVEILLANCE_SERVICES.map((s) => ({ url: `${BASE_URL}/videosurveillance/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...CONTROLE_ACCES_SERVICES.map((s) => ({ url: `${BASE_URL}/controle-acces/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...ALARME_SERVICES.map((s) => ({ url: `${BASE_URL}/alarme-anti-intrusion/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...INCENDIE_SERVICES.map((s) => ({ url: `${BASE_URL}/securite-incendie/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...SERVEURS_SERVICES.map((s) => ({ url: `${BASE_URL}/serveurs-systemes/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];

  const infogerancePages = IT_DOMAINS.map((d) => ({
    url: `${BASE_URL}/infogerance/${encodeURIComponent(d.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const seoPages = SEO_SERVICES.map((s) => ({
    url: `${BASE_URL}/web-seo/${encodeURIComponent(s.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const formationPages = FORMATION_POLES.flatMap((pole) => [
    {
      url: `${BASE_URL}/formation/${encodeURIComponent(pole.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...pole.modules.map((m) => ({
      url: `${BASE_URL}/formation/${encodeURIComponent(pole.slug)}/${encodeURIComponent(m.slug)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]);

  return [
    ...staticPages,
    ...boutiqueCategories,
    ...boutiqueProducts,
    ...serviceDetails,
    ...infogerancePages,
    ...seoPages,
    ...formationPages,
  ];
}
