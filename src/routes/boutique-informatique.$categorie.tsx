import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Cpu,
  CreditCard,
  HardDrive,
  Headset,
  Laptop,
  Network,
  PhoneCall,
  Printer,
  Server,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Truck,
  Layers,
  Palette,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

const BASE_URL = "https://voomnettechnology.ci";

interface Product {
  name: string;
  slug: string;
  image: string;
  price: string;
  period: string;
  description: string;
  badge: string | null;
  badgeColor: string;
  link: string;
  category: string;
}

interface Category {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: string }>;
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroDescription: string;
  description: string;
  examples: string[];
  shopUrl: string;
  faq: { q: string; a: string }[];
}

const PRODUCTS: Product[] = [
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
    description: "Licence poste Microsoft Project 2021 Pro. Planification de projets, diagrammes de Gantt, gestion des ressources et suivi des tâches.",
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
    description: "Licence compte Microsoft Project 2021 Pro. Planification avancée, diagrammes de Gantt, rapports et gestion multi-projets.",
    badge: "Licence compte",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Microsoft Visio 2021 Professional (Licence poste)",
    slug: "visio-2021-pro-poste",
    image: "/images/microsoft-visio-2021.png",
    price: "99 000",
    period: "",
    description: "Licence poste Microsoft Visio 2021 Pro. Création de diagrammes, organigrammes, plans réseau et schémas techniques.",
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
    description: "Licence compte Microsoft Visio 2021 Pro. Diagrammes professionnels, organigrammes et schémas techniques avancés.",
    badge: "Licence compte",
    badgeColor: "bg-indigo-600",
    link: "/boutique-informatique/gestion-de-projet",
    category: "gestion-de-projet",
  },
  {
    name: "Autodesk AEC Collection — Licence Authentique",
    slug: "autodesk-aec-collection",
    image: "/images/autodesk-aec-collection.png",
    price: "1 099 000",
    period: "",
    description: "Collection Autodesk AEC : Revit, AutoCAD, Civil 3D, Navisworks et plus. Suite complète pour l'architecture, l'ingénierie et la construction.",
    badge: "Collection",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk Maya — Licence Authentique",
    slug: "autodesk-maya",
    image: "/images/autodesk-maya.png",
    price: "1 668 000",
    period: "",
    description: "Autodesk Maya pour la modélisation 3D, l'animation, les effets visuels et le rendu. Standard de l'industrie cinéma et jeux vidéo.",
    badge: "3D Pro",
    badgeColor: "bg-cyan-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk AutoCAD — Licence Authentique (1 an)",
    slug: "autocad-1an",
    image: "/images/autodesk-autocad.webp",
    price: "899 000",
    period: "/an",
    description: "Licence annuelle Autodesk AutoCAD. Conception 2D et 3D, dessin technique, plans d'architecture et d'ingénierie.",
    badge: "1 an",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "Autodesk AutoCAD — Licence Authentique (3 ans)",
    slug: "autocad-3ans",
    image: "/images/autodesk-autocad.webp",
    price: "1 499 000",
    period: "/3ans",
    description: "Licence 3 ans Autodesk AutoCAD. Conception 2D et 3D, dessin technique. Meilleur rapport qualité-prix pour les bureaux d'études.",
    badge: "3 ans",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/autodesk",
    category: "autodesk",
  },
  {
    name: "CorelDRAW Graphics Suite 365 Professional",
    slug: "coreldraw-graphics-suite-365",
    image: "/images/coreldraw-graphics-suite.png",
    price: "299 000",
    period: "",
    description: "Suite graphique CorelDRAW 365 : illustration vectorielle, mise en page, retouche photo et typographie. Alternative professionnelle à Adobe Illustrator.",
    badge: "Design",
    badgeColor: "bg-green-600",
    link: "/boutique-informatique/multimedia",
    category: "multimedia",
  },
  {
    name: "SketchUp Pro 2025",
    slug: "sketchup-pro-2025",
    image: "/images/sketchup-pro.png",
    price: "299 000",
    period: "",
    description: "SketchUp Pro 2025 pour la modélisation 3D architecturale, le design d'intérieur et l'aménagement paysager. Rendu, plans 2D et visualisation.",
    badge: "3D",
    badgeColor: "bg-blue-600",
    link: "/boutique-informatique/multimedia",
    category: "multimedia",
  },
  {
    name: "FortiGate-50G-SFP — Service RMA sécurisé",
    slug: "fortigate-50g-sfp-rma",
    image: "/images/fortigate-50g.webp",
    price: "59 000",
    period: "HT",
    description: "Service RMA sécurisé FortiGate-50G-SFP. Remplacement matériel garanti en cas de panne pour continuité de service réseau.",
    badge: "RMA",
    badgeColor: "bg-red-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-71F — FortiConverter Service",
    slug: "fortigate-71f-forticonverter",
    image: "/images/fortigate-71f-forticonverter.webp",
    price: "69 000",
    period: "HT",
    description: "Service FortiConverter pour FortiGate-71F. Conversion de configuration ponctuelle depuis un pare-feu tiers vers FortiOS.",
    badge: "Migration",
    badgeColor: "bg-orange-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-71F — Upgrade FortiCare Premium à Elite",
    slug: "fortigate-71f-upgrade-elite",
    image: "/images/fortigate-71f-upgrade.webp",
    price: "69 000",
    period: "HT",
    description: "Mise à niveau du support FortiCare Premium vers Elite pour FortiGate-71F. SLA amélioré et support prioritaire Fortinet.",
    badge: "Upgrade",
    badgeColor: "bg-purple-600",
    link: "/boutique-informatique/fortinet",
    category: "fortinet",
  },
  {
    name: "FortiGate-30G — Support FortiCare Premium",
    slug: "fortigate-30g-forticare-premium",
    image: "/images/fortigate-30g.webp",
    price: "109 000",
    period: "HT",
    description: "Support FortiCare Premium pour FortiGate-30G. Mises à jour firmware, support technique 24/7 et remplacement matériel avancé.",
    badge: "Support",
    badgeColor: "bg-blue-600",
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

const CATEGORIES: Category[] = [
  {
    icon: Laptop,
    slug: "ordinateurs",
    name: "Ordinateurs & PC portables",
    metaTitle: "Ordinateurs & PC Portables Abidjan - HP, Dell, Lenovo",
    metaDescription:
      "Achat PC portable et ordinateur de bureau à Abidjan : HP ProBook, Dell Latitude, Lenovo ThinkPad, stations de travail. Prix en F CFA, livraison Côte d'Ivoire.",
    heroTitle: "Ordinateurs & PC portables professionnels",
    heroDescription:
      "PC portables HP, Dell, Lenovo, Asus. Stations de travail, tout-en-un et mini PC pour les entreprises à Abidjan et en Côte d'Ivoire.",
    description:
      "PC portables HP, Dell, Lenovo, Asus. Stations de travail et tout-en-un.",
    examples: [
      "PC portable HP ProBook & EliteBook",
      "Dell Latitude & OptiPlex",
      "Lenovo ThinkPad & ThinkCentre",
      "Stations de travail CAO/DAO",
      "Mini PC et Thin Client",
    ],
    shopUrl: "https://magasininformatique.ci",
    faq: [
      {
        q: "Quel est le meilleur PC portable professionnel à Abidjan ?",
        a: "Les HP ProBook, Dell Latitude et Lenovo ThinkPad sont les références pour les entreprises. Nous proposons ces modèles neufs avec garantie constructeur, livrés et configurés à Abidjan.",
      },
      {
        q: "Quel prix pour un PC portable professionnel en Côte d'Ivoire ?",
        a: "Les prix varient selon les configurations : à partir de 350 000 F CFA pour un PC bureautique, et jusqu'à 2 500 000 F CFA pour une station de travail haut de gamme. Devis gratuit sur demande.",
      },
      {
        q: "Proposez-vous l'installation et la configuration des PC ?",
        a: "Oui, nos techniciens installent Windows, les logiciels métier, configurent le domaine Active Directory, la messagerie et les imprimantes réseau. Service inclus ou forfaitaire.",
      },
    ],
  },
  {
    icon: Server,
    slug: "serveurs",
    name: "Serveurs & stockage",
    metaTitle: "Serveurs Informatiques Abidjan - Dell, HPE, NAS Synology",
    metaDescription:
      "Vente serveurs Dell PowerEdge, HPE ProLiant, NAS Synology et QNAP à Abidjan. Installation, configuration et maintenance. Prix en F CFA.",
    heroTitle: "Serveurs & solutions de stockage",
    heroDescription:
      "Serveurs rack et tour Dell PowerEdge, HPE ProLiant. NAS Synology et QNAP. SSD et HDD entreprise pour vos infrastructures.",
    description:
      "Serveurs rack & tour, NAS Synology & QNAP, SSD & HDD entreprise.",
    examples: [
      "Serveurs Dell PowerEdge",
      "HPE ProLiant",
      "NAS Synology & QNAP",
      "Disques SSD et HDD entreprise",
      "Baies de stockage",
    ],
    shopUrl: "https://voomstore.ci",
    faq: [
      {
        q: "Quel serveur choisir pour une PME à Abidjan ?",
        a: "Pour une PME de 10 à 50 utilisateurs, un serveur Dell PowerEdge T150 ou HPE ProLiant ML30 convient parfaitement. Nous dimensionnons la configuration selon vos besoins : CPU, RAM, stockage RAID.",
      },
      {
        q: "Installez-vous les serveurs que vous vendez ?",
        a: "Oui, nous assurons l'installation complète : montage en baie, câblage, configuration Windows Server ou Linux, Active Directory, sauvegarde et monitoring. Contrat de maintenance disponible.",
      },
      {
        q: "Quel est le prix d'un NAS Synology à Abidjan ?",
        a: "Les NAS Synology commencent à partir de 250 000 F CFA (DS220+) jusqu'à plus de 3 000 000 F CFA pour les modèles rack entreprise. Disques vendus séparément. Devis sur demande.",
      },
    ],
  },
  {
    icon: Network,
    slug: "reseau",
    name: "Réseau & câblage",
    metaTitle: "Matériel Réseau Abidjan - Switches, Routeurs, Wi-Fi, Câblage",
    metaDescription:
      "Vente matériel réseau à Abidjan : switches Cisco, routeurs, Wi-Fi Ubiquiti, câbles Cat6, baies de brassage. Installation réseau entreprise Côte d'Ivoire.",
    heroTitle: "Réseau & câblage structuré",
    heroDescription:
      "Switches Cisco, HP Aruba, TP-Link. Routeurs, firewalls, points d'accès Wi-Fi Ubiquiti et Ruckus. Câbles Cat6/Cat6A et baies de brassage.",
    description:
      "Switches, routeurs, Wi-Fi, câbles Cat6/Cat6A, baies de brassage.",
    examples: [
      "Switches Cisco, HP Aruba, TP-Link",
      "Routeurs et firewalls",
      "Points d'accès Wi-Fi Ubiquiti, Ruckus",
      "Câbles réseau Cat6 et Cat6A",
      "Baies et panneaux de brassage",
    ],
    shopUrl: "https://voomstore.ci",
    faq: [
      {
        q: "Quel switch réseau pour une entreprise à Abidjan ?",
        a: "Cisco, HP Aruba et TP-Link sont les marques que nous recommandons. Pour une PME, un switch manageable 24 ou 48 ports PoE+ suffit. Nous assurons la configuration VLAN et QoS.",
      },
      {
        q: "Faites-vous le câblage réseau à Abidjan ?",
        a: "Oui, nous réalisons le câblage structuré Cat6 et Cat6A, l'installation de baies de brassage, le tirage de câbles et la certification des liens. Devis gratuit après visite technique.",
      },
      {
        q: "Quel est le prix d'un point d'accès Wi-Fi professionnel ?",
        a: "Les points d'accès Ubiquiti UniFi commencent à 90 000 F CFA. Les modèles Ruckus et Cisco Meraki, plus haut de gamme, vont de 250 000 à 800 000 F CFA selon les performances.",
      },
    ],
  },
  {
    icon: Shield,
    slug: "securite",
    name: "Sécurité & vidéosurveillance",
    metaTitle:
      "Vidéosurveillance & Sécurité Abidjan - Caméras Hikvision, NVR",
    metaDescription:
      "Vente caméras IP Hikvision, Dahua, NVR, contrôle d'accès et alarmes à Abidjan. Installation vidéosurveillance entreprise Côte d'Ivoire. Prix F CFA.",
    heroTitle: "Sécurité & vidéosurveillance",
    heroDescription:
      "Caméras IP Hikvision et Dahua, enregistreurs NVR, lecteurs biométriques, alarmes et détection incendie pour entreprises et résidences.",
    description:
      "Caméras IP Hikvision, NVR, contrôle d'accès, alarmes, détection incendie.",
    examples: [
      "Caméras IP Hikvision, Dahua",
      "Enregistreurs NVR 4 à 32 voies",
      "Lecteurs biométriques",
      "Alarmes et détecteurs",
      "Centrales incendie",
    ],
    shopUrl: "https://voomstore.ci",
    faq: [
      {
        q: "Quel est le prix d'un kit vidéosurveillance à Abidjan ?",
        a: "Un kit 4 caméras Hikvision avec NVR et disque dur démarre à 350 000 F CFA installation comprise. Les configurations 8 et 16 caméras sont disponibles sur devis.",
      },
      {
        q: "Installez-vous la vidéosurveillance en entreprise ?",
        a: "Oui, nous assurons l'étude, l'installation, la configuration et la maintenance des systèmes de vidéosurveillance. Accès à distance sur smartphone inclus.",
      },
      {
        q: "Proposez-vous le contrôle d'accès biométrique ?",
        a: "Oui, nous installons des lecteurs d'empreintes, de badges et de reconnaissance faciale pour le contrôle d'accès. Intégration avec votre système de gestion des accès.",
      },
    ],
  },
  {
    icon: HardDrive,
    slug: "onduleurs",
    name: "Onduleurs & énergie",
    metaTitle: "Onduleurs Abidjan - APC, Eaton, CyberPower | Prix F CFA",
    metaDescription:
      "Vente onduleurs APC, Eaton, CyberPower à Abidjan. UPS rack et tour, batteries de remplacement, régulateurs de tension. Livraison Côte d'Ivoire.",
    heroTitle: "Onduleurs & protection électrique",
    heroDescription:
      "Onduleurs APC, Eaton et CyberPower. UPS rack et tour, batteries de remplacement, régulateurs de tension et prises parafoudre.",
    description:
      "Onduleurs APC, Eaton, CyberPower. Batteries et régulateurs de tension.",
    examples: [
      "Onduleurs APC, Eaton, CyberPower",
      "UPS rack et tour",
      "Batteries de remplacement",
      "Régulateurs de tension",
      "Prises parafoudre",
    ],
    shopUrl: "https://onduleurs.ci",
    faq: [
      {
        q: "Quel onduleur choisir pour un serveur à Abidjan ?",
        a: "Pour un serveur, nous recommandons un onduleur en ligne (double conversion) APC Smart-UPS ou Eaton 5PX à partir de 1 kVA. Autonomie de 10 à 30 minutes selon la charge.",
      },
      {
        q: "Quel est le prix d'un onduleur à Abidjan ?",
        a: "Les onduleurs bureautiques démarrent à 45 000 F CFA (APC BX600). Les modèles serveur commencent à 350 000 F CFA. Les onduleurs rack datacenter vont de 800 000 à plus de 5 000 000 F CFA.",
      },
      {
        q: "Remplacez-vous les batteries d'onduleur ?",
        a: "Oui, nous vendons et installons les batteries de remplacement pour toutes les marques d'onduleurs. Diagnostic gratuit pour vérifier l'état de votre onduleur.",
      },
    ],
  },
  {
    icon: Printer,
    slug: "imprimantes",
    name: "Imprimantes & périphériques",
    metaTitle:
      "Imprimantes Professionnelles Abidjan - HP, Brother, Canon",
    metaDescription:
      "Vente imprimantes laser HP, multifonctions Brother et Canon à Abidjan. Scanners, vidéoprojecteurs, écrans. Livraison et installation Côte d'Ivoire.",
    heroTitle: "Imprimantes & périphériques",
    heroDescription:
      "Imprimantes laser HP LaserJet et OfficeJet, multifonctions Brother et Canon, scanners professionnels, vidéoprojecteurs et écrans.",
    description:
      "Imprimantes laser, multifonctions, scanners, vidéoprojecteurs, écrans.",
    examples: [
      "Imprimantes HP LaserJet & OfficeJet",
      "Multifonctions Brother, Canon",
      "Scanners professionnels",
      "Vidéoprojecteurs Epson, BenQ",
      "Écrans et claviers",
    ],
    shopUrl: "https://magasininformatique.ci",
    faq: [
      {
        q: "Quelle imprimante professionnelle choisir à Abidjan ?",
        a: "Pour un bureau, nous recommandons une imprimante laser HP LaserJet ou une multifonction Brother. Pour un volume élevé, les modèles A3 et les copieurs sont disponibles sur devis.",
      },
      {
        q: "Proposez-vous des contrats de maintenance pour imprimantes ?",
        a: "Oui, nous proposons des contrats coût/page incluant toners, maintenance et dépannage. Idéal pour maîtriser vos coûts d'impression.",
      },
      {
        q: "Vendez-vous des vidéoprojecteurs à Abidjan ?",
        a: "Oui, nous vendons des vidéoprojecteurs Epson, BenQ et Optoma pour salles de réunion et de formation. Installation plafond et câblage HDMI inclus sur demande.",
      },
    ],
  },
  {
    icon: Cpu,
    slug: "logiciels",
    name: "Logiciels & licences",
    metaTitle:
      "Windows 10 Pro Abidjan dès 29 000 F CFA - Microsoft 365 & Licences",
    metaDescription:
      "Achat Windows 10 Pro à Abidjan dès 29 000 F CFA, pack USB + licence à 49 000 F CFA. Microsoft 365 Business. Licences officielles, activation immédiate.",
    heroTitle: "Logiciels & licences Microsoft",
    heroDescription:
      "Windows 10 Pro dès 29 000 F CFA, Microsoft Office 2021 dès 29 000 F CFA, Office 2024 dès 59 000 F CFA, Microsoft 365 Business. Licences perpétuelles et abonnements officiels Microsoft.",
    description:
      "Windows 10 Pro, Microsoft 365, licences serveur et bureautique. Clés officielles.",
    examples: [
      "Windows 10 Pro 32/64 bits dès 29 000 F",
      "Microsoft 365 Business",
      "Pack USB + licence Windows",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Windows 10 Pro à Abidjan ?",
        a: "Chez Voomnet Technology, la licence Windows 10 Professionnel (Pro) 32/64 bits est à 29 000 F CFA. Le pack complet avec clé USB bootable d'installation est à 49 000 F CFA. Licences officielles Microsoft, activation immédiate.",
      },
      {
        q: "Quelle différence entre la licence seule et le pack USB Windows 10 ?",
        a: "La licence seule (29 000 F CFA) est une clé d'activation que vous installez sur un PC déjà équipé de Windows. Le pack USB (49 000 F CFA) inclut une clé USB bootable prête à installer Windows 10 Pro + la clé de licence. Idéal pour une installation fraîche.",
      },
      {
        q: "Quel est le prix de Microsoft 365 à Abidjan ?",
        a: "Microsoft 365 Business Premium à 329 000 F CFA, Business Basic à 639 000 F CFA et Business Standard à 2 489 000 F CFA par utilisateur et par an. Activation immédiate et support technique inclus.",
      },
      {
        q: "Les licences sont-elles officielles et garanties ?",
        a: "Oui, toutes nos licences sont officielles Microsoft, neuves et authentiques. Activation immédiate via le compte Microsoft de votre entreprise. Support technique inclus pour l'installation.",
      },
    ],
  },
  {
    icon: ShoppingBag,
    slug: "windows-10",
    name: "Microsoft Windows 10",
    metaTitle:
      "Licence Windows 10 Pro Abidjan dès 29 000 F CFA - Enterprise, LTSC",
    metaDescription:
      "Achat licence Windows 10 Pro à Abidjan dès 29 000 F CFA. Windows 10 Enterprise, LTSC, Education, IoT. Clés officielles Microsoft, activation immédiate. Livraison Côte d'Ivoire.",
    heroTitle: "Licences Microsoft Windows 10",
    heroDescription:
      "Windows 10 Pro dès 29 000 F CFA, Enterprise à 79 000, LTSC 2021 à 349 000. Licences officielles Microsoft pour entreprises, administrations et établissements scolaires.",
    description:
      "Toutes les éditions Windows 10 : Pro, Enterprise, LTSC, Education, IoT.",
    examples: [
      "Windows 10 Pro 32/64 bits dès 29 000 F",
      "Pack USB + licence à 49 000 F",
      "Windows 10 Enterprise dès 79 000 F",
      "Windows 10 LTSC 2021 à 349 000 F",
      "Windows 10 IoT Enterprise",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Windows 10 Pro à Abidjan ?",
        a: "Chez Voomnet Technology, la licence Windows 10 Professionnel (Pro) 32/64 bits est à 29 000 F CFA. Le pack complet avec clé USB bootable d'installation est à 49 000 F CFA. Licences officielles Microsoft, activation immédiate.",
      },
      {
        q: "Quelle différence entre Windows 10 Pro et Enterprise ?",
        a: "Windows 10 Pro (29 000 F CFA) convient aux PME avec BitLocker, Bureau à distance et jonction domaine. Windows 10 Enterprise (79 000 F CFA) ajoute Windows Defender ATP, AppLocker et la gestion avancée des appareils pour les grandes organisations.",
      },
      {
        q: "Qu'est-ce que Windows 10 LTSC et pour qui ?",
        a: "LTSC (Long-Term Servicing Channel) est une édition ultra-stable sans mises à jour de fonctionnalités, avec 5 à 10 ans de support. Idéale pour les postes critiques, bornes, kiosques et environnements industriels.",
      },
    ],
  },
  {
    icon: ShoppingBag,
    slug: "microsoft-office",
    name: "Microsoft Office",
    metaTitle:
      "Microsoft Office Abidjan - Office 2021 & 2024 Pro Plus | Prix F CFA",
    metaDescription:
      "Achat licence Microsoft Office à Abidjan : Office 2021 Pro Plus à 29 000 F CFA, Office 2024 Pro Plus à 59 000 F CFA. Versions Windows et Mac. Licences perpétuelles officielles.",
    heroTitle: "Licences Microsoft Office perpétuelles",
    heroDescription:
      "Office 2021 Pro Plus à 29 000 F CFA, Office 2024 Pro Plus à 59 000 F CFA. Licences perpétuelles Word, Excel, PowerPoint, Outlook. Versions Windows et Mac disponibles.",
    description:
      "Microsoft Office 2021 et 2024 : licences perpétuelles Windows et Mac.",
    examples: [
      "Office 2021 Pro Plus à 29 000 F",
      "Office 2024 Pro Plus à 59 000 F",
      "Office 2021 LTSC Mac à 39 000 F",
      "Office 2024 Home & Business à 259 000 F",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Microsoft Office à Abidjan ?",
        a: "Microsoft Office 2021 Professional Plus est à 29 000 F CFA et Office 2024 Professional Plus à 59 000 F CFA. Ce sont des licences perpétuelles (achat unique, pas d'abonnement). Clé envoyée par e-mail, activation immédiate.",
      },
      {
        q: "Quelle différence entre Office 2021 et Office 2024 ?",
        a: "Office 2024 est la dernière version avec des fonctionnalités améliorées, une meilleure intégration IA et des performances optimisées. Office 2021 reste un excellent choix à moindre coût. Les deux sont des licences perpétuelles.",
      },
      {
        q: "Avez-vous des licences Office pour Mac ?",
        a: "Oui, nous proposons Office 2021 LTSC Standard pour Mac à 39 000 F CFA, Office 2021 Home & Student Mac à 129 000 F CFA et Office 2024 LTSC Standard pour Mac à 59 000 F CFA.",
      },
    ],
  },
  {
    icon: ShoppingBag,
    slug: "microsoft-365",
    name: "Microsoft 365 Business",
    metaTitle:
      "Microsoft 365 Abidjan - Business Basic, Standard & Premium | Prix",
    metaDescription:
      "Abonnement Microsoft 365 Business à Abidjan : Basic, Standard et Premium. Teams, Outlook, Word, Excel, OneDrive. Prix en F CFA, activation immédiate.",
    heroTitle: "Abonnements Microsoft 365 Business",
    heroDescription:
      "Microsoft 365 Business Premium à 329 000 F CFA/an, Basic à 639 000 F CFA/an, Standard à 2 489 000 F CFA/an par utilisateur. Teams, Outlook, Word, Excel, OneDrive inclus.",
    description:
      "Microsoft 365 Business : abonnements annuels avec Teams, Outlook, OneDrive.",
    examples: [
      "Microsoft 365 Business Premium",
      "Microsoft 365 Business Basic",
      "Microsoft 365 Business Standard",
      "Teams, Outlook, OneDrive inclus",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Microsoft 365 à Abidjan ?",
        a: "Microsoft 365 Business Premium à 329 000 F CFA, Business Basic à 639 000 F CFA et Business Standard à 2 489 000 F CFA par utilisateur et par an. Activation immédiate et support technique inclus.",
      },
      {
        q: "Quelle formule Microsoft 365 choisir ?",
        a: "Business Basic pour Teams et les apps en ligne. Business Standard pour les apps Office bureau + Teams. Business Premium ajoute la sécurité avancée et la gestion des appareils. Contactez-nous pour un conseil personnalisé.",
      },
      {
        q: "Microsoft 365 inclut-il Teams ?",
        a: "Oui, toutes les formules Microsoft 365 Business incluent Microsoft Teams pour la visioconférence, le chat et la collaboration. OneDrive 1 To et SharePoint sont aussi inclus.",
      },
    ],
  },
  {
    icon: ShoppingBag,
    slug: "gestion-de-projet",
    name: "Gestion de projet",
    metaTitle: "Microsoft Project & Visio Abidjan - Licence Pro | Prix F CFA",
    metaDescription:
      "Achat Microsoft Project et Visio à Abidjan : Project 2021 poste à 99 000 F CFA, Project 2024 compte à 399 000 F CFA. Licences officielles.",
    heroTitle: "Microsoft Project & Visio",
    heroDescription:
      "Microsoft Project et Visio 2021 licence poste à 99 000 F CFA, licence compte à 299 000 F CFA. Project et Visio 2024 licence compte à 399 000 F CFA. Licences officielles.",
    description:
      "Microsoft Project et Visio : planification, diagrammes et gestion de projets.",
    examples: [
      "Project 2019 Pro à 69 000 F",
      "Project 2024 Pro à 99 000 F",
      "Visio 2024 Pro à 99 000 F",
      "Diagrammes et planification",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Microsoft Project à Abidjan ?",
        a: "Microsoft Project Professionnel 2019 est à 69 000 F CFA et Project 2024 à 99 000 F CFA. Ce sont des licences perpétuelles (achat unique). Clé envoyée par e-mail, activation immédiate.",
      },
      {
        q: "Quelle différence entre Microsoft Project et Visio ?",
        a: "Microsoft Project est dédié à la planification de projets : diagrammes de Gantt, gestion des ressources, suivi des tâches. Visio est un outil de création de diagrammes : organigrammes, plans réseau, schémas techniques, flux de processus.",
      },
      {
        q: "Microsoft Visio 2024 ou Visio 2019 ?",
        a: "Visio 2024 est la dernière version avec des modèles modernisés et la collaboration en temps réel. Visio 2019 reste un excellent choix à moindre coût. Les deux sont des licences perpétuelles.",
      },
    ],
  },
  {
    icon: Server,
    slug: "windows-server",
    name: "Windows Server",
    metaTitle: "Windows Server Abidjan - Standard 2019 & 2022, Datacenter, RDS CALs",
    metaDescription:
      "Achat licence Windows Server à Abidjan : Standard 2019 & 2022 à 199 000 F CFA, RDS 50 CALs à 399 000 F CFA, Datacenter à 1 699 000 F CFA. Clés officielles Microsoft.",
    heroTitle: "Licences Windows Server",
    heroDescription:
      "Windows Server Standard 2019 & 2022 à 199 000 F CFA, RDS 50 CALs à 399 000 F CFA, Datacenter 24 cores à 1 699 000 F CFA. Clés officielles Microsoft, activation immédiate.",
    description:
      "Windows Server 2019 & 2022 : Standard, Datacenter, RDS CALs pour entreprises.",
    examples: [
      "Windows Server Standard à 199 000 F",
      "RDS 50 CALs à 399 000 F",
      "Datacenter 24 cœurs à 1 699 000 F",
      "Virtualisation et cloud",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quel est le prix de Windows Server à Abidjan ?",
        a: "Windows Server Standard 2019 et 2022 sont à 199 000 F CFA. Les packs RDS 50 CALs (User ou Device) sont à 399 000 F CFA. Windows Server 2022 Datacenter 24 cores est à 1 699 000 F CFA. Clés officielles Microsoft, activation immédiate.",
      },
      {
        q: "Quelle différence entre Windows Server Standard et Datacenter ?",
        a: "Windows Server Standard permet la virtualisation de 2 machines virtuelles. Datacenter offre une virtualisation illimitée, Azure Arc, Storage Spaces Direct et Secured-core. Datacenter est recommandé pour les environnements fortement virtualisés.",
      },
      {
        q: "À quoi servent les RDS CALs Windows Server ?",
        a: "Les Remote Desktop Services CALs permettent aux utilisateurs ou appareils d'accéder aux bureaux à distance et applications RemoteApp hébergées sur Windows Server. User CALs pour les utilisateurs nomades, Device CALs pour les postes partagés.",
      },
    ],
  },
  {
    icon: ShoppingBag,
    slug: "logiciel-de-caisse",
    name: "Logiciel de caisse",
    metaTitle: "Logiciel de Caisse Abidjan - Lotus Pecas | Restauration, Commerce, Beauté",
    metaDescription:
      "Logiciel de caisse Lotus Pecas à Abidjan : Alacarte, Onset, Retail, Beauty à 499 000 F CFA. Licence 3 ans, installation et formation incluses.",
    heroTitle: "Logiciel de caisse Lotus Pecas",
    heroDescription:
      "Lotus Pecas Alacarte, Onset, Retail et Beauty à 499 000 F CFA. Licence 3 ans avec installation, activation, configuration et formation incluses.",
    description:
      "Lotus Pecas : logiciel de caisse pour restauration, commerce et beauté.",
    examples: [
      "Alacarte pour restaurants",
      "Onset pour restauration rapide",
      "Retail pour commerces",
      "Beauty pour salons",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "Quelles sont les gammes du logiciel Lotus Pecas ?",
        a: "Lotus Pecas propose 4 gammes : Alacarte pour la restauration classique, Onset pour la restauration rapide et boulangeries, Retail pour les commerces de détail et supermarchés, Beauty pour les salons de coiffure et instituts de beauté.",
      },
      {
        q: "Que comprend la licence Lotus Pecas à 499 000 F CFA ?",
        a: "La licence Lotus Pecas à 499 000 F CFA inclut : le logiciel pour 3 ans, l'installation complète, l'activation, la configuration du système (articles, prix, taxes) et une formation pour votre équipe. Support technique inclus.",
      },
      {
        q: "Le logiciel de caisse Lotus Pecas est-il adapté à mon commerce ?",
        a: "Lotus Pecas couvre la majorité des commerces : restaurants, cafés, boulangeries, glaciers, supermarchés, boutiques de vêtements, fleuristes, salons de coiffure, instituts de beauté et spas. Contactez-nous pour un conseil personnalisé.",
      },
    ],
  },
  {
    icon: Shield,
    slug: "microsoft-system-center",
    name: "Microsoft System Center",
    metaTitle: "Microsoft System Center 2025 Abidjan - Datacenter | Licence officielle",
    metaDescription:
      "Achat Microsoft System Center 2025 Datacenter à Abidjan à 2 259 000 F CFA. Gestion unifiée des serveurs, monitoring, cloud hybride Azure. Licence officielle 2 cœurs.",
    heroTitle: "Microsoft System Center 2025",
    heroDescription:
      "System Center 2025 Datacenter 2 Core à 2 259 000 F CFA. Gestion unifiée des serveurs physiques et virtuels, monitoring avancé, cloud hybride Azure Arc.",
    description:
      "System Center 2025 : gestion des serveurs, monitoring et cloud hybride.",
    examples: [
      "System Center 2025 Datacenter",
      "Gestion unifiée des serveurs",
      "Monitoring avancé",
      "Cloud hybride Azure",
    ],
    shopUrl: "https://licences.ci",
    faq: [
      {
        q: "À quoi sert Microsoft System Center ?",
        a: "Microsoft System Center est une suite de gestion d'infrastructure IT : monitoring des serveurs (SCOM), déploiement et mises à jour (SCCM), sauvegarde (DPM), automatisation (Orchestrator) et gestion des machines virtuelles (VMM). Idéal pour les datacenters.",
      },
      {
        q: "Quel est le prix de System Center 2025 à Abidjan ?",
        a: "Microsoft System Center 2025 Datacenter est à 2 259 000 F CFA pour une licence 2 cœurs. C'est une licence perpétuelle officielle Microsoft. Contactez-nous pour le dimensionnement selon le nombre de cœurs de vos serveurs.",
      },
      {
        q: "System Center 2025 est-il compatible avec Azure ?",
        a: "Oui, System Center 2025 s'intègre nativement avec Azure Arc pour la gestion hybride cloud. Vous pouvez gérer vos serveurs on-premise et cloud depuis une console unifiée.",
      },
    ],
  },
  {
    icon: Layers,
    slug: "autodesk",
    name: "Autodesk & Architecture",
    metaTitle: "Autodesk AutoCAD, Maya, AEC Collection Abidjan | Licence authentique",
    metaDescription:
      "Achat licences Autodesk à Abidjan : AutoCAD 1 an à 899 000 F CFA, AEC Collection à 1 099 000 F CFA, Maya à 1 668 000 F CFA. Licences authentiques Côte d'Ivoire.",
    heroTitle: "Licences Autodesk — Architecture & 3D",
    heroDescription:
      "AutoCAD 1 an à 899 000 F CFA, 3 ans à 1 499 000 F CFA. AEC Collection à 1 099 000 F CFA. Maya à 1 668 000 F CFA. Licences authentiques, activation immédiate.",
    description:
      "AutoCAD, Revit, Maya, AEC Collection : licences authentiques pour architecture, ingénierie et 3D.",
    examples: [
      "AutoCAD 1 an à 899 000 F",
      "AutoCAD 3 ans à 1 499 000 F",
      "AEC Collection à 1 099 000 F",
      "Maya à 1 668 000 F",
    ],
    shopUrl: "",
    faq: [
      {
        q: "Quel est le prix d'AutoCAD à Abidjan ?",
        a: "Autodesk AutoCAD est à 899 000 F CFA pour 1 an et 1 499 000 F CFA pour 3 ans. Ce sont des licences authentiques Autodesk avec mises à jour et support technique inclus.",
      },
      {
        q: "Que contient la collection Autodesk AEC ?",
        a: "La collection AEC (Architecture, Engineering & Construction) inclut Revit, AutoCAD, Civil 3D, Navisworks, InfraWorks et plus. Idéale pour les bureaux d'architecture et d'ingénierie à Abidjan.",
      },
      {
        q: "Autodesk Maya est-il disponible en Côte d'Ivoire ?",
        a: "Oui, nous proposons Autodesk Maya à 1 668 000 F CFA. Standard de l'industrie pour la modélisation 3D, l'animation et les effets visuels. Licence authentique avec activation immédiate.",
      },
    ],
  },
  {
    icon: Palette,
    slug: "multimedia",
    name: "Multimédia & Design",
    metaTitle: "CorelDRAW & SketchUp Pro Abidjan | Logiciels design & 3D",
    metaDescription:
      "Achat CorelDRAW Graphics Suite 365 et SketchUp Pro 2025 à Abidjan à 299 000 F CFA. Logiciels de design graphique et modélisation 3D. Licences officielles.",
    heroTitle: "Logiciels Multimédia & Design",
    heroDescription:
      "CorelDRAW Graphics Suite 365 à 299 000 F CFA et SketchUp Pro 2025 à 299 000 F CFA. Design graphique, illustration vectorielle et modélisation 3D architecturale.",
    description:
      "CorelDRAW et SketchUp Pro : design graphique, illustration et modélisation 3D.",
    examples: [
      "CorelDRAW Graphics Suite 365",
      "SketchUp Pro 2025",
      "Design graphique",
      "Modélisation 3D",
    ],
    shopUrl: "",
    faq: [
      {
        q: "Quel logiciel de design graphique choisir à Abidjan ?",
        a: "CorelDRAW Graphics Suite 365 à 299 000 F CFA est une alternative professionnelle à Adobe Illustrator. Il inclut l'illustration vectorielle, la mise en page, la retouche photo et la typographie avancée.",
      },
      {
        q: "SketchUp Pro est-il adapté pour l'architecture ?",
        a: "Oui, SketchUp Pro 2025 à 299 000 F CFA est idéal pour la modélisation 3D architecturale, le design d'intérieur et l'aménagement paysager. Il génère des plans 2D et des rendus 3D professionnels.",
      },
      {
        q: "Proposez-vous des logiciels Adobe à Abidjan ?",
        a: "Nous proposons actuellement CorelDRAW et SketchUp comme alternatives professionnelles. Contactez-nous pour vos besoins spécifiques en logiciels de création et design.",
      },
    ],
  },
  {
    icon: Shield,
    slug: "fortinet",
    name: "Fortinet Sécurité Réseau",
    metaTitle: "Fortinet FortiGate Abidjan | Pare-feu, Support & Services Côte d'Ivoire",
    metaDescription:
      "Achat services Fortinet FortiGate à Abidjan : FortiGate-30G, 50G-SFP, 71F. Support FortiCare, RMA, FortiConverter. Prix HT en F CFA.",
    heroTitle: "Fortinet — Services & Support FortiGate",
    heroDescription:
      "FortiGate-50G-SFP RMA à 59 000 F CFA HT, FortiGate-71F services à 69 000 F CFA HT, FortiGate-30G FortiCare Premium à 109 000 F CFA HT. Services et support réseau Fortinet.",
    description:
      "Services Fortinet : RMA, FortiConverter, upgrade FortiCare et support premium.",
    examples: [
      "FortiGate-50G-SFP RMA",
      "FortiGate-71F FortiConverter",
      "FortiGate-71F Upgrade Elite",
      "FortiGate-30G FortiCare Premium",
    ],
    shopUrl: "",
    faq: [
      {
        q: "Quels services Fortinet proposez-vous à Abidjan ?",
        a: "Nous proposons les services FortiGate : RMA sécurisé (remplacement matériel), FortiConverter (migration de configuration), upgrade FortiCare Premium vers Elite et support FortiCare Premium avec mises à jour et support 24/7.",
      },
      {
        q: "Quel est le prix du support FortiCare à Abidjan ?",
        a: "Le support FortiCare Premium pour FortiGate-30G est à 109 000 F CFA HT. L'upgrade de FortiCare Premium à Elite pour FortiGate-71F est à 69 000 F CFA HT. Contactez-nous pour un devis adapté à votre équipement.",
      },
      {
        q: "FortiConverter permet-il de migrer depuis un autre pare-feu ?",
        a: "Oui, le service FortiConverter pour FortiGate-71F à 69 000 F CFA HT convertit automatiquement la configuration de votre ancien pare-feu (Cisco, Palo Alto, Check Point, etc.) vers FortiOS. Migration simplifiée et sans interruption.",
      },
    ],
  },
];

function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

function getProductsForCategory(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.category === slug);
}

export const Route = createFileRoute("/boutique-informatique/$categorie")({
  head: ({ params }) => {
    const cat = findCategory(params.categorie);
    if (!cat)
      return {
        meta: [{ title: "Catégorie introuvable" }],
      };
    return {
      meta: [
        { title: cat.metaTitle },
        { name: "description", content: cat.metaDescription },
        { property: "og:title", content: cat.metaTitle },
        { property: "og:description", content: cat.metaDescription },
        { property: "og:type", content: "website" },
        {
          property: "og:url",
          content: `${BASE_URL}/boutique-informatique/${cat.slug}`,
        },
        {
          property: "og:image",
          content: `${BASE_URL}/images/hero-datacenter.jpg`,
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        {
          rel: "canonical",
          href: `${BASE_URL}/boutique-informatique/${cat.slug}`,
        },
      ],
      scripts:
        cat.faq.length > 0
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: cat.faq.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              },
            ]
          : [],
    };
  },
  component: CategoriePage,
});

function CategoriePage() {
  const { categorie } = Route.useParams();
  const cat = findCategory(categorie);

  if (!cat) {
    throw notFound();
  }

  const products = getProductsForCategory(categorie);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== categorie);

  return (
    <main>
      {/* Hero */}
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
          <Link
            to="/boutique-informatique"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Retour à la boutique
          </Link>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {cat.heroTitle}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            {cat.heroDescription}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={cat.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Voir le catalogue complet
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

      {/* Products grid */}
      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {products.length > 0 ? `${products.length} produit${products.length > 1 ? "s" : ""}` : "Catalogue"}
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                {cat.name}
              </h2>
            </div>
            <a
              href={cat.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Voir tout sur {new URL(cat.shopUrl).hostname}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <Link
                  key={product.name}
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
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.examples.map((ex) => (
                <article
                  key={ex}
                  className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <cat.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {ex}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-display text-lg font-extrabold text-primary">
                        Sur devis
                      </span>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <a
                        href={`https://wa.me/2250100949494?text=Bonjour%20Voomnet%2C%20je%20souhaite%20un%20devis%20pour%20${encodeURIComponent(ex)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                      >
                        <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                        Demander un devis
                      </a>
                      <a
                        href={cat.shopUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center rounded-xl border border-border px-3 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Marques & garantie */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Pourquoi acheter chez Voomnet ?
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BadgeCheck, title: "Produits authentiques", desc: "Matériel neuf, garanti constructeur. Pas de contrefaçon." },
              { icon: Truck, title: "Livraison & installation", desc: "Livré et installé par nos techniciens certifiés à Abidjan." },
              { icon: Headset, title: "Support technique", desc: "Assistance téléphonique, e-mail et intervention sur site." },
              { icon: CreditCard, title: "Paiement flexible", desc: "Virement, Mobile Money, chèque. Facturation en F CFA." },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-5 text-center shadow-sm"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {cat.faq.length > 0 && (
        <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-10 text-center font-display text-2xl font-extrabold text-foreground sm:text-3xl">
              Questions fréquentes
            </h2>
            <div className="space-y-3">
              {cat.faq.map((item) => (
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
      )}

      {/* Other categories */}
      <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            Autres rayons
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                to={`/boutique-informatique/${c.slug}`}
                className="group flex flex-col items-center rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-center text-xs font-semibold text-foreground group-hover:text-primary">
                  {c.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background px-4 pb-16 sm:px-6 lg:px-8">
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
              Besoin d&#x27;un devis personnalisé ?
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
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                WhatsApp : +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks
        currentPath={`/boutique-informatique/${categorie}`}
        relatedPaths={[
          "/boutique-informatique",
          "/boutiques",
          "/logiciel-office-365",
          "/infrastructure-reseaux",
        ]}
      />
    </main>
  );
}
