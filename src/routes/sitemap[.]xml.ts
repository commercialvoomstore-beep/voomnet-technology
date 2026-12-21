import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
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

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

const TODAY = new Date().toISOString().slice(0, 10);

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/a-propos", changefreq: "monthly", priority: "0.7" },
          { path: "/nos-services", changefreq: "weekly", priority: "0.9" },
          { path: "/boutiques", changefreq: "weekly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/formation", changefreq: "weekly", priority: "0.8" },
          { path: "/infogerance", changefreq: "weekly", priority: "0.9" },
          { path: "/web-seo", changefreq: "weekly", priority: "0.9" },
          { path: "/developpement-application", changefreq: "weekly", priority: "0.9" },
          { path: "/microsoft-365", changefreq: "weekly", priority: "0.9" },
          { path: "/logiciel-office-365", changefreq: "weekly", priority: "0.9" },
          { path: "/boutique-informatique", changefreq: "weekly", priority: "0.9" },
          ...["ordinateurs", "serveurs", "reseau", "securite", "onduleurs", "imprimantes", "logiciels", "windows-10", "microsoft-office", "microsoft-365", "gestion-de-projet", "windows-server", "logiciel-de-caisse", "microsoft-system-center", "autodesk", "multimedia", "fortinet"].map((cat) => ({
            path: `/boutique-informatique/${cat}`,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          ...[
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
              path: `/boutique-informatique/${cat}/${slug}`,
              changefreq: "weekly" as const,
              priority: "0.7",
            })),
          ),
          { path: "/infrastructure-reseaux", changefreq: "weekly", priority: "0.9" },
          ...NETWORK_SERVICES.map((service) => ({
            path: `/infrastructure-reseaux/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/interconnexion-sites", changefreq: "weekly", priority: "0.9" },
          ...INTERCONNEXION_SERVICES.map((service) => ({
            path: `/interconnexion-sites/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/telephonie-entreprise", changefreq: "weekly", priority: "0.9" },
          ...TELEPHONIE_SERVICES.map((service) => ({
            path: `/telephonie-entreprise/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/videosurveillance", changefreq: "weekly", priority: "0.9" },
          ...VIDEOSURVEILLANCE_SERVICES.map((service) => ({
            path: `/videosurveillance/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/controle-acces", changefreq: "weekly", priority: "0.9" },
          ...CONTROLE_ACCES_SERVICES.map((service) => ({
            path: `/controle-acces/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/alarme-anti-intrusion", changefreq: "weekly", priority: "0.9" },
          ...ALARME_SERVICES.map((service) => ({
            path: `/alarme-anti-intrusion/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/securite-incendie", changefreq: "weekly", priority: "0.9" },
          ...INCENDIE_SERVICES.map((service) => ({
            path: `/securite-incendie/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/serveurs-systemes", changefreq: "weekly", priority: "0.9" },
          ...SERVEURS_SERVICES.map((service) => ({
            path: `/serveurs-systemes/${service.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/internet-par-satellite", changefreq: "weekly" as const, priority: "0.9" },
          ...IT_DOMAINS.map((domain) => ({
            path: `/Infogerance/${encodeURIComponent(domain.slug)}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...SEO_SERVICES.map((service) => ({
            path: `/Web-SEO/${encodeURIComponent(service.slug)}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...FORMATION_POLES.flatMap((pole) => [
            {
              path: `/Formation/${encodeURIComponent(pole.slug)}`,
              changefreq: "monthly" as const,
              priority: "0.7",
            },
            ...pole.modules.map((module) => ({
              path: `/Formation/${encodeURIComponent(pole.slug)}/${encodeURIComponent(module.slug)}`,
              changefreq: "monthly" as const,
              priority: "0.6",
            })),
          ]),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            `    <lastmod>${e.lastmod ?? TODAY}</lastmod>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
