import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Headset,
  MessageCircle,
  PhoneCall,
  Shield,
  ShoppingBag,
  ShoppingCart,
  Truck,
} from "lucide-react";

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
  category: string;
  features: string[];
  metaTitle: string;
  metaDescription: string;
}

const CATEGORIES: { slug: string; name: string }[] = [
  { slug: "windows-10", name: "Microsoft Windows 10" },
  { slug: "microsoft-office", name: "Microsoft Office" },
  { slug: "microsoft-365", name: "Microsoft 365 Business" },
  { slug: "gestion-de-projet", name: "Gestion de projet" },
  { slug: "windows-server", name: "Windows Server" },
  { slug: "logiciel-de-caisse", name: "Logiciel de caisse" },
  { slug: "microsoft-system-center", name: "Microsoft System Center" },
  { slug: "autodesk", name: "Autodesk & Architecture" },
  { slug: "multimedia", name: "Multimédia & Design" },
  { slug: "fortinet", name: "Fortinet Sécurité Réseau" },
];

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
    category: "windows-10",
    features: [
      "Licence officielle 32/64 bits",
      "BitLocker chiffrement des données",
      "Bureau à distance (Remote Desktop)",
      "Hyper-V virtualisation intégrée",
      "Jonction domaine Active Directory",
      "Mises à jour de sécurité Microsoft",
      "Licence pour 1 PC",
    ],
    metaTitle:
      "Windows 10 Pro 32/64 bits - 29 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Achetez Windows 10 Pro à 29 000 F CFA à Abidjan. Licence officielle Microsoft, BitLocker, Bureau à distance, Hyper-V. Activation immédiate.",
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
    category: "windows-10",
    features: [
      "Clé USB bootable d'installation incluse",
      "Licence officielle Windows 10 Pro",
      "Installation sans connexion internet",
      "Prêt à l'emploi immédiatement",
      "Compatible tout PC 64 bits",
      "Boot UEFI et Legacy supporté",
    ],
    metaTitle:
      "Pack USB + Licence Windows 10 Pro - 49 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Pack complet USB + licence Windows 10 Pro à 49 000 F CFA à Abidjan. Clé bootable + activation. Installation facile, prêt à l'emploi.",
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
    category: "windows-10",
    features: [
      "Fonctionnalités niveau Enterprise",
      "Licence pour établissement scolaire",
      "BitLocker et Windows Defender",
      "Bureau à distance inclus",
      "AppLocker gestion des applications",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Education - 39 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Education à 39 000 F CFA à Abidjan. Licence pour écoles et universités avec fonctionnalités Enterprise. Activation immédiate.",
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
    category: "windows-10",
    features: [
      "Version allégée sans multimédia",
      "Windows Media Player non inclus",
      "BitLocker et Bureau à distance",
      "Hyper-V virtualisation",
      "Jonction domaine Active Directory",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Pro N & KN - 49 000 F CFA HT | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Pro N & KN à 49 000 F CFA HT à Abidjan. Version allégée sans multimédia, BitLocker, Bureau à distance. Licence officielle.",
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
    category: "windows-10",
    features: [
      "Sécurité renforcée entreprise",
      "Windows Defender ATP intégré",
      "AppLocker contrôle des applications",
      "Credential Guard protection",
      "Gestion avancée des appareils",
      "DirectAccess VPN intégré",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise - 79 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise à 79 000 F CFA à Abidjan. Sécurité renforcée, Defender ATP, AppLocker, Credential Guard. Licence officielle Microsoft.",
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
    category: "windows-10",
    features: [
      "Version Enterprise sans multimédia",
      "Windows Defender ATP intégré",
      "AppLocker contrôle des apps",
      "Credential Guard protection",
      "DirectAccess VPN intégré",
      "Gestion avancée des appareils",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise N - 79 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise N à 79 000 F CFA à Abidjan. Version sans multimédia avec Defender ATP, AppLocker. Licence officielle Microsoft.",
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
    category: "windows-10",
    features: [
      "Branche maintenance longue durée",
      "Pas de mises à jour de fonctionnalités",
      "Stabilité maximale garantie",
      "10 ans de support sécurité",
      "Idéal environnements critiques",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise LTSB 2015 - 159 000 F CFA HT | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise LTSB 2015 à 159 000 F CFA HT à Abidjan. Stabilité maximale, 10 ans de support. Licence officielle pour postes critiques.",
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
    category: "windows-10",
    features: [
      "Support étendu 10 ans",
      "Pas de mises à jour de fonctionnalités",
      "Sécurité renforcée entreprise",
      "Sans applications multimédia",
      "Idéal postes critiques et bornes",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise N LTSC 2019 - 279 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise N LTSC 2019 à 279 000 F CFA à Abidjan. Support 10 ans, stabilité maximale. Licence officielle pour environnements critiques.",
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
    category: "windows-10",
    features: [
      "Accès bureau virtuel (VDI)",
      "Virtualisation des postes de travail",
      "Windows Virtual Desktop compatible",
      "Licence par appareil",
      "Support multi-session",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise VDA - 239 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise VDA à 239 000 F CFA à Abidjan. Accès bureau virtuel VDI, virtualisation. Licence officielle Microsoft.",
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
    category: "windows-10",
    features: [
      "Version N sans multimédia",
      "Maintenance longue durée LTSB",
      "10 ans de support sécurité",
      "Stabilité maximale garantie",
      "Pour environnements critiques",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise N LTSB 2015 - 159 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise N LTSB 2015 à 159 000 F CFA à Abidjan. Version N sans multimédia, support longue durée. Licence officielle.",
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
    category: "windows-10",
    features: [
      "Dernière version LTSC disponible",
      "5 ans de support mainstream",
      "Sécurité renforcée entreprise",
      "Pas de Store ni Edge Chromium",
      "Pour postes fixes critiques",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Enterprise LTSC 2021 - 349 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Enterprise LTSC 2021 à 349 000 F CFA à Abidjan. Dernière version LTSC, 5 ans de support. Licence officielle Microsoft.",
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
    category: "windows-10",
    features: [
      "Conçu pour appareils IoT",
      "Bornes interactives et kiosques",
      "Systèmes embarqués industriels",
      "Support longue durée LTSC",
      "Verrouillage de l'interface",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 IoT Enterprise LTSC 2019 - 119 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 IoT Enterprise LTSC 2019 à 119 000 F CFA à Abidjan. Pour bornes, kiosques et IoT. Licence officielle, support longue durée.",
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
    category: "windows-10",
    features: [
      "Charges de travail avancées",
      "Système de fichiers ReFS",
      "Mémoire persistante NVDIMM",
      "Support jusqu'à 4 processeurs",
      "Jusqu'à 6 To de RAM",
      "Licence pour 1 poste",
    ],
    metaTitle:
      "Windows 10 Pro for Workstation - 219 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Windows 10 Pro Workstation à 219 000 F CFA à Abidjan. ReFS, 4 CPU, 6 To RAM. Licence officielle pour stations de travail avancées.",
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
    category: "microsoft-office",
    features: [
      "Licence perpétuelle (achat unique)",
      "Word, Excel, PowerPoint, Outlook",
      "Access, Publisher et Teams inclus",
      "Co-création en temps réel",
      "Compatible Windows 10 et 11",
      "Licence pour 1 PC",
    ],
    metaTitle:
      "Office 2021 Professional Plus - 29 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Microsoft Office 2021 Pro Plus à 29 000 F CFA à Abidjan. Word, Excel, PowerPoint, Outlook, Teams. Licence perpétuelle, activation immédiate.",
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
    category: "microsoft-office",
    features: [
      "Licence perpétuelle pour Mac",
      "Word, Excel, PowerPoint, Outlook",
      "Support longue durée LTSC",
      "Interface optimisée macOS",
      "Pas d'abonnement requis",
      "Licence pour 1 Mac",
    ],
    metaTitle:
      "Office 2021 LTSC Standard Mac - 39 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Office 2021 LTSC Standard pour Mac à 39 000 F CFA à Abidjan. Word, Excel, PowerPoint, Outlook. Licence perpétuelle, support longue durée.",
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
    category: "microsoft-office",
    features: [
      "Licence perpétuelle pour Mac",
      "Word, Excel, PowerPoint inclus",
      "Usage personnel et étudiant",
      "Pas d'Outlook ni Access",
      "Interface macOS native",
      "Licence pour 1 Mac",
    ],
    metaTitle:
      "Office 2021 Home & Student Mac - 129 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Office 2021 Home & Student Mac à 129 000 F CFA à Abidjan. Word, Excel, PowerPoint pour étudiants. Licence perpétuelle officielle.",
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
    category: "microsoft-office",
    features: [
      "Dernière version Office 2024",
      "Word, Excel, PowerPoint, Outlook",
      "Access et Publisher inclus",
      "Fonctionnalités IA Copilot-ready",
      "Licence perpétuelle (achat unique)",
      "Licence pour 1 PC",
    ],
    metaTitle:
      "Office 2024 Professional Plus - 59 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Microsoft Office 2024 Pro Plus à 59 000 F CFA à Abidjan. Dernière version avec IA Copilot-ready. Licence perpétuelle, activation immédiate.",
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
    category: "microsoft-office",
    features: [
      "Dernière version 2024 pour Mac",
      "Word, Excel, PowerPoint, Outlook",
      "Licence perpétuelle (achat unique)",
      "Support longue durée LTSC",
      "Interface macOS optimisée",
      "Licence pour 1 Mac",
    ],
    metaTitle:
      "Office 2024 LTSC Standard Mac - 59 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Office 2024 LTSC Standard pour Mac à 59 000 F CFA à Abidjan. Dernière version, support longue durée. Licence perpétuelle officielle.",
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
    category: "microsoft-office",
    features: [
      "Licence perpétuelle Windows",
      "Word, Excel, PowerPoint, Outlook, OneNote",
      "Usage professionnel et personnel",
      "Dernière version 2024",
      "Pas d'abonnement requis",
      "Licence pour 1 PC",
    ],
    metaTitle:
      "Office 2024 Home & Business - 259 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Office 2024 Home & Business à 259 000 F CFA à Abidjan. Word, Excel, PowerPoint, Outlook, OneNote. Licence perpétuelle officielle.",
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
    category: "microsoft-365",
    features: [
      "Teams visioconférence et chat",
      "Word, Excel, PowerPoint en ligne",
      "OneDrive 1 To stockage cloud",
      "SharePoint collaboration d'équipe",
      "Outlook messagerie professionnelle",
      "Par utilisateur par an",
    ],
    metaTitle:
      "Microsoft 365 Business Basic - 639 000 F CFA/an | Abidjan Côte d'Ivoire",
    metaDescription:
      "Microsoft 365 Business Basic à 639 000 F CFA/an à Abidjan. Teams, Outlook, OneDrive 1 To, SharePoint. Activation immédiate.",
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
    category: "microsoft-365",
    features: [
      "Toutes les apps Office bureau et en ligne",
      "Sécurité avancée Microsoft Defender",
      "Gestion des appareils Microsoft Intune",
      "Protection contre les menaces avancées",
      "OneDrive 1 To par utilisateur",
      "Par utilisateur par an",
    ],
    metaTitle:
      "Microsoft 365 Business Premium - 329 000 F CFA/an | Abidjan Côte d'Ivoire",
    metaDescription:
      "Microsoft 365 Business Premium à 329 000 F CFA/an à Abidjan. Apps Office + sécurité avancée Defender et Intune. Activation immédiate.",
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
    category: "microsoft-365",
    features: [
      "Suite complète Office bureau installée",
      "Teams, Outlook, Exchange inclus",
      "OneDrive 1 To et SharePoint",
      "Apps de productivité avancées",
      "Webinaires et événements en ligne",
      "Par utilisateur par an",
    ],
    metaTitle:
      "Microsoft 365 Business Standard - 2 489 000 F CFA/an | Abidjan Côte d'Ivoire",
    metaDescription:
      "Microsoft 365 Business Standard à 2 489 000 F CFA/an à Abidjan. Suite Office complète + Teams, OneDrive, SharePoint. Activation immédiate.",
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
    category: "gestion-de-projet",
    features: [
      "Planification de projets avancée",
      "Diagrammes de Gantt interactifs",
      "Gestion des ressources et affectations",
      "Suivi des tâches et jalons",
      "Rapports et tableaux de bord",
      "Licence perpétuelle pour 1 PC",
    ],
    metaTitle:
      "Microsoft Project 2019 Pro - 69 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Achetez Microsoft Project 2019 Pro à 69 000 F CFA à Abidjan. Planification, Gantt, gestion des ressources. Licence perpétuelle officielle, activation immédiate.",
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
    category: "gestion-de-projet",
    features: [
      "Dernière version Microsoft Project",
      "Licence compte (liée au compte Microsoft)",
      "Planification de projets multi-équipes",
      "Diagrammes de Gantt avancés",
      "Gestion des ressources et coûts",
      "Rapports visuels et tableaux de bord",
      "Collaboration améliorée",
    ],
    metaTitle:
      "Microsoft Project 2024 Pro Licence compte - 399 000 F CFA | Abidjan",
    metaDescription:
      "Achetez Microsoft Project 2024 Pro licence compte à 399 000 F CFA à Abidjan. Dernière version, planification avancée. Licence officielle, activation immédiate.",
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
    category: "gestion-de-projet",
    features: [
      "Création de diagrammes professionnels",
      "Organigrammes et flux de processus",
      "Plans réseau et infrastructure",
      "Schémas techniques et BPMN",
      "Bibliothèque de formes étendue",
      "Licence perpétuelle pour 1 PC",
    ],
    metaTitle:
      "Microsoft Visio 2016 Pro - 69 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Achetez Microsoft Visio 2016 Pro à 69 000 F CFA à Abidjan. Diagrammes, organigrammes, plans réseau. Licence perpétuelle officielle, activation immédiate.",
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
    category: "gestion-de-projet",
    features: [
      "Diagrammes professionnels avancés",
      "Modèles BPMN et UML",
      "Plans réseau et organigrammes",
      "Schémas techniques détaillés",
      "Collaboration et partage",
      "Licence perpétuelle pour 1 PC",
    ],
    metaTitle:
      "Microsoft Visio 2019 Pro - 99 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Achetez Microsoft Visio 2019 Pro à 99 000 F CFA à Abidjan. Diagrammes BPMN, organigrammes, plans réseau. Licence perpétuelle officielle, activation immédiate.",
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
    category: "gestion-de-projet",
    features: [
      "Dernière version Microsoft Visio",
      "Licence compte (liée au compte Microsoft)",
      "Diagrammes intelligents et modernes",
      "Collaboration en temps réel",
      "Modèles BPMN, UML et organigrammes",
      "Plans réseau et schémas techniques",
      "Intégration Microsoft 365",
    ],
    metaTitle:
      "Microsoft Visio 2024 Pro Licence compte - 399 000 F CFA | Abidjan",
    metaDescription:
      "Achetez Microsoft Visio 2024 Pro licence compte à 399 000 F CFA à Abidjan. Dernière version, diagrammes intelligents. Licence officielle, activation immédiate.",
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
    category: "gestion-de-projet",
    features: ["Licence poste (liée au PC)", "Planification de projets", "Diagrammes de Gantt", "Gestion des ressources", "Suivi des tâches et jalons", "Rapports et tableaux de bord"],
    metaTitle: "Microsoft Project 2021 Pro Licence poste - 99 000 F CFA | Abidjan",
    metaDescription: "Microsoft Project 2021 Pro licence poste à 99 000 F CFA à Abidjan. Planification, Gantt, gestion des ressources. Activation immédiate.",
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
    category: "gestion-de-projet",
    features: ["Licence compte (liée au compte Microsoft)", "Transférable entre PC", "Planification avancée", "Diagrammes de Gantt", "Gestion multi-projets", "Rapports visuels"],
    metaTitle: "Microsoft Project 2021 Pro Licence compte - 299 000 F CFA | Abidjan",
    metaDescription: "Microsoft Project 2021 Pro licence compte à 299 000 F CFA à Abidjan. Licence transférable, planification avancée. Activation immédiate.",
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
    category: "gestion-de-projet",
    features: ["Licence poste (liée au PC)", "Diagrammes professionnels", "Organigrammes et flux", "Plans réseau", "Schémas techniques", "Bibliothèque de formes étendue"],
    metaTitle: "Microsoft Visio 2021 Pro Licence poste - 99 000 F CFA | Abidjan",
    metaDescription: "Microsoft Visio 2021 Pro licence poste à 99 000 F CFA à Abidjan. Diagrammes, organigrammes, plans réseau. Activation immédiate.",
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
    category: "gestion-de-projet",
    features: ["Licence compte (liée au compte Microsoft)", "Transférable entre PC", "Diagrammes avancés", "Modèles BPMN et UML", "Plans réseau et organigrammes", "Collaboration et partage"],
    metaTitle: "Microsoft Visio 2021 Pro Licence compte - 299 000 F CFA | Abidjan",
    metaDescription: "Microsoft Visio 2021 Pro licence compte à 299 000 F CFA à Abidjan. Licence transférable, diagrammes avancés. Activation immédiate.",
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
    category: "autodesk",
    features: ["Revit pour modélisation BIM", "AutoCAD inclus", "Civil 3D pour génie civil", "Navisworks pour coordination", "InfraWorks pour conception", "Licence authentique Autodesk"],
    metaTitle: "Autodesk AEC Collection - 1 099 000 F CFA | Licence Abidjan",
    metaDescription: "Autodesk AEC Collection à 1 099 000 F CFA à Abidjan. Revit, AutoCAD, Civil 3D, Navisworks. Licence authentique pour architecture et ingénierie.",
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
    category: "autodesk",
    features: ["Modélisation 3D avancée", "Animation et rigging", "Effets visuels (VFX)", "Rendu Arnold intégré", "Simulation dynamique", "Standard industrie cinéma et jeux"],
    metaTitle: "Autodesk Maya - 1 668 000 F CFA | Licence Abidjan",
    metaDescription: "Autodesk Maya à 1 668 000 F CFA à Abidjan. Modélisation 3D, animation, VFX. Licence authentique, standard de l'industrie.",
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
    category: "autodesk",
    features: ["Conception 2D et 3D", "Dessin technique professionnel", "Plans d'architecture", "Modélisation 3D", "Mises à jour incluses", "Support technique Autodesk"],
    metaTitle: "Autodesk AutoCAD 1 an - 899 000 F CFA | Licence Abidjan",
    metaDescription: "Autodesk AutoCAD licence 1 an à 899 000 F CFA à Abidjan. Conception 2D/3D, dessin technique. Licence authentique, activation immédiate.",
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
    category: "autodesk",
    features: ["Licence 3 ans économique", "Conception 2D et 3D", "Dessin technique professionnel", "Mises à jour pendant 3 ans", "Support technique Autodesk", "Meilleur rapport qualité-prix"],
    metaTitle: "Autodesk AutoCAD 3 ans - 1 499 000 F CFA | Licence Abidjan",
    metaDescription: "Autodesk AutoCAD licence 3 ans à 1 499 000 F CFA à Abidjan. Meilleur prix pour bureaux d'études. Licence authentique.",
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
    category: "multimedia",
    features: ["Illustration vectorielle", "Mise en page professionnelle", "Retouche photo intégrée", "Typographie avancée", "Export multi-formats", "Alternative à Adobe Illustrator"],
    metaTitle: "CorelDRAW Graphics Suite 365 - 299 000 F CFA | Abidjan",
    metaDescription: "CorelDRAW Graphics Suite 365 à 299 000 F CFA à Abidjan. Illustration vectorielle, mise en page, retouche photo. Licence professionnelle.",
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
    category: "multimedia",
    features: ["Modélisation 3D intuitive", "Architecture et design d'intérieur", "Aménagement paysager", "Plans 2D et coupes", "Rendu 3D photoréaliste", "Bibliothèque 3D Warehouse"],
    metaTitle: "SketchUp Pro 2025 - 299 000 F CFA | Licence Abidjan",
    metaDescription: "SketchUp Pro 2025 à 299 000 F CFA à Abidjan. Modélisation 3D, architecture, design d'intérieur. Licence officielle.",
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
    category: "fortinet",
    features: ["Remplacement matériel garanti", "Continuité de service réseau", "Prise en charge rapide", "Couverture panne matérielle", "Support Fortinet"],
    metaTitle: "FortiGate-50G-SFP RMA - 59 000 F CFA HT | Abidjan",
    metaDescription: "Service RMA FortiGate-50G-SFP à 59 000 F CFA HT à Abidjan. Remplacement matériel garanti, continuité de service réseau.",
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
    category: "fortinet",
    features: ["Conversion de configuration automatique", "Migration depuis pare-feu tiers", "Cisco, Palo Alto, Check Point supportés", "Conversion vers FortiOS", "Service ponctuel"],
    metaTitle: "FortiGate-71F FortiConverter - 69 000 F CFA HT | Abidjan",
    metaDescription: "FortiConverter FortiGate-71F à 69 000 F CFA HT à Abidjan. Migration automatique depuis Cisco, Palo Alto, Check Point vers FortiOS.",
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
    category: "fortinet",
    features: ["Upgrade Premium vers Elite", "SLA amélioré", "Support prioritaire Fortinet", "Temps de réponse réduit", "FortiCare Premium requis"],
    metaTitle: "FortiGate-71F Upgrade Elite - 69 000 F CFA HT | Abidjan",
    metaDescription: "Upgrade FortiCare Premium à Elite pour FortiGate-71F à 69 000 F CFA HT à Abidjan. SLA amélioré, support prioritaire.",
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
    category: "fortinet",
    features: ["Mises à jour firmware FortiOS", "Support technique 24/7", "Remplacement matériel avancé", "Accès FortiGuard", "Couverture complète"],
    metaTitle: "FortiGate-30G FortiCare Premium - 109 000 F CFA HT | Abidjan",
    metaDescription: "Support FortiCare Premium FortiGate-30G à 109 000 F CFA HT à Abidjan. Mises à jour, support 24/7, remplacement matériel.",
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
    category: "windows-server",
    features: [
      "Licence perpétuelle à vie",
      "Clé d'activation officielle Microsoft",
      "16 cœurs physiques couverts",
      "Virtualisation 2 VM incluses",
      "Windows Server 2019 avec Hyper-V",
      "Lien de téléchargement officiel",
    ],
    metaTitle:
      "Windows Server Standard 2019 - 199 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Licence Windows Server Standard 2019 à 199 000 F CFA à Abidjan. Clé officielle Microsoft, virtualisation 2 VM incluses. Activation immédiate.",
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
    category: "windows-server",
    features: [
      "Dernière version Windows Server",
      "Secured-core server intégré",
      "Conteneurs Windows et Linux",
      "Stockage avancé et déduplication",
      "Azure Arc management",
      "Licence pour 1 serveur",
    ],
    metaTitle:
      "Windows Server Standard 2022 - 199 000 F CFA | Licence officielle Abidjan",
    metaDescription:
      "Licence Windows Server Standard 2022 à 199 000 F CFA à Abidjan. Secured-core, conteneurs, Azure Arc. Clé officielle, activation immédiate.",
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
    category: "windows-server",
    features: [
      "50 licences d'accès utilisateur",
      "Services Bureau à distance",
      "Accès RemoteApp et Remote Desktop",
      "Compatible Windows Server 2022",
      "Licence par utilisateur",
      "Support multi-session",
    ],
    metaTitle:
      "Windows Server 2022 RDS 50 User CALs - 399 000 F CFA | Abidjan",
    metaDescription:
      "Pack 50 User CALs RDS Windows Server 2022 à 399 000 F CFA à Abidjan. Services Bureau à distance, RemoteApp. Licence officielle.",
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
    category: "windows-server",
    features: [
      "50 licences d'accès par appareil",
      "Services Bureau à distance",
      "Accès RemoteApp et Remote Desktop",
      "Compatible Windows Server 2022",
      "Licence par appareil",
      "Idéal postes partagés",
    ],
    metaTitle:
      "Windows Server 2022 RDS 50 Device CALs - 399 000 F CFA | Abidjan",
    metaDescription:
      "Pack 50 Device CALs RDS Windows Server 2022 à 399 000 F CFA à Abidjan. Services Bureau à distance par appareil. Licence officielle.",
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
    category: "windows-server",
    features: [
      "Virtualisation illimitée",
      "24 cœurs physiques couverts",
      "Azure Arc et cloud hybride",
      "Secured-core server",
      "Storage Spaces Direct",
      "Conteneurs Hyper-V et Windows",
    ],
    metaTitle:
      "Windows Server 2022 Datacenter 24 Cores - 1 699 000 F CFA | Abidjan",
    metaDescription:
      "Windows Server 2022 Datacenter 24 cœurs à 1 699 000 F CFA à Abidjan. Virtualisation illimitée, Azure Arc. Licence officielle Microsoft.",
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
    category: "logiciel-de-caisse",
    features: [
      "Prise de commande tactile",
      "Gestion des tables et couverts",
      "Inventaire des consommations",
      "Multi-paiements (espèces, carte, mobile)",
      "Rapports de vente détaillés",
      "Licence 3 ans installation incluse",
    ],
    metaTitle:
      "Logiciel de Caisse Lotus Pecas Alacarte - 499 000 F CFA | Abidjan",
    metaDescription:
      "Logiciel de caisse Lotus Pecas Alacarte à 499 000 F CFA à Abidjan. Restaurant, café, restauration. Licence 3 ans, installation et formation.",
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
    category: "logiciel-de-caisse",
    features: [
      "Vente rapide au comptoir",
      "Gestion des queues et commandes",
      "Suivi des stocks en temps réel",
      "Multi-paiements intégrés",
      "Rapports et statistiques",
      "Licence 3 ans installation incluse",
    ],
    metaTitle:
      "Logiciel de Caisse Lotus Pecas Onset - 499 000 F CFA | Abidjan",
    metaDescription:
      "Logiciel de caisse Lotus Pecas Onset à 499 000 F CFA à Abidjan. Restauration rapide, boulangerie. Licence 3 ans, installation et formation.",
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
    category: "logiciel-de-caisse",
    features: [
      "Gestion de stock avancée",
      "Lecture code-barres intégrée",
      "Fidélisation des clients",
      "Multi-paiements (espèces, carte, mobile)",
      "Rapports et inventaires",
      "Licence 3 ans installation incluse",
    ],
    metaTitle:
      "Logiciel de Caisse Lotus Pecas Retail - 499 000 F CFA | Abidjan",
    metaDescription:
      "Logiciel de caisse Lotus Pecas Retail à 499 000 F CFA à Abidjan. Supermarché, commerce de détail. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: [
      "Planning et prise de rendez-vous",
      "Gestion des prestations beauté",
      "Fidélisation des clients",
      "Suivi des stocks produits",
      "Rapports et statistiques",
      "Licence 3 ans installation incluse",
    ],
    metaTitle:
      "Logiciel de Caisse Lotus Pecas Beauty - 499 000 F CFA | Abidjan",
    metaDescription:
      "Logiciel de caisse Lotus Pecas Beauty à 499 000 F CFA à Abidjan. Salon de coiffure, institut beauté. Licence 3 ans, installation incluse.",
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
    category: "microsoft-system-center",
    features: [
      "Gestion unifiée serveurs et VM",
      "Monitoring avancé avec SCOM",
      "Automatisation avec Orchestrator",
      "Sauvegarde avec DPM intégré",
      "Cloud hybride Azure Arc",
      "Licence perpétuelle 2 cœurs",
    ],
    metaTitle:
      "Microsoft System Center 2025 Datacenter - 2 259 000 F CFA | Abidjan",
    metaDescription:
      "Microsoft System Center 2025 Datacenter 2 cœurs à 2 259 000 F CFA à Abidjan. Gestion serveurs, monitoring, cloud hybride. Licence officielle.",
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
    category: "windows-server",
    features: ["Jusqu'à 25 utilisateurs", "Jusqu'à 50 appareils", "Rôles serveur essentiels", "Sauvegarde intégrée", "Pas de licence CAL requise", "Licence pour 1 serveur"],
    metaTitle: "Windows Server 2022 Essentials - 429 000 F CFA | Licence PME Abidjan",
    metaDescription: "Windows Server 2022 Essentials à 429 000 F CFA à Abidjan. Jusqu'à 25 utilisateurs, 50 appareils. Idéal PME. Licence officielle Microsoft.",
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
    category: "windows-server",
    features: ["Extension licence Datacenter existante", "Ajout de cœurs supplémentaires", "Pack 2, 4 ou 16 cœurs", "Virtualisation illimitée étendue", "Compatible Server 2022", "Licence perpétuelle"],
    metaTitle: "Windows Server 2022 Datacenter Core AddOn - 779 000 F CFA | Abidjan",
    metaDescription: "Extension Windows Server 2022 Datacenter Core AddOn à 779 000 F CFA à Abidjan. Ajoutez des cœurs à votre licence existante. Clé officielle Microsoft.",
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
    category: "windows-server",
    features: ["Dernière version Windows Server 2025", "Virtualisation illimitée", "Azure Arc management intégré", "Hotpatch mises à jour sans redémarrage", "Secured-core server", "Licence perpétuelle 2 cœurs"],
    metaTitle: "Windows Server 2025 Datacenter 2 Core - 799 000 F CFA | Abidjan",
    metaDescription: "Windows Server 2025 Datacenter 2 cœurs à 799 000 F CFA à Abidjan. Dernière version, virtualisation illimitée, Azure Arc. Licence officielle Microsoft.",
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
    category: "windows-server",
    features: ["Licence par utilisateur", "Accès depuis tout appareil", "Compatible Windows Server 2019", "Services fichiers et impression", "Active Directory et DNS", "Licence perpétuelle"],
    metaTitle: "Windows Server 2019 User CAL - 29 000 F CFA | Licence officielle Abidjan",
    metaDescription: "CAL utilisateur Windows Server 2019 à 29 000 F CFA à Abidjan. Accès serveur par utilisateur. Licence officielle Microsoft, activation immédiate.",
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
    category: "windows-server",
    features: ["Accès Windows Server 2019", "Exchange Server inclus", "SharePoint Server inclus", "Skype for Business inclus", "Licence par appareil", "Licence perpétuelle"],
    metaTitle: "Core CAL Suite Device 2019 - 79 000 F CFA | Licence officielle Abidjan",
    metaDescription: "Microsoft Core CAL Suite Device 2019 à 79 000 F CFA à Abidjan. Accès Windows Server, Exchange, SharePoint. Licence officielle par appareil.",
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
    category: "windows-server",
    features: ["Tous les services Core CAL Suite", "System Center inclus", "Protection avancée serveurs", "Licence par appareil", "Software Assurance inclus", "Licence perpétuelle"],
    metaTitle: "Enterprise Core CAL Suite Device 2019 - 159 000 F CFA | Abidjan",
    metaDescription: "Microsoft Enterprise Core CAL Suite Device 2019 à 159 000 F CFA à Abidjan. Accès complet serveurs Microsoft + System Center. Licence officielle.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion des commandes pizza", "Plan de salle et tables", "Gestion des livraisons", "Multi-paiements intégrés", "Rapports de vente", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Pizzeria Lotus Pecas - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse Lotus Pecas pour pizzeria à 499 000 F CFA à Abidjan. Commandes, tables, livraisons. Licence 3 ans, installation et formation.",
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
    category: "logiciel-de-caisse",
    features: ["Vente rapide au comptoir", "Gestion stock ingrédients", "Suivi production journalière", "Multi-paiements intégrés", "Rapports et statistiques", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Boulangerie Lotus Pecas Onset - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse pour boulangerie Lotus Pecas Onset à 499 000 F CFA à Abidjan. Vente rapide, gestion stock. Licence 3 ans, installation et formation.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion parfums et portions", "Vente rapide au comptoir", "Suivi des stocks glaces", "Multi-paiements intégrés", "Rapports de vente", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Glacier Lotus Pecas Onset - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse pour glacier Lotus Pecas Onset à 499 000 F CFA à Abidjan. Vente rapide, gestion parfums. Licence 3 ans, installation et formation.",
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
    category: "logiciel-de-caisse",
    features: ["Pesée intégrée au comptoir", "Traçabilité des viandes", "Gestion de stock avancée", "Multi-paiements intégrés", "Rapports et inventaires", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Boucherie Lotus Pecas Retail - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse pour boucherie Lotus Pecas Retail à 499 000 F CFA à Abidjan. Pesée, traçabilité viande. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Multi-caisses synchronisées", "Lecture code-barres rapide", "Fidélisation clients intégrée", "Gestion de stock temps réel", "Rapports et inventaires", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Supermarché Lotus Pecas Retail - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse supermarché Lotus Pecas Retail à 499 000 F CFA à Abidjan. Multi-caisses, code-barres. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion grossiste avancée", "Bons de commande intégrés", "Traçabilité des lots", "Multi-paiements intégrés", "Rapports et statistiques", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Distributeur Lotus Pecas Retail - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse distributeur Lotus Pecas Retail à 499 000 F CFA à Abidjan. Gestion grossiste, traçabilité. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion bouquets et compositions", "Suivi stock de fleurs", "Fidélisation clients", "Multi-paiements intégrés", "Rapports de vente", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Fleuriste Lotus Pecas Retail - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse fleuriste Lotus Pecas Retail à 499 000 F CFA à Abidjan. Gestion bouquets, stock fleurs. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Planning rendez-vous coiffure", "Fiches clients détaillées", "Gestion produits capillaires", "Fidélisation clients", "Rapports et statistiques", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Coiffure Lotus Pecas Beauty - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse salon coiffure Lotus Pecas Beauty à 499 000 F CFA à Abidjan. Planning, fiches clients. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Planning soins et massages", "Gestion des thérapeutes", "Fiches clients bien-être", "Fidélisation et abonnements", "Rapports et statistiques", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Spa Lotus Pecas Beauty - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse spa et bien-être Lotus Pecas Beauty à 499 000 F CFA à Abidjan. Planning soins, fidélisation. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion tables et commandes chicha", "Suivi stocks tabacs et charbon", "Gestion boissons et cocktails", "Ambiance lounge et réservations", "Rapports de ventes détaillés", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Bar à Chicha Lotus Pecas - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse bar à chicha Lotus Pecas Alacarte à 499 000 F CFA à Abidjan. Gestion tables, stocks tabacs, boissons. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion articles volumineux", "Suivi livraisons et commandes", "Devis et factures personnalisés", "Catalogue meubles et décoration", "Gestion stocks et fournisseurs", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Magasin Meubles Lotus Pecas - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse magasin de meubles Lotus Pecas Retail à 499 000 F CFA à Abidjan. Gestion articles, livraisons, devis. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion tailles et couleurs", "Suivi collections et saisons", "Programme fidélité clients", "Code-barres et étiquetage", "Rapports ventes par catégorie", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Magasin Vêtements Lotus Pecas - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse magasin de vêtements Lotus Pecas Retail à 499 000 F CFA à Abidjan. Gestion tailles, couleurs, fidélité. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Gestion boissons chaudes et froides", "Menu pâtisseries et viennoiseries", "Formules petit-déjeuner et goûter", "Encaissement rapide comptoir", "Suivi stocks et réapprovisionnement", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Café Lotus Pecas Onset - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse café et coffee shop Lotus Pecas Onset à 499 000 F CFA à Abidjan. Gestion boissons, pâtisseries, formules. Licence 3 ans, installation incluse.",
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
    category: "logiciel-de-caisse",
    features: ["Planning masseurs et cabines", "Gestion prestations et durées", "Fiches clients et préférences", "Fidélisation et abonnements", "Rapports activité par masseur", "Licence 3 ans installation incluse"],
    metaTitle: "Logiciel de Caisse Salon Massage Lotus Pecas - 499 000 F CFA | Abidjan",
    metaDescription: "Logiciel de caisse salon de massage Lotus Pecas Beauty à 499 000 F CFA à Abidjan. Planning masseurs, fidélisation. Licence 3 ans, installation incluse.",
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
    category: "microsoft-system-center",
    features: ["Windows Server 2022 inclus", "Exchange Server inclus", "SharePoint Server inclus", "Skype for Business inclus", "System Center inclus", "Licence perpétuelle par appareil"],
    metaTitle: "Enterprise Core CAL Suite Device 2022 - 189 000 F CFA | Abidjan",
    metaDescription: "Microsoft Enterprise Core CAL Suite Device 2022 à 189 000 F CFA à Abidjan. Accès complet Windows Server, Exchange, SharePoint, System Center. Licence officielle.",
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
    category: "microsoft-system-center",
    features: ["Windows Server 2019 inclus", "Exchange Server inclus", "SharePoint Server inclus", "Skype for Business inclus", "System Center inclus", "Licence perpétuelle par appareil"],
    metaTitle: "Enterprise Core CAL Suite Device 2019 - 159 000 F CFA | Abidjan",
    metaDescription: "Microsoft Enterprise Core CAL Suite Device 2019 à 159 000 F CFA à Abidjan. Accès Windows Server, Exchange, SharePoint, System Center. Licence officielle.",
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
    category: "microsoft-system-center",
    features: ["Windows Server 2016 inclus", "Exchange Server inclus", "SharePoint Server inclus", "Skype for Business inclus", "System Center inclus", "Licence perpétuelle par appareil"],
    metaTitle: "Enterprise Core CAL Suite Device 2016 - 129 000 F CFA | Abidjan",
    metaDescription: "Microsoft Enterprise Core CAL Suite Device 2016 à 129 000 F CFA à Abidjan. Accès serveurs Microsoft + System Center. Licence officielle par appareil.",
  },
  {
    name: "Autodesk AEC Collection - Licence Authentique",
    slug: "autodesk-aec-collection",
    image: "/images/autodesk-aec-collection.png",
    price: "1 099 000",
    period: "/an",
    description: "Autodesk AEC Collection : suite complète pour architecture, ingénierie et construction. Inclut Revit, AutoCAD, Civil 3D, Navisworks et plus. Licence officielle 1 an.",
    badge: "AEC",
    badgeColor: "bg-teal-600",
    category: "autodesk",
    features: ["Revit inclus", "AutoCAD inclus", "Civil 3D inclus", "Navisworks inclus", "InfraWorks inclus", "Licence 1 an renouvelable", "Mises à jour incluses", "Support Autodesk"],
    metaTitle: "Autodesk AEC Collection - 1 099 000 F CFA | Abidjan",
    metaDescription: "Autodesk AEC Collection à 1 099 000 F CFA à Abidjan. Revit, AutoCAD, Civil 3D, Navisworks. Licence officielle pour architecture et construction.",
  },
  {
    name: "Autodesk Maya - Licence Authentique",
    slug: "autodesk-maya",
    image: "/images/autodesk-maya.png",
    price: "1 668 000",
    period: "/an",
    description: "Autodesk Maya : logiciel d'animation 3D, modélisation, simulation et rendu. Standard de l'industrie pour le cinéma, les jeux vidéo et les effets visuels.",
    badge: "3D Pro",
    badgeColor: "bg-cyan-600",
    category: "autodesk",
    features: ["Modélisation 3D avancée", "Animation par keyframes et procédurale", "Simulation dynamique", "Rendu Arnold intégré", "Scripting MEL et Python", "Licence 1 an renouvelable", "Mises à jour incluses"],
    metaTitle: "Autodesk Maya - 1 668 000 F CFA | Abidjan",
    metaDescription: "Autodesk Maya à 1 668 000 F CFA à Abidjan. Animation 3D, modélisation, simulation. Licence officielle, standard de l'industrie.",
  },
  {
    name: "Autodesk AutoCAD - Licence 1 an",
    slug: "autodesk-autocad-1an",
    image: "/images/autodesk-autocad.webp",
    price: "899 000",
    period: "/an",
    description: "Autodesk AutoCAD licence 1 an : dessin 2D et modélisation 3D. Logiciel de référence pour architectes, ingénieurs et designers. Licence officielle.",
    badge: "1 an",
    badgeColor: "bg-red-600",
    category: "autodesk",
    features: ["Dessin 2D précis", "Modélisation 3D", "Jeux d'outils spécialisés", "AutoCAD Web et Mobile", "Collaboration cloud", "Licence 1 an", "Mises à jour incluses"],
    metaTitle: "Autodesk AutoCAD 1 an - 899 000 F CFA | Abidjan",
    metaDescription: "Autodesk AutoCAD licence 1 an à 899 000 F CFA à Abidjan. Dessin 2D et 3D professionnel. Licence officielle, activation immédiate.",
  },
  {
    name: "Autodesk AutoCAD - Licence 3 ans",
    slug: "autodesk-autocad-3ans",
    image: "/images/autodesk-autocad.webp",
    price: "1 499 000",
    period: "/3 ans",
    description: "Autodesk AutoCAD licence 3 ans : économisez sur l'abonnement longue durée. Dessin 2D et modélisation 3D pour architectes et ingénieurs.",
    badge: "3 ans",
    badgeColor: "bg-red-700",
    category: "autodesk",
    features: ["Dessin 2D précis", "Modélisation 3D", "Jeux d'outils spécialisés", "AutoCAD Web et Mobile", "Collaboration cloud", "Licence 3 ans économique", "Mises à jour incluses"],
    metaTitle: "Autodesk AutoCAD 3 ans - 1 499 000 F CFA | Abidjan",
    metaDescription: "Autodesk AutoCAD licence 3 ans à 1 499 000 F CFA à Abidjan. Économisez sur l'abonnement longue durée. Licence officielle.",
  },
  {
    name: "CorelDRAW Graphics Suite 365",
    slug: "coreldraw-graphics-suite-365",
    image: "/images/coreldraw-graphics-suite.png",
    price: "299 000",
    period: "/an",
    description: "CorelDRAW Graphics Suite 365 : suite complète de design graphique. Illustration vectorielle, mise en page, retouche photo et typographie. Abonnement 1 an.",
    badge: "Design",
    badgeColor: "bg-green-600",
    category: "multimedia",
    features: ["CorelDRAW illustration vectorielle", "Corel PHOTO-PAINT retouche", "Mise en page professionnelle", "Typographie avancée", "Collaboration en ligne", "Licence abonnement 1 an", "Mises à jour incluses"],
    metaTitle: "CorelDRAW Graphics Suite 365 - 299 000 F CFA | Abidjan",
    metaDescription: "CorelDRAW Graphics Suite 365 à 299 000 F CFA à Abidjan. Design graphique professionnel, illustration vectorielle, retouche photo. Licence officielle.",
  },
  {
    name: "SketchUp Pro 2025",
    slug: "sketchup-pro-2025",
    image: "/images/sketchup-pro.png",
    price: "299 000",
    period: "/an",
    description: "SketchUp Pro 2025 : modélisation 3D intuitive pour architecture, design d'intérieur et construction. Inclut LayOut pour la documentation 2D.",
    badge: "3D",
    badgeColor: "bg-blue-600",
    category: "multimedia",
    features: ["Modélisation 3D intuitive", "LayOut documentation 2D", "3D Warehouse bibliothèque", "Rendu réaliste", "Extensions et plugins", "Licence abonnement 1 an", "SketchUp Web inclus"],
    metaTitle: "SketchUp Pro 2025 - 299 000 F CFA | Abidjan",
    metaDescription: "SketchUp Pro 2025 à 299 000 F CFA à Abidjan. Modélisation 3D pour architecture et design. Licence officielle, activation immédiate.",
  },
  {
    name: "FortiGate-50G-SFP – Service RMA",
    slug: "fortigate-50g-sfp-rma",
    image: "/images/fortigate-50g.webp",
    price: "59 000",
    period: "/an",
    description: "Service RMA sécurisé FortiGate-50G-SFP. Remplacement matériel garanti en cas de panne. Protection de votre investissement réseau Fortinet.",
    badge: "RMA",
    badgeColor: "bg-red-600",
    category: "fortinet",
    features: ["Remplacement matériel garanti", "Support technique Fortinet", "Couverture panne matérielle", "Renouvellement annuel", "FortiGate-50G compatible"],
    metaTitle: "FortiGate-50G-SFP RMA - 59 000 F CFA | Abidjan",
    metaDescription: "Service RMA FortiGate-50G-SFP à 59 000 F CFA à Abidjan. Remplacement matériel garanti, support Fortinet. Protection réseau entreprise.",
  },
  {
    name: "FortiGate-71F – FortiConverter Service",
    slug: "fortigate-71f-forticonverter",
    image: "/images/fortigate-71f-forticonverter.webp",
    price: "69 000",
    period: "",
    description: "FortiConverter pour FortiGate-71F : service de conversion de configuration ponctuelle. Migration simplifiée depuis un pare-feu tiers vers FortiGate.",
    badge: "Migration",
    badgeColor: "bg-orange-600",
    category: "fortinet",
    features: ["Conversion configuration automatique", "Migration depuis pare-feu tiers", "Service ponctuel", "Support technique inclus", "FortiGate-71F compatible"],
    metaTitle: "FortiGate-71F FortiConverter - 69 000 F CFA | Abidjan",
    metaDescription: "FortiConverter FortiGate-71F à 69 000 F CFA à Abidjan. Migration simplifiée depuis un pare-feu tiers. Service ponctuel de conversion.",
  },
  {
    name: "FortiGate-71F – Upgrade Premium vers Elite",
    slug: "fortigate-71f-upgrade-elite",
    image: "/images/fortigate-71f-upgrade.webp",
    price: "69 000",
    period: "/an",
    description: "Mise à niveau FortiGate-71F de FortiCare Premium vers Elite. Support renforcé, temps de réponse accéléré. FortiCare Premium requis.",
    badge: "Upgrade",
    badgeColor: "bg-purple-600",
    category: "fortinet",
    features: ["Upgrade Premium → Elite", "Temps de réponse accéléré", "Support renforcé 24/7", "FortiCare Premium requis", "Renouvellement annuel"],
    metaTitle: "FortiGate-71F Upgrade Elite - 69 000 F CFA | Abidjan",
    metaDescription: "Upgrade FortiGate-71F Premium vers Elite à 69 000 F CFA à Abidjan. Support renforcé, temps de réponse accéléré. Fortinet officiel.",
  },
  {
    name: "FortiGate-30G – FortiCare Premium",
    slug: "fortigate-30g-forticare-premium",
    image: "/images/fortigate-30g.webp",
    price: "109 000",
    period: "/an",
    description: "Support FortiCare Premium pour FortiGate-30G. Assistance technique avancée, remplacement matériel, mises à jour firmware. Protection réseau PME.",
    badge: "Premium",
    badgeColor: "bg-blue-700",
    category: "fortinet",
    features: ["Support technique 24/7", "Remplacement matériel RMA", "Mises à jour firmware", "Accès portail FortiCare", "FortiGate-30G compatible", "Renouvellement annuel"],
    metaTitle: "FortiGate-30G FortiCare Premium - 109 000 F CFA | Abidjan",
    metaDescription: "FortiCare Premium FortiGate-30G à 109 000 F CFA à Abidjan. Support 24/7, remplacement matériel, mises à jour. Fortinet officiel.",
  },
];

function findProduct(
  categorySlug: string,
  productSlug: string,
): Product | undefined {
  return PRODUCTS.find(
    (p) => p.category === categorySlug && p.slug === productSlug,
  );
}

function findCategoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
}

function getRelatedProducts(product: Product): Product[] {
  return PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  ).slice(0, 4);
}

function priceToNumber(price: string): number {
  return parseInt(price.replace(/\s/g, ""), 10);
}

export const Route = createFileRoute(
  "/boutique-informatique/$categorie/$produit",
)({
  head: ({ params }) => {
    const product = findProduct(params.categorie, params.produit);
    if (!product)
      return {
        meta: [{ title: "Produit introuvable" }],
      };
    return {
      meta: [
        { title: product.metaTitle },
        { name: "description", content: product.metaDescription },
        {
          name: "keywords",
          content: `${product.name}, licence ${product.name}, ${product.name} abidjan, ${product.name} prix, acheter ${product.name} côte d'ivoire`,
        },
        { property: "og:title", content: product.metaTitle },
        { property: "og:description", content: product.metaDescription },
        { property: "og:type", content: "product" },
        {
          property: "og:url",
          content: `${BASE_URL}/boutique-informatique/${product.category}/${product.slug}`,
        },
        {
          property: "og:image",
          content: `${BASE_URL}${product.image}`,
        },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:image",
          content: `${BASE_URL}${product.image}`,
        },
      ],
      links: [
        {
          rel: "canonical",
          href: `${BASE_URL}/boutique-informatique/${product.category}/${product.slug}`,
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: `${BASE_URL}${product.image}`,
            brand: {
              "@type": "Brand",
              name: product.category === "autodesk" ? "Autodesk" : product.category === "multimedia" ? (product.slug.startsWith("coreldraw") ? "Corel" : "Trimble") : product.category === "fortinet" ? "Fortinet" : "Microsoft",
            },
            offers: {
              "@type": "Offer",
              price: priceToNumber(product.price),
              priceCurrency: "XOF",
              availability: "https://schema.org/InStock",
              seller: {
                "@type": "Organization",
                name: "Voomnet Technology",
                url: BASE_URL,
              },
            },
          }),
        },
      ],
    };
  },
  component: ProduitPage,
});

function ProduitPage() {
  const { categorie, produit } = Route.useParams();
  const product = findProduct(categorie, produit);

  if (!product) {
    throw notFound();
  }

  const categoryName = findCategoryName(categorie);
  const related = getRelatedProducts(product);
  const whatsappText = encodeURIComponent(
    `Bonjour Voomnet, je souhaite commander : ${product.name} à ${product.price} F CFA`,
  );

  return (
    <main>
      {/* Hero breadcrumb */}
      <section className="relative overflow-hidden bg-brand-navy pt-32 pb-8 text-secondary-foreground sm:pt-36 sm:pb-10">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Fil d'Ariane"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-white/60"
          >
            <Link
              to="/boutique-informatique"
              className="transition-colors hover:text-white"
            >
              Boutique
            </Link>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
            <Link
              to={`/boutique-informatique/${categorie}`}
              className="transition-colors hover:text-white"
            >
              {categoryName}
            </Link>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-white/90">{product.name}</span>
          </nav>
          <Link
            to={`/boutique-informatique/${categorie}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Retour à {categoryName}
          </Link>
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
            Licence officielle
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

      {/* Product detail */}
      <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Image */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-white p-8">
              {product.badge && (
                <span
                  className={`absolute top-4 left-4 z-10 rounded-lg px-4 py-1.5 text-sm font-bold text-white ${product.badgeColor}`}
                >
                  {product.badge}
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <h1 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-primary">
                  {product.price}
                </span>
                <span className="text-lg font-medium text-muted-foreground">
                  F CFA
                </span>
                {product.period && (
                  <span className="text-sm text-muted-foreground">
                    {product.period}
                  </span>
                )}
              </div>

              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              {/* Features */}
              <div className="mt-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Caractéristiques
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/2250100949494?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-green-600/30 transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Commander via WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  Demander un devis
                </Link>
              </div>

              {/* Guarantees */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-muted p-3 text-xs font-medium text-muted-foreground">
                  <Shield
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  Licence officielle Microsoft
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-muted p-3 text-xs font-medium text-muted-foreground">
                  <BadgeCheck
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  Activation immédiate
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-muted p-3 text-xs font-medium text-muted-foreground">
                  <Truck
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  Livraison Côte d'Ivoire
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-muted p-3 text-xs font-medium text-muted-foreground">
                  <Headset
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  Support technique inclus
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-muted px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Produits similaires
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                  Autres {categoryName}
                </h2>
              </div>
              <Link
                to={`/boutique-informatique/${categorie}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                Voir tout
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/boutique-informatique/${p.category}/${p.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-square overflow-hidden bg-white p-6">
                    {p.badge && (
                      <span
                        className={`absolute top-3 left-3 z-10 rounded-lg px-3 py-1 text-xs font-bold text-white ${p.badgeColor}`}
                      >
                        {p.badge}
                      </span>
                    )}
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-sm font-bold text-foreground leading-snug">
                      {p.name}
                    </h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span className="font-display text-xl font-extrabold text-foreground">
                        {p.price}
                      </span>
                      <span className="text-sm font-medium text-muted-foreground">
                        F CFA
                      </span>
                      {p.period && (
                        <span className="text-xs text-muted-foreground">
                          {p.period}
                        </span>
                      )}
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      <ShoppingBag
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      Voir le produit
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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
              Devis gratuit sous 48h. Licences officielles Microsoft, livrées et
              activées par nos techniciens certifiés à Abidjan.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-primary shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                Contactez-nous
              </Link>
              <a
                href={`https://wa.me/2250100949494?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
