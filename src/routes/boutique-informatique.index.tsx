import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Cpu,
  HardDrive,
  Headset,
  Laptop,
  Network,
  Package,
  PhoneCall,
  Printer,
  Server,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  Layers,
  Palette,
  Wifi,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE =
  "Boutique Informatique Abidjan - PC, Serveurs, Microsoft 365 & Réseau";
const DESCRIPTION =
  "Boutique informatique à Abidjan : Windows 10 Pro dès 29 000 F CFA, Microsoft 365, PC, serveurs, onduleurs, réseau et sécurité. Livraison et installation en Côte d'Ivoire.";

export const Route = createFileRoute("/boutique-informatique/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "boutique informatique abidjan, magasin informatique abidjan, matériel informatique abidjan, achat ordinateur abidjan, pc entreprise côte d'ivoire, serveur informatique abidjan, onduleur abidjan, fournisseur informatique abidjan, vente matériel réseau abidjan, équipement IT côte d'ivoire, microsoft 365 abidjan prix",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/boutique-informatique` },
      {
        property: "og:image",
        content: `${BASE_URL}/images/hero-datacenter.jpg`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: `${BASE_URL}/images/hero-datacenter.jpg`,
      },
    ],
    links: [
      { rel: "canonical", href: `${BASE_URL}/boutique-informatique` },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: BoutiqueInformatiquePage,
});

const PRODUCTS = [
  {
    name: "Microsoft Windows 10 Professionnel (Pro) 32/64 bits",
    slug: "windows-10-pro",
    image: "/images/windows-10-pro.png",
    price: "29 000",
    period: "",
    description:
      "Licence officielle Windows 10 Pro 32/64 bits. Idéal pour les entreprises : BitLocker, Bureau à distance, Hyper-V, jonction domaine.",
    badge: "Meilleur prix",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Clé USB Bootable + Licence Windows 10 Professionnel",
    slug: "windows-10-pro-usb",
    image: "/images/windows-10-pro-usb.png",
    price: "49 000",
    period: "",
    description:
      "Pack complet : clé USB bootable d'installation + clé de licence officielle Windows 10 Pro. Installation facile, prêt à l'emploi.",
    badge: "Pack complet",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Education",
    slug: "windows-10-education",
    image: "/images/windows-10-education.png",
    price: "39 000",
    period: "",
    description:
      "Licence authentique Windows 10 Education pour 1 poste. Fonctionnalités Enterprise pour les établissements scolaires et universités.",
    badge: "Éducation",
    badgeColor: "bg-violet-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Pro N & KN",
    slug: "windows-10-pro-n-kn",
    image: "/images/windows-10-pro-n-kn.png",
    price: "49 000",
    period: "HT",
    description:
      "Licence authentique Windows 10 Pro N & KN pour 1 poste. Version allégée sans Windows Media Player ni apps multimédia intégrées.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise",
    slug: "windows-10-enterprise",
    image: "/images/windows-10-enterprise.webp",
    price: "79 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise pour 1 poste. Sécurité renforcée, gestion avancée des appareils, Windows Defender ATP, AppLocker.",
    badge: "Entreprise",
    badgeColor: "bg-sky-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise N",
    slug: "windows-10-enterprise-n",
    image: "/images/windows-10-enterprise-n.png",
    price: "79 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise N pour 1 poste. Version Enterprise sans Windows Media Player ni apps multimédia intégrées.",
    badge: "Entreprise N",
    badgeColor: "bg-sky-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise LTSB 2015",
    slug: "windows-10-enterprise-ltsb-2015",
    image: "/images/windows-10-enterprise-ltsb.png",
    price: "159 000",
    period: "HT",
    description:
      "Licence authentique Windows 10 Enterprise LTSB 2015 pour 1 poste. Branche de maintenance à long terme, stabilité maximale pour environnements critiques.",
    badge: "Long terme",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise N LTSC 2019",
    slug: "windows-10-enterprise-n-ltsc-2019",
    image: "/images/windows-10-enterprise-ltsc.png",
    price: "279 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise N LTSC 2019 pour 1 poste. Stabilité maximale, support étendu 10 ans, sans mises à jour de fonctionnalités.",
    badge: "Entreprise",
    badgeColor: "bg-orange-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Windows 10 Enterprise VDA",
    slug: "windows-10-enterprise-vda",
    image: "/images/windows-10-enterprise-vda.png",
    price: "239 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise VDA pour 1 poste. Accès bureau virtuel (VDI), idéal pour les postes de travail virtualisés en entreprise.",
    badge: "VDA",
    badgeColor: "bg-fuchsia-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise N LTSB 2015",
    slug: "windows-10-enterprise-n-ltsb-2015",
    image: "/images/windows-10-enterprise-n-ltsb.png",
    price: "159 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise N LTSB 2015 pour 1 poste. Version N sans multimédia + branche de maintenance longue durée.",
    badge: "LTSB N",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Enterprise LTSC 2021",
    slug: "windows-10-enterprise-ltsc-2021",
    image: "/images/windows-10-enterprise-ltsc-2021.png",
    price: "349 000",
    period: "",
    description:
      "Licence authentique Windows 10 Enterprise LTSC 2021 pour 1 poste. Dernière version Long-Term Servicing Channel, 5 ans de support, stabilité maximale.",
    badge: "LTSC 2021",
    badgeColor: "bg-blue-800",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 IoT Enterprise 2019 LTSC",
    slug: "windows-10-iot-enterprise-ltsc-2019",
    image: "/images/windows-10-iot-enterprise-ltsc-2019.png",
    price: "119 000",
    period: "",
    description:
      "Licence authentique Windows 10 IoT Enterprise 2019 LTSC pour 1 poste. Conçu pour les appareils IoT, bornes, kiosques et systèmes embarqués. Support longue durée.",
    badge: "IoT",
    badgeColor: "bg-teal-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Windows 10 Pro for Workstation",
    slug: "windows-10-pro-workstation",
    image: "/images/windows-10-pro-workstation.png",
    price: "219 000",
    period: "",
    description:
      "Licence authentique Windows 10 Pro for Workstation pour 1 poste. Conçu pour les charges de travail avancées : ReFS, mémoire persistante, 4 CPU max.",
    badge: "Workstation",
    badgeColor: "bg-violet-600",
    link: "/boutique-informatique/windows-10",
    category: "windows-10",
  },
  {
    name: "Microsoft Office 2021 Professional Plus",
    slug: "office-2021-pro-plus",
    image: "/images/office-2021-pro-plus.webp",
    price: "29 000",
    period: "",
    description:
      "Licence perpétuelle Office 2021 Pro Plus. Word, Excel, PowerPoint, Outlook, Access, Publisher, Teams. Co-création en temps réel, 1 PC.",
    badge: "Populaire",
    badgeColor: "bg-primary",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft Office 2021 LTSC Standard pour Mac",
    slug: "office-2021-ltsc-mac",
    image: "/images/office-2021-ltsc-mac.webp",
    price: "39 000",
    period: "",
    description:
      "Licence perpétuelle Office 2021 LTSC Standard pour Mac. Word, Excel, PowerPoint, Outlook. Support longue durée pour environnements stables.",
    badge: "Mac",
    badgeColor: "bg-gray-700",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft Office 2021 Home and Student Mac",
    slug: "office-2021-home-student-mac",
    image: "/images/office-2021-home-student-mac.webp",
    price: "129 000",
    period: "",
    description:
      "Licence perpétuelle Office 2021 Home & Student pour Mac. Word, Excel, PowerPoint. Idéal pour les étudiants et usage personnel.",
    badge: "Étudiant",
    badgeColor: "bg-violet-600",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft Office 2024 Professional Plus",
    slug: "office-2024-pro-plus",
    image: "/images/office-2024-pro-plus.webp",
    price: "59 000",
    period: "",
    description:
      "Licence perpétuelle Office 2024 Pro Plus. Dernière version : Word, Excel, PowerPoint, Outlook, Access, Publisher. Fonctionnalités IA Copilot-ready, 1 PC.",
    badge: "Nouveau",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft Office 2024 LTSC Standard pour Mac",
    slug: "office-2024-ltsc-mac",
    image: "/images/office-2024-ltsc-mac.webp",
    price: "59 000",
    period: "",
    description:
      "Licence perpétuelle Office 2024 LTSC Standard pour Mac. Word, Excel, PowerPoint, Outlook. Support longue durée, dernière version.",
    badge: "Mac",
    badgeColor: "bg-gray-700",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft Office 2024 Home & Business Windows",
    slug: "office-2024-home-business",
    image: "/images/office-2024-home-business.webp",
    price: "259 000",
    period: "",
    description:
      "Licence perpétuelle Office 2024 Home & Business pour Windows. Word, Excel, PowerPoint, Outlook, OneNote. Usage professionnel et personnel.",
    badge: "Home & Business",
    badgeColor: "bg-amber-600",
    link: "/boutique-informatique/microsoft-office",
    category: "microsoft-office",
  },
  {
    name: "Microsoft 365 Business Basic",
    slug: "microsoft-365-business-basic",
    image: "/images/microsoft-365-business-basic.webp",
    price: "639 000",
    period: "/utilisateur/an",
    description:
      "Outlook, Teams, Word, Excel, PowerPoint en ligne, OneDrive 1 To, SharePoint.",
    badge: null,
    badgeColor: "",
    link: "/logiciel-office-365",
    category: "microsoft-365",
  },
  {
    name: "Microsoft 365 Business Premium",
    slug: "microsoft-365-business-premium",
    image: "/images/microsoft-365-business-premium.webp",
    price: "329 000",
    period: "/utilisateur/an",
    description:
      "Toutes les apps Office + sécurité avancée, gestion des appareils et protection contre les menaces.",
    badge: "Sécurité avancée",
    badgeColor: "bg-blue-600",
    link: "/logiciel-office-365",
    category: "microsoft-365",
  },
  {
    name: "Microsoft 365 Business Standard",
    slug: "microsoft-365-business-standard",
    image: "/images/microsoft-365-business-standard.webp",
    price: "2 489 000",
    period: "/utilisateur/an",
    description:
      "Suite complète Office bureau + Teams, OneDrive 1 To, SharePoint, Exchange. La formule pro.",
    badge: "Populaire",
    badgeColor: "bg-primary",
    link: "/logiciel-office-365",
    category: "microsoft-365",
  },
  {
    name: "Microsoft Project Professionnel 2019",
    slug: "project-2019-pro",
    image: "/images/microsoft-project-2019.svg",
    price: "69 000",
    period: "",
    description:
      "Licence perpétuelle Microsoft Project 2019 Pro. Planification de projets, diagrammes de Gantt, gestion des ressources et suivi des tâches.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Project Professionnel 2024 (Licence compte)",
    slug: "project-2024-pro",
    image: "/images/microsoft-project-2024.png",
    price: "399 000",
    period: "",
    description:
      "Licence compte Microsoft Project 2024 Pro. Dernière version : planification avancée, diagrammes de Gantt, rapports visuels, gestion multi-projets.",
    badge: "Nouveau",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio 2016 Professionnel",
    slug: "visio-2016-pro",
    image: "/images/microsoft-visio-2016.svg",
    price: "69 000",
    period: "",
    description:
      "Licence perpétuelle Microsoft Visio 2016 Pro. Création de diagrammes professionnels, organigrammes, plans réseau et schémas techniques.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio 2019 Professional",
    slug: "visio-2019-pro",
    image: "/images/microsoft-visio-2019.svg",
    price: "99 000",
    period: "",
    description:
      "Licence perpétuelle Microsoft Visio 2019 Pro. Diagrammes, organigrammes, plans de réseau, modèles BPMN et schémas techniques avancés.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio Professionnel 2024 (Licence compte)",
    slug: "visio-2024-pro",
    image: "/images/microsoft-visio-2024.png",
    price: "399 000",
    period: "",
    description:
      "Licence compte Microsoft Visio 2024 Pro. Dernière version : diagrammes intelligents, collaboration en temps réel, modèles modernes.",
    badge: "Nouveau",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Project 2021 Professional (Licence poste)",
    slug: "project-2021-pro-poste",
    image: "/images/microsoft-project-2021.png",
    price: "99 000",
    period: "",
    description:
      "Licence poste Microsoft Project 2021 Pro. Planification de projets, diagrammes de Gantt, gestion des ressources. Activation sur 1 PC.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Project 2021 Professional (Licence compte)",
    slug: "project-2021-pro-compte",
    image: "/images/microsoft-project-2021.png",
    price: "299 000",
    period: "",
    description:
      "Licence compte Microsoft Project 2021 Pro. Planification avancée, diagrammes de Gantt, gestion multi-projets. Liée au compte Microsoft.",
    badge: "Licence compte",
    badgeColor: "bg-teal-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio 2021 Professional (Licence poste)",
    slug: "visio-2021-pro-poste",
    image: "/images/microsoft-visio-2021.png",
    price: "99 000",
    period: "",
    description:
      "Licence poste Microsoft Visio 2021 Pro. Création de diagrammes professionnels, organigrammes, plans réseau. Activation sur 1 PC.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio 2021 Professional (Licence compte)",
    slug: "visio-2021-pro-compte",
    image: "/images/microsoft-visio-2021.png",
    price: "299 000",
    period: "",
    description:
      "Licence compte Microsoft Visio 2021 Pro. Diagrammes professionnels, organigrammes, collaboration. Liée au compte Microsoft.",
    badge: "Licence compte",
    badgeColor: "bg-teal-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Autodesk AEC Collection - Licence Authentique",
    slug: "autodesk-aec-collection",
    image: "/images/autodesk-aec-collection.png",
    price: "1 099 000",
    period: "",
    description:
      "Collection Autodesk AEC : Revit, AutoCAD, Civil 3D, Navisworks. Suite complète pour architecture, ingénierie et construction.",
    badge: "Collection",
    badgeColor: "bg-sky-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk Maya - Licence Authentique",
    slug: "autodesk-maya",
    image: "/images/autodesk-maya.png",
    price: "1 668 000",
    period: "",
    description:
      "Licence authentique Autodesk Maya. Animation 3D, modélisation, simulation et rendu professionnel pour le cinéma et les jeux vidéo.",
    badge: "3D Pro",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk AutoCAD - Licence Authentique 1 an",
    slug: "autodesk-autocad-1an",
    image: "/images/autodesk-autocad.webp",
    price: "899 000",
    period: "/an",
    description:
      "Abonnement 1 an Autodesk AutoCAD. Conception 2D/3D, plans architecturaux, dessins techniques. Licence officielle Autodesk.",
    badge: "1 an",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk AutoCAD - Licence Authentique 3 ans",
    slug: "autodesk-autocad-3ans",
    image: "/images/autodesk-autocad.webp",
    price: "1 499 000",
    period: "/3 ans",
    description:
      "Abonnement 3 ans Autodesk AutoCAD. Conception 2D/3D, plans architecturaux, dessins techniques. Meilleur tarif sur 3 ans.",
    badge: "3 ans",
    badgeColor: "bg-red-700",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "CorelDRAW Graphics Suite 365 Professional",
    slug: "coreldraw-graphics-suite-365",
    image: "/images/coreldraw-graphics-suite.png",
    price: "299 000",
    period: "",
    description:
      "Suite graphique CorelDRAW Graphics Suite 365 Pro. Illustration vectorielle, mise en page, retouche photo et design web professionnel.",
    badge: "Design",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/multimedia",
    category: "multimedia",
  },
  {
    name: "SketchUp Pro 2025 / 2026",
    slug: "sketchup-pro-2025",
    image: "/images/sketchup-pro.png",
    price: "299 000",
    period: "",
    description:
      "Licence SketchUp Pro 2025/2026. Modélisation 3D intuitive pour architecture, design d'intérieur, urbanisme et ingénierie.",
    badge: "3D",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/multimedia",
    category: "multimedia",
  },
  {
    name: "FortiGate-50G-SFP Service RMA sécurisé",
    slug: "fortigate-50g-sfp-rma",
    image: "/images/fortigate-50g.webp",
    price: "59 000",
    period: "HT",
    description:
      "Service RMA sécurisé pour FortiGate-50G-SFP. Remplacement matériel garanti en cas de panne, continuité de service assurée.",
    badge: "RMA",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-71F FortiConverter Service",
    slug: "fortigate-71f-forticonverter",
    image: "/images/fortigate-71f-forticonverter.webp",
    price: "69 000",
    period: "HT",
    description:
      "Service FortiConverter pour FortiGate-71F. Conversion de configuration ponctuelle depuis un pare-feu tiers vers FortiGate.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-71F Upgrade FortiCare Premium à Elite",
    slug: "fortigate-71f-upgrade-elite",
    image: "/images/fortigate-71f-upgrade.webp",
    price: "69 000",
    period: "HT",
    description:
      "Upgrade FortiGate-71F de FortiCare Premium vers Elite. Support prioritaire, SLA amélioré, remplacement matériel accéléré.",
    badge: "Upgrade",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-30G Support FortiCare Premium",
    slug: "fortigate-30g-forticare-premium",
    image: "/images/fortigate-30g.webp",
    price: "109 000",
    period: "HT",
    description:
      "Support FortiCare Premium pour FortiGate-30G. Assistance technique 24/7, mises à jour firmware, remplacement matériel.",
    badge: "Premium",
    badgeColor: "bg-amber-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "Windows Server Standard 2019",
    slug: "windows-server-standard-2019",
    image: "/images/windows-server-2019.svg",
    price: "199 000",
    period: "",
    description:
      "Licence authentique Windows Server Standard 2019. Clé d'activation à vie pour 1 serveur. Idéal pour PME, virtualisation limitée.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server Standard 2022",
    slug: "windows-server-standard-2022",
    image: "/images/windows-server-2022.svg",
    price: "199 000",
    period: "",
    description:
      "Licence authentique Windows Server Standard 2022. Dernière version, Secured-core, conteneurs, stockage avancé. 1 serveur.",
    badge: null,
    badgeColor: "",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2022 RDS 50 User CALs",
    slug: "windows-server-2022-rds-50-user",
    image: "/images/windows-server-2022-rds.svg",
    price: "399 000",
    period: "",
    description:
      "Pack 50 licences d'accès client utilisateur (User CALs) pour les services Bureau à distance Windows Server 2022.",
    badge: "RDS",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2022 RDS 50 Device CALs",
    slug: "windows-server-2022-rds-50-device",
    image: "/images/windows-server-2022-rds.svg",
    price: "399 000",
    period: "",
    description:
      "Pack 50 licences d'accès client par appareil (Device CALs) pour les services Bureau à distance Windows Server 2022.",
    badge: "RDS",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2022 DataCenter 24 Cores",
    slug: "windows-server-2022-datacenter",
    image: "/images/windows-server-2022-datacenter.svg",
    price: "1 699 000",
    period: "",
    description:
      "Licence Windows Server 2022 Datacenter pour 24 cœurs. Virtualisation illimitée, Azure Arc, Secured-core. 1 serveur.",
    badge: "DataCenter",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Lotus Pecas Alacarte (Restauration)",
    slug: "lotus-pecas-alacarte",
    image: "/images/lotus-pecas-alacarte.webp",
    price: "499 000",
    period: "",
    description:
      "Logiciel de caisse Lotus Pecas Alacarte pour restaurants, cafés et établissements de restauration. Licence 3 ans, installation et formation incluses.",
    badge: "Restauration",
    badgeColor: "bg-orange-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Onset (Restauration rapide)",
    slug: "lotus-pecas-onset",
    image: "/images/lotus-pecas-onset.webp",
    price: "499 000",
    period: "",
    description:
      "Logiciel de caisse Lotus Pecas Onset pour restauration rapide, boulangeries, glaciers et cafés. Licence 3 ans, installation et formation incluses.",
    badge: "Resto rapide",
    badgeColor: "bg-amber-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail (Commerce de détail)",
    slug: "lotus-pecas-retail",
    image: "/images/lotus-pecas-retail.webp",
    price: "499 000",
    period: "",
    description:
      "Logiciel de caisse Lotus Pecas Retail pour supermarchés, distributeurs, fleuristes et commerces de détail. Licence 3 ans, installation incluse.",
    badge: "Commerce",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Beauty (Coiffure & bien-être)",
    slug: "lotus-pecas-beauty",
    image: "/images/lotus-pecas-beauty.webp",
    price: "499 000",
    period: "",
    description:
      "Logiciel de caisse Lotus Pecas Beauty pour salons de coiffure, instituts de beauté, spas et bien-être. Licence 3 ans, installation incluse.",
    badge: "Beauté",
    badgeColor: "bg-pink-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Microsoft System Center 2025 Datacenter 2 Core",
    slug: "system-center-2025-datacenter",
    image: "/images/system-center-2025-datacenter.webp",
    price: "2 259 000",
    period: "",
    description:
      "Licence Microsoft System Center 2025 Datacenter pour 2 cœurs. Gestion unifiée des serveurs, cloud hybride, monitoring avancé.",
    badge: "Datacenter",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/microsoft-system-center",
    category: "microsoft-system-center",
  },
  {
    name: "Windows Server 2022 Essentials",
    slug: "windows-server-2022-essentials",
    image: "/images/windows-server-2022.svg",
    price: "429 000",
    period: "",
    description: "Licence Windows Server 2022 Essentials pour PME. Jusqu'à 25 utilisateurs et 50 appareils. Idéal pour les petites entreprises sans infrastructure complexe.",
    badge: "PME",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2022 Datacenter Core AddOn",
    slug: "windows-server-2022-datacenter-addon",
    image: "/images/windows-server-2022-datacenter.svg",
    price: "779 000",
    period: "",
    description: "Extension de licence Windows Server 2022 Datacenter Core AddOn. Ajoutez des cœurs supplémentaires à votre licence Datacenter existante.",
    badge: "AddOn",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2025 Datacenter 2 Core",
    slug: "windows-server-2025-datacenter",
    image: "/images/windows-server-2025.svg",
    price: "799 000",
    period: "",
    description: "Licence Windows Server 2025 Datacenter pour 2 cœurs physiques. Dernière version : virtualisation illimitée, Azure Arc, Hotpatch, cloud hybride.",
    badge: "2025",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Windows Server 2019 User CAL",
    slug: "windows-server-2019-user-cal",
    image: "/images/windows-server-2019.svg",
    price: "29 000",
    period: "",
    description: "Licence d'accès client utilisateur (User CAL) pour Windows Server 2019. Permet à un utilisateur d'accéder aux services serveur depuis n'importe quel appareil.",
    badge: "CAL",
    badgeColor: "bg-teal-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Microsoft Core CAL Suite Device 2019",
    slug: "core-cal-suite-device-2019",
    image: "/images/windows-server-2019.svg",
    price: "79 000",
    period: "",
    description: "Microsoft Core CAL Suite Device 2019 pour 1 appareil. Accès unifié : Windows Server, Exchange, SharePoint, Skype for Business.",
    badge: "Core CAL",
    badgeColor: "bg-amber-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Microsoft Enterprise Core CAL Suite Device 2019",
    slug: "enterprise-cal-suite-device-2019",
    image: "/images/enterprise-cal-suite-2019.webp",
    price: "159 000",
    period: "",
    description: "Microsoft Enterprise Core CAL Suite Device 2019 pour 1 appareil. Accès complet : Windows Server, Exchange, SharePoint, Skype for Business, System Center.",
    badge: "Enterprise",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/windows-server",
    category: "windows-server",
  },
  {
    name: "Lotus Pecas Alacarte Pizzeria",
    slug: "lotus-pecas-alacarte-pizzeria",
    image: "/images/lotus-pecas-alacarte-pizzeria.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Alacarte pour pizzerias. Gestion des commandes, tables, livraisons et encaissements. Licence 3 ans, installation incluse.",
    badge: "Pizzeria",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Onset Boulangerie & Confiserie",
    slug: "lotus-pecas-onset-boulangerie",
    image: "/images/lotus-pecas-onset-boulangerie.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Onset pour boulangeries et pâtisseries. Vente rapide, gestion stock farine et ingrédients. Licence 3 ans, installation incluse.",
    badge: "Boulangerie",
    badgeColor: "bg-yellow-700",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Onset Glacier",
    slug: "lotus-pecas-onset-glacier",
    image: "/images/lotus-pecas-onset-glacier.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Onset pour glaciers et salons de thé. Gestion des parfums, portions et encaissements rapides. Licence 3 ans, installation incluse.",
    badge: "Glacier",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Boucherie & Charcuterie",
    slug: "lotus-pecas-retail-boucherie",
    image: "/images/lotus-pecas-retail-boucherie.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour boucheries et charcuteries. Pesée intégrée, traçabilité viande, gestion des stocks. Licence 3 ans, installation incluse.",
    badge: "Boucherie",
    badgeColor: "bg-red-700",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Supermarché",
    slug: "lotus-pecas-retail-supermarche",
    image: "/images/lotus-pecas-retail-supermarche.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour supermarchés et grandes surfaces. Lecture code-barres, multi-caisses, fidélisation clients. Licence 3 ans, installation incluse.",
    badge: "Supermarché",
    badgeColor: "bg-green-700",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Distributeur",
    slug: "lotus-pecas-retail-distributeur",
    image: "/images/lotus-pecas-retail-distributeur.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour distributeurs et grossistes. Gestion de stock avancée, bons de commande, traçabilité. Licence 3 ans, installation incluse.",
    badge: "Distributeur",
    badgeColor: "bg-emerald-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Fleuriste",
    slug: "lotus-pecas-retail-fleuriste",
    image: "/images/lotus-pecas-retail-fleuriste.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour fleuristes. Gestion des bouquets, compositions florales, stock de fleurs et encaissements. Licence 3 ans, installation incluse.",
    badge: "Fleuriste",
    badgeColor: "bg-rose-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Beauty Coiffure",
    slug: "lotus-pecas-beauty-coiffure",
    image: "/images/lotus-pecas-beauty-coiffure.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Beauty pour salons de coiffure. Planning rendez-vous, fiches clients, gestion produits capillaires. Licence 3 ans, installation incluse.",
    badge: "Coiffure",
    badgeColor: "bg-fuchsia-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Beauty Spa & Bien-être",
    slug: "lotus-pecas-beauty-spa",
    image: "/images/lotus-pecas-beauty-spa.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Beauty pour spas et centres de bien-être. Gestion soins, massages, planning thérapeutes et fidélisation. Licence 3 ans, installation incluse.",
    badge: "Spa",
    badgeColor: "bg-violet-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Alacarte Bar à Chicha",
    slug: "lotus-pecas-alacarte-chicha",
    image: "/images/lotus-pecas-alacarte-chicha.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Alacarte pour bars à chicha et lounges. Gestion commandes, tables, stocks tabacs et boissons. Licence 3 ans, installation incluse.",
    badge: "Chicha",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Magasin de Meubles",
    slug: "lotus-pecas-retail-meubles",
    image: "/images/lotus-pecas-retail-meubles.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour magasins de meubles et décoration. Gestion articles volumineux, livraisons, devis et commandes. Licence 3 ans, installation incluse.",
    badge: "Meubles",
    badgeColor: "bg-yellow-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Retail Magasin de Vêtements",
    slug: "lotus-pecas-retail-vetements",
    image: "/images/lotus-pecas-retail-vetements.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Retail pour magasins de vêtements et prêt-à-porter. Gestion tailles, couleurs, collections et fidélité clients. Licence 3 ans, installation incluse.",
    badge: "Vêtements",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Onset Café",
    slug: "lotus-pecas-onset-cafe",
    image: "/images/lotus-pecas-onset-cafe.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Onset pour cafés et coffee shops. Gestion boissons, pâtisseries, formules et encaissements rapides. Licence 3 ans, installation incluse.",
    badge: "Café",
    badgeColor: "bg-amber-700",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Lotus Pecas Beauty Salon de Massage",
    slug: "lotus-pecas-beauty-massage",
    image: "/images/lotus-pecas-beauty-massage.webp",
    price: "499 000",
    period: "",
    description: "Logiciel de caisse Lotus Pecas Beauty pour salons de massage. Gestion prestations, planning masseurs, fidélisation et encaissements. Licence 3 ans, installation incluse.",
    badge: "Massage",
    badgeColor: "bg-pink-600",
    link: "/boutique-informatique/logiciel-de-caisse",
    category: "logiciel-de-caisse",
  },
  {
    name: "Microsoft Enterprise Core CAL Suite Device 2022",
    slug: "enterprise-cal-suite-device-2022",
    image: "/images/enterprise-cal-suite-2022.webp",
    price: "189 000",
    period: "",
    description: "Microsoft Enterprise Core CAL Suite Device 2022 pour 1 appareil. Accès complet : Windows Server, Exchange, SharePoint, Skype for Business, System Center.",
    badge: "CAL 2022",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/microsoft-system-center",
    category: "microsoft-system-center",
  },
  {
    name: "Microsoft Enterprise Core CAL Suite Device 2019",
    slug: "enterprise-cal-suite-device-2019-sc",
    image: "/images/enterprise-cal-suite-2019.webp",
    price: "159 000",
    period: "",
    description: "Microsoft Enterprise Core CAL Suite Device 2019 pour 1 appareil. Accès complet : Windows Server, Exchange, SharePoint, Skype for Business, System Center.",
    badge: "CAL 2019",
    badgeColor: "bg-teal-600",
    link: "/boutique-informatique/microsoft-system-center",
    category: "microsoft-system-center",
  },
  {
    name: "Microsoft Enterprise Core CAL Suite Device 2016",
    slug: "enterprise-cal-suite-device-2016",
    image: "/images/enterprise-cal-suite-2016.webp",
    price: "129 000",
    period: "",
    description: "Microsoft Enterprise Core CAL Suite Device 2016 pour 1 appareil. Accès unifié aux services serveurs Microsoft clés : Exchange, SharePoint, Skype for Business, System Center.",
    badge: "CAL 2016",
    badgeColor: "bg-gray-600",
    link: "/boutique-informatique/microsoft-system-center",
    category: "microsoft-system-center",
  },
];

const CATEGORIES = [
  {
    icon: ShoppingBag,
    slug: "windows-10",
    name: "Microsoft Windows 10",
    description: "Toutes les éditions Windows 10 : Pro dès 29 000 F, Enterprise, LTSC, Education, IoT.",
    examples: [
      "Windows 10 Pro dès 29 000 F",
      "Windows 10 Enterprise dès 79 000 F",
      "Windows 10 LTSC 2021 à 349 000 F",
      "Windows 10 IoT Enterprise",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: ShoppingBag,
    slug: "microsoft-office",
    name: "Microsoft Office",
    description: "Office 2021 et 2024 : licences perpétuelles Pro Plus, Mac et Home & Business.",
    examples: [
      "Office 2021 Pro Plus à 29 000 F",
      "Office 2024 Pro Plus à 59 000 F",
      "Office 2021 & 2024 pour Mac",
      "Office 2024 Home & Business",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: ShoppingBag,
    slug: "microsoft-365",
    name: "Microsoft 365 Business",
    description: "Abonnements Microsoft 365 : Basic, Standard et Premium avec Teams et OneDrive.",
    examples: [
      "Microsoft 365 Business Premium",
      "Microsoft 365 Business Basic",
      "Microsoft 365 Business Standard",
      "Teams, Outlook, OneDrive inclus",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: ShoppingBag,
    slug: "gestion-de-projet",
    name: "Gestion de projet",
    description: "Microsoft Project et Visio : planification, diagrammes et gestion de projets.",
    examples: [
      "Project 2019 Pro à 69 000 F",
      "Project 2024 Pro à 99 000 F",
      "Visio 2024 Pro à 99 000 F",
      "Diagrammes et planification",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: Server,
    slug: "windows-server",
    name: "Windows Server",
    description: "Windows Server 2019 & 2022 : Standard, Datacenter, RDS CALs pour entreprises.",
    examples: [
      "Windows Server Standard à 199 000 F",
      "RDS 50 CALs à 399 000 F",
      "Datacenter 24 cœurs à 1 699 000 F",
      "Virtualisation et cloud",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: ShoppingBag,
    slug: "logiciel-de-caisse",
    name: "Logiciel de caisse",
    description: "Lotus Pecas : logiciel de caisse pour restauration, commerce et beauté.",
    examples: [
      "Alacarte pour restaurants",
      "Onset pour restauration rapide",
      "Retail pour commerces",
      "Beauty pour salons",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: Shield,
    slug: "microsoft-system-center",
    name: "Microsoft System Center",
    description: "System Center 2025 : gestion des serveurs, monitoring et cloud hybride.",
    examples: [
      "System Center 2025 Datacenter",
      "Gestion unifiée des serveurs",
      "Monitoring avancé",
      "Cloud hybride Azure",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: Layers,
    slug: "autodesk",
    name: "Autodesk & Architecture",
    description: "AutoCAD, Maya, AEC Collection : licences Autodesk pour architecture et 3D.",
    examples: [
      "AutoCAD 1 an à 899 000 F",
      "Maya à 1 668 000 F",
      "AEC Collection à 1 099 000 F",
      "Architecture et ingénierie",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: Palette,
    slug: "multimedia",
    name: "Multimédia & Design",
    description: "CorelDRAW, SketchUp Pro : logiciels de design graphique et modélisation 3D.",
    examples: [
      "CorelDRAW Graphics Suite 365",
      "SketchUp Pro 2025/2026",
      "Design graphique professionnel",
      "Modélisation 3D",
    ],
    shopUrl: "https://licences.ci",
  },
  {
    icon: Shield,
    slug: "fortinet",
    name: "Fortinet Sécurité Réseau",
    description: "FortiGate : services de sécurité réseau, support FortiCare et licences Fortinet.",
    examples: [
      "FortiGate-50G Service RMA",
      "FortiGate-71F FortiConverter",
      "FortiCare Premium",
      "Sécurité réseau entreprise",
    ],
    shopUrl: "https://licences.ci",
  },
];

const BOUTIQUES = [
  {
    name: "Voomstore",
    url: "https://voomstore.ci",
    description: "Marketplace généraliste high-tech et bureautique",
    logo: "/images/logo-voomstore.png",
    phone: "+225 07 19 19 19 10",
  },
  {
    name: "Magasin Informatique",
    url: "https://magasininformatique.ci",
    description: "Ordinateurs, périphériques et composants",
    logo: "/images/logo-magasin-informatique.png",
    logoBg: true,
    phone: "+225 07 19 19 19 31",
  },
  {
    name: "Onduleurs",
    url: "https://onduleurs.ci",
    description: "Onduleurs, batteries et régulateurs de tension",
    logo: "/images/logo-onduleurs.png",
    phone: "+225 05 01 68 34 34",
  },
  {
    name: "Licences",
    url: "https://licences.ci",
    description: "Clés et licences logicielles authentiques",
    logo: "/images/logo-licences.png",
    phone: "+225 05 01 69 01 01",
  },
  {
    name: "Starlink CI",
    url: "https://www.starlinkci.ci",
    description: "Internet haut débit par satellite Starlink",
    logo: "/images/logo-starlink-ci.svg",
  },
  {
    name: "Entreprise Informatique",
    url: "https://www.entrepriseinformatique.ci",
    description: "Solutions IT pour les entreprises ivoiriennes",
    logo: "/images/logo-entreprise-informatique.svg",
  },
];

const FAQ = [
  {
    q: "Où se trouve votre boutique informatique à Abidjan ?",
    a: "Voomnet Technology est basé à Abidjan Cocody Angré. Nous disposons de plusieurs boutiques en ligne (voomstore.ci, magasininformatique.ci, onduleurs.ci, licences.ci) et nous livrons à Abidjan et dans toute la Côte d'Ivoire. Vous pouvez également passer commande par téléphone ou WhatsApp.",
  },
  {
    q: "Quelles marques informatiques vendez-vous à Abidjan ?",
    a: "Nous travaillons avec les grandes marques : HP, Dell, Lenovo, Asus, Cisco, Ubiquiti, APC, Eaton, Hikvision, Dahua, Synology, QNAP, Microsoft, et bien d'autres. Tout le matériel est neuf, authentique et garanti constructeur.",
  },
  {
    q: "Proposez-vous des devis pour les entreprises ?",
    a: "Oui, nous établissons des devis personnalisés gratuits pour les entreprises, administrations et organisations. Envoyez vos besoins par e-mail, WhatsApp ou via notre formulaire de contact. Réponse sous 48h ouvrées.",
  },
  {
    q: "Livrez-vous en dehors d'Abidjan ?",
    a: "Oui, nous livrons dans toute la Côte d'Ivoire : Bouaké, Yamoussoukro, San-Pédro, Korhogo, Man et toutes les autres villes. Les délais et frais de livraison dépendent de la destination et du volume.",
  },
  {
    q: "Installez-vous le matériel que vous vendez ?",
    a: "Oui, c'est notre force. Contrairement à un revendeur classique, nous sommes une ESN (Entreprise de Services du Numérique). Nous vendons, installons, configurons et maintenons votre matériel : serveurs, réseau, sécurité, téléphonie et bien plus.",
  },
  {
    q: "Comment payer dans votre boutique informatique ?",
    a: "Nous acceptons le virement bancaire, le chèque, le Mobile Money (Orange Money, Wave, MTN Money) et le paiement en espèces. Toutes les transactions sont facturées en francs CFA avec une facture conforme.",
  },
  {
    q: "Proposez-vous des contrats de maintenance pour le matériel ?",
    a: "Oui, nous proposons des contrats d'infogérance et de maintenance préventive et curative pour tout le matériel vendu : serveurs, réseau, postes de travail, onduleurs, vidéosurveillance. Support par téléphone, e-mail et intervention sur site.",
  },
  {
    q: "Peut-on acheter du matériel informatique en ligne en Côte d'Ivoire ?",
    a: "Oui, nos boutiques en ligne voomstore.ci et magasininformatique.ci sont accessibles 24h/24. Vous pouvez consulter le catalogue, comparer les produits et passer commande. Le paiement se fait en ligne ou à la livraison.",
  },
  {
    q: "Quel est le prix de Microsoft 365 à Abidjan ?",
    a: "Chez Voomnet Technology : Microsoft 365 Business Premium à 329 000 F CFA, Business Basic à 639 000 F CFA et Business Standard à 2 489 000 F CFA par utilisateur et par an. Licences officielles Microsoft avec Outlook, Teams, Word, Excel, PowerPoint, OneDrive et SharePoint. Activation immédiate et support technique inclus.",
  },
];

function ProductCard({ product }: { product: (typeof PRODUCTS)[number] }) {
  return (
    <Link
      to={`/boutique-informatique/${product.category}/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-square overflow-hidden bg-white p-6">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 z-10 rounded-lg px-3 py-1 text-xs font-bold text-white ${product.badgeColor}`}
          >
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-sm font-bold text-foreground leading-snug">
          {product.name}
        </h3>
        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-4 flex items-baseline gap-1">
          <span className="font-display text-2xl font-extrabold text-foreground">
            {product.price}
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            F CFA
          </span>
          {product.period && (
            <span className="text-xs text-muted-foreground">
              {product.period}
            </span>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <span className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform group-hover:-translate-y-0.5">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            Voir le produit
          </span>
        </div>
      </div>
    </Link>
  );
}

function BoutiqueInformatiquePage() {
  return (
    <main>
      {/* Hero e-commerce */}
      <section className="relative overflow-hidden bg-brand-navy pt-32 pb-10 text-secondary-foreground sm:pt-36 sm:pb-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-5 py-2 text-sm font-semibold text-green-300">
            <Truck className="h-4 w-4" aria-hidden="true" />
            Livraison gratuite à Abidjan
          </div>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Votre boutique informatique en ligne à Abidjan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            Achetez votre matériel IT professionnel : ordinateurs, serveurs,
            réseau, onduleurs, licences Microsoft 365. Prix en F CFA,
            livraison et installation par nos techniciens.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://voomstore.ci"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Visiter la boutique en ligne
            </a>
            <a
              href="https://wa.me/2250100949494?text=Bonjour%20Voomnet%2C%20je%20souhaite%20commander%20du%20mat%C3%A9riel%20informatique."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Commander par WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-border bg-card px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 text-xs font-medium text-muted-foreground sm:gap-10 sm:text-sm">
          <span className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
            Livraison Abidjan &amp; CI
          </span>
          <span className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            Produits garantis
          </span>
          <span className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" aria-hidden="true" />
            Mobile Money &amp; Virement
          </span>
          <span className="flex items-center gap-2">
            <Headset className="h-4 w-4 text-primary" aria-hidden="true" />
            Support technique inclus
          </span>
        </div>
      </section>

      {/* Barre catégories cliquable */}
      <nav className="border-b border-border bg-background px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/boutique-informatique/${cat.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-primary sm:text-sm"
            >
              <cat.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {cat.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Produits vedettes — Windows 10 */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Licences Windows
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Microsoft Windows 10
              </h2>
            </div>
            <Link
              to="/boutique-informatique/windows-10"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir toutes les licences Windows ({PRODUCTS.filter((p) => p.category === "windows-10").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "windows-10").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Microsoft Office */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Licences Office perpétuelles
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Microsoft Office
              </h2>
            </div>
            <Link
              to="/boutique-informatique/microsoft-office"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir toutes les licences Office ({PRODUCTS.filter((p) => p.category === "microsoft-office").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "microsoft-office").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Microsoft 365 */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Licences Microsoft 365
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Microsoft 365 Business
              </h2>
            </div>
            <Link
              to="/boutique-informatique/microsoft-365"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir toutes les formules ({PRODUCTS.filter((p) => p.category === "microsoft-365").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((p) => p.category === "microsoft-365").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Gestion de projet */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Gestion de projets
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Microsoft Project & Visio
              </h2>
            </div>
            <Link
              to="/boutique-informatique/gestion-de-projet"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir tous les produits ({PRODUCTS.filter((p) => p.category === "gestion-de-projet").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "gestion-de-projet").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Windows Server */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Licences Windows Server
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Windows Server
              </h2>
            </div>
            <Link
              to="/boutique-informatique/windows-server"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir toutes les licences Server ({PRODUCTS.filter((p) => p.category === "windows-server").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "windows-server").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Logiciel de caisse */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Logiciel de caisse
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Lotus Pecas
              </h2>
            </div>
            <Link
              to="/boutique-informatique/logiciel-de-caisse"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir tous les logiciels de caisse ({PRODUCTS.filter((p) => p.category === "logiciel-de-caisse").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "logiciel-de-caisse").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Microsoft System Center */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Administration serveur
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Microsoft System Center
              </h2>
            </div>
            <Link
              to="/boutique-informatique/microsoft-system-center"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir System Center ({PRODUCTS.filter((p) => p.category === "microsoft-system-center").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((p) => p.category === "microsoft-system-center").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Autodesk */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Architecture & 3D
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Autodesk & Architecture
              </h2>
            </div>
            <Link
              to="/boutique-informatique/autodesk"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir tous les produits Autodesk ({PRODUCTS.filter((p) => p.category === "autodesk").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "autodesk").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Multimédia */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Design & Multimédia
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Multimédia & Design
              </h2>
            </div>
            <Link
              to="/boutique-informatique/multimedia"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir les logiciels multimédia ({PRODUCTS.filter((p) => p.category === "multimedia").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((p) => p.category === "multimedia").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Produits vedettes — Fortinet */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Sécurité réseau
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Fortinet Sécurité Réseau
              </h2>
            </div>
            <Link
              to="/boutique-informatique/fortinet"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir les produits Fortinet ({PRODUCTS.filter((p) => p.category === "fortinet").length})
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {PRODUCTS.filter((p) => p.category === "fortinet").map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Rayons / Catégories */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Nos catégories
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                Catalogue logiciels & licences
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Demander un devis sur mesure
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/boutique-informatique/${cat.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <cat.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                    {cat.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
                <ul className="mt-3 flex-1 space-y-1">
                  {cat.examples.slice(0, 3).map((ex) => (
                    <li
                      key={ex}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2
                        className="h-3 w-3 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {ex}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                  Voir les produits
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nos boutiques en ligne */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              6 boutiques spécialisées
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              Nos boutiques en ligne
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BOUTIQUES.map((b) => (
              <a
                key={b.name}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  {b.logoBg ? (
                    <span className="flex items-center rounded-lg bg-brand-navy px-3 py-1.5">
                      <img
                        src={b.logo}
                        alt={`Logo ${b.name}`}
                        loading="lazy"
                        decoding="async"
                        className="h-8 w-auto object-contain"
                      />
                    </span>
                  ) : (
                    <img
                      src={b.logo}
                      alt={`Logo ${b.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-auto max-w-[120px] object-contain"
                    />
                  )}
                </div>
                <span className="mt-2 text-center text-xs font-semibold text-foreground group-hover:text-primary">
                  {b.name}
                </span>
                <span className="mt-0.5 text-center text-[10px] text-muted-foreground">
                  {b.description}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Comment commander — style e-commerce */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Commander en 4 étapes
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                icon: PhoneCall,
                title: "1. Contactez-nous",
                description: "WhatsApp, téléphone, e-mail ou formulaire en ligne.",
              },
              {
                icon: Package,
                title: "2. Devis gratuit",
                description: "Devis détaillé en F CFA sous 48h ouvrées.",
              },
              {
                icon: CreditCard,
                title: "3. Payez",
                description: "Virement, Mobile Money (Orange, Wave, MTN) ou chèque.",
              },
              {
                icon: Truck,
                title: "4. Livraison",
                description: "Livré et installé par nos techniciens à Abidjan.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-5 text-center shadow-sm"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Questions fréquentes
          </h2>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-border bg-card p-5 shadow-sm open:border-primary"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-foreground">
                  {item.q}
                  <Cpu
                    className="h-4 w-4 flex-shrink-0 text-primary transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-muted px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)",
            }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
              Équipez votre entreprise dès aujourd&#x27;hui
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              Devis gratuit sous 48h. Matériel garanti, livré et installé par
              nos techniciens à Abidjan et en Côte d&#x27;Ivoire.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Demander un devis
              </Link>
              <a
                href="https://wa.me/2250100949494?text=Bonjour%20Voomnet%20Technology%2C%20je%20souhaite%20commander%20du%20mat%C3%A9riel%20informatique."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> WhatsApp :
                +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks
        currentPath="/boutique-informatique"
        relatedPaths={[
          "/boutiques",
          "/infrastructure-reseaux",
          "/serveurs-systemes",
          "/logiciel-office-365",
        ]}
      />
    </main>
  );
}
