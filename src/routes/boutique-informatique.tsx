import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Cpu,
  HardDrive,
  Headset,
  Laptop,
  Monitor,
  Network,
  PhoneCall,
  Printer,
  Server,
  Shield,
  ShoppingCart,
  Truck,
  Wifi,
} from "lucide-react";
import { InternalLinks } from "@/components/InternalLinks";

const BASE_URL = "https://voomnettechnology.ci";
const TITLE =
  "Boutique Informatique Abidjan - PC, Serveurs, Microsoft 365 & Réseau";
const DESCRIPTION =
  "Boutique informatique à Abidjan : PC, serveurs, onduleurs, Microsoft 365 dès 639 000 F CFA (Business Basic, Standard, Premium), réseau et sécurité. Livraison et installation en Côte d'Ivoire.";

export const Route = createFileRoute("/boutique-informatique")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "boutique informatique abidjan, magasin informatique abidjan, matériel informatique abidjan, achat ordinateur abidjan, pc entreprise côte d'ivoire, serveur informatique abidjan, onduleur abidjan, fournisseur informatique abidjan, vente matériel réseau abidjan, équipement IT côte d'ivoire",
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

const CATEGORIES = [
  {
    icon: Laptop,
    name: "Ordinateurs & PC portables",
    description:
      "PC portables professionnels, stations de travail, PC de bureau et tout-en-un. Marques HP, Dell, Lenovo, Asus. Configurations sur mesure pour votre activité.",
    examples: [
      "PC portable HP ProBook & EliteBook",
      "Dell Latitude & OptiPlex",
      "Lenovo ThinkPad & ThinkCentre",
      "Stations de travail CAO/DAO",
      "Mini PC et Thin Client",
    ],
  },
  {
    icon: Server,
    name: "Serveurs & stockage",
    description:
      "Serveurs rack et tour pour PME et grandes entreprises. NAS Synology et QNAP, disques durs et SSD. Dimensionnement et installation inclus.",
    examples: [
      "Serveurs Dell PowerEdge",
      "HPE ProLiant",
      "NAS Synology & QNAP",
      "Disques SSD et HDD entreprise",
      "Baies de stockage",
    ],
  },
  {
    icon: Network,
    name: "Réseau & câblage",
    description:
      "Switches, routeurs, points d'accès Wi-Fi, câbles Cat6/Cat6A, baies de brassage, panneaux de brassage et fibre optique pour entreprise.",
    examples: [
      "Switches Cisco, HP Aruba, TP-Link",
      "Routeurs et firewalls",
      "Points d'accès Wi-Fi Ubiquiti, Ruckus",
      "Câbles réseau Cat6 et Cat6A",
      "Baies et panneaux de brassage",
    ],
  },
  {
    icon: Shield,
    name: "Sécurité & vidéosurveillance",
    description:
      "Caméras IP, enregistreurs NVR, contrôle d'accès biométrique, alarmes anti-intrusion et détection incendie. Installation complète.",
    examples: [
      "Caméras IP Hikvision, Dahua",
      "Enregistreurs NVR 4 à 32 voies",
      "Lecteurs biométriques",
      "Alarmes et détecteurs",
      "Centrales incendie",
    ],
  },
  {
    icon: HardDrive,
    name: "Onduleurs & énergie",
    description:
      "Onduleurs en ligne et line-interactive pour protéger vos équipements contre les coupures et les surtensions. Batteries et régulateurs de tension.",
    examples: [
      "Onduleurs APC, Eaton, CyberPower",
      "UPS rack et tour",
      "Batteries de remplacement",
      "Régulateurs de tension",
      "Prises parafoudre",
    ],
  },
  {
    icon: Printer,
    name: "Imprimantes & périphériques",
    description:
      "Imprimantes laser et jet d'encre, multifonctions, scanners, vidéoprojecteurs, écrans et accessoires pour le bureau.",
    examples: [
      "Imprimantes HP LaserJet & OfficeJet",
      "Multifonctions Brother, Canon",
      "Scanners professionnels",
      "Vidéoprojecteurs Epson, BenQ",
      "Écrans et claviers",
    ],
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

const AVANTAGES = [
  {
    icon: BadgeCheck,
    title: "Produits authentiques",
    description:
      "Matériel neuf, garanti constructeur, importé directement auprès des distributeurs officiels. Pas de contrefaçon, pas de reconditionné non signalé.",
  },
  {
    icon: Headset,
    title: "Conseil d'experts IT",
    description:
      "Nos ingénieurs réseau et systèmes dimensionnent votre matériel selon vos besoins réels. Pas de sur-équipement, pas de sous-équipement.",
  },
  {
    icon: Truck,
    title: "Livraison à Abidjan",
    description:
      "Livraison sur site à Abidjan et envoi dans toute la Côte d'Ivoire. Installation et mise en service par nos techniciens certifiés.",
  },
  {
    icon: ShoppingCart,
    title: "Paiement en francs CFA",
    description:
      "Facturation en XOF, paiement par virement, chèque ou Mobile Money (Orange Money, Wave, MTN). Pas de frais cachés ni de conversion.",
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
    a: "Chez Voomnet Technology : Microsoft 365 Business Basic à 639 000 F CFA, Business Premium à 1 129 000 F CFA et Business Standard à 2 489 000 F CFA par utilisateur et par an. Licences officielles Microsoft avec Outlook, Teams, Word, Excel, PowerPoint, OneDrive et SharePoint. Activation immédiate et support technique inclus.",
  },
];

function BoutiqueInformatiquePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy pt-32 pb-16 text-secondary-foreground sm:pt-36 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            Boutique Informatique
          </span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Boutique informatique pour entreprises à Abidjan
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            Matériel informatique professionnel en Côte d&#x27;Ivoire :
            ordinateurs, serveurs, réseau, onduleurs, sécurité et logiciels.
            Vente, installation et maintenance par des experts IT à Abidjan.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              Demander un devis gratuit{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+2250100949494"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00
              94 94 94
            </a>
          </div>
        </div>
      </section>

      {/* Intro + image */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src="/images/team-it-abidjan.jpg"
              alt="Boutique informatique et équipe technique Voomnet Technology à Abidjan"
              loading="lazy"
              decoding="async"
              width={1408}
              height={912}
              className="h-auto w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold text-foreground">
              Votre fournisseur informatique de confiance à Abidjan
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Voomnet Technology n&#x27;est pas un simple revendeur de matériel
              informatique. Nous sommes une ESN (Entreprise de Services du
              Numérique) qui vend, installe, configure et maintient tout votre
              parc informatique. De l&#x27;ordinateur portable au serveur rack,
              du câblage réseau à la vidéosurveillance, nous équipons les
              entreprises à Abidjan et dans toute la Côte d&#x27;Ivoire.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Nos ingénieurs dimensionnent votre matériel selon vos besoins
              réels : nombre d&#x27;utilisateurs, applications métiers,
              contraintes de sécurité et budget. Vous achetez ce qu&#x27;il
              vous faut, ni plus ni moins.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://voomstore.ci"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Boutique en ligne
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Devis sur mesure
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Microsoft 365 — Offres vedettes */}
      <section className="bg-gradient-to-b from-background to-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              Licences Microsoft 365
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Microsoft 365 pour entreprises à Abidjan
            </h2>
            <p className="mt-4 text-muted-foreground">
              Licences officielles Microsoft, activation immédiate, support
              technique inclus. Paiement en francs CFA.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Business Basic */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-video overflow-hidden bg-white flex items-center justify-center p-6">
                <img
                  src="/images/microsoft-365-business-basic.webp"
                  alt="Microsoft 365 Business Basic - Outlook, Exchange, Teams, SharePoint, OneDrive à Abidjan"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={800}
                  className="h-full w-auto max-h-full object-contain"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Microsoft 365 Business Basic
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Messagerie Outlook, Teams, Word, Excel et PowerPoint en ligne,
                  OneDrive 1 To et SharePoint. Idéal pour les PME à Abidjan.
                </p>
                <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                  <p className="text-sm font-medium text-muted-foreground">
                    Tarif annuel par utilisateur
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                    639 000 <span className="text-xl">F CFA</span>
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/logiciel-office-365"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    En savoir plus{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Devis gratuit
                  </Link>
                </div>
              </div>
            </div>
            {/* Business Standard */}
            <div className="overflow-hidden rounded-3xl border border-primary bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-video overflow-hidden bg-white flex items-center justify-center p-8">
                <img
                  src="/images/microsoft-365-business-standard.webp"
                  alt="Microsoft 365 Business Standard - Suite complète pour entreprises à Abidjan"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={800}
                  className="h-full w-auto max-h-full object-contain"
                />
              </div>
              <div className="p-7">
                <div className="mb-2 inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  Recommandé
                </div>
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Microsoft 365 Business Standard
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Toutes les applications Office en version bureau (Word, Excel,
                  PowerPoint, Outlook) + Teams, OneDrive 1 To, SharePoint et
                  Exchange. La formule complète pour les entreprises.
                </p>
                <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                  <p className="text-sm font-medium text-muted-foreground">
                    Tarif annuel par utilisateur
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                    2 489 000 <span className="text-xl">F CFA</span>
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/logiciel-office-365"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    En savoir plus{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Devis gratuit
                  </Link>
                </div>
              </div>
            </div>
            {/* Business Premium */}
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <div className="aspect-video overflow-hidden bg-white flex items-center justify-center p-6">
                <img
                  src="/images/microsoft-365-business-premium.webp"
                  alt="Microsoft 365 Business Premium - Office 365 Enterprise E3 pour entreprises à Abidjan"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={800}
                  className="h-full w-auto max-h-full object-contain"
                />
              </div>
              <div className="p-7">
                <div className="mb-2 inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                  Sécurité avancée
                </div>
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  Microsoft 365 Business Premium
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Sécurité avancée, gestion des appareils, protection contre les
                  menaces et toutes les applications Office en version bureau.
                  Idéal pour les entreprises soucieuses de la cybersécurité.
                </p>
                <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                  <p className="text-sm font-medium text-muted-foreground">
                    Tarif annuel par utilisateur
                  </p>
                  <p className="mt-1 font-display text-4xl font-extrabold text-primary">
                    1 129 000 <span className="text-xl">F CFA</span>
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/logiciel-office-365"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    En savoir plus{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    Devis gratuit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catégories de produits */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Notre catalogue de matériel informatique
            </h2>
            <p className="mt-4 text-muted-foreground">
              Équipement professionnel neuf et garanti, disponible à Abidjan
              et livrable dans toute la Côte d&#x27;Ivoire.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <article
                key={cat.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <cat.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cat.description}
                </p>
                <ul className="mt-4 flex-1 space-y-1.5">
                  {cat.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {ex}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Pourquoi acheter chez Voomnet Technology ?
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {AVANTAGES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos boutiques en ligne */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Nos boutiques en ligne
            </h2>
            <p className="mt-4 text-muted-foreground">
              6 plateformes e-commerce spécialisées, opérées par Voomnet
              Technology, pour commander votre matériel en ligne.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BOUTIQUES.map((b) => (
              <a
                key={b.name}
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-4 flex h-14 items-center">
                  {b.logoBg ? (
                    <span className="flex items-center rounded-lg bg-brand-navy px-3 py-2">
                      <img
                        src={b.logo}
                        alt={`Logo ${b.name}`}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-auto object-contain"
                      />
                    </span>
                  ) : (
                    <img
                      src={b.logo}
                      alt={`Logo ${b.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-auto max-w-[160px] object-contain"
                    />
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                  {b.name}
                </h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">
                  {b.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Visiter la boutique
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Comment commander */}
      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Comment commander votre matériel informatique ?
          </h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Décrivez vos besoins",
                description:
                  "Par téléphone, WhatsApp, e-mail ou via notre formulaire de contact. Précisez le nombre d'utilisateurs et vos applications métiers.",
              },
              {
                title: "Recevez votre devis",
                description:
                  "Devis détaillé en francs CFA sous 48h ouvrées, avec le matériel recommandé par nos ingénieurs et les options disponibles.",
              },
              {
                title: "Commandez & payez",
                description:
                  "Validation du devis, paiement par virement, Mobile Money ou chèque. Nous commandons votre matériel auprès des distributeurs.",
              },
              {
                title: "Livraison & installation",
                description:
                  "Livraison sur site à Abidjan, installation et configuration par nos techniciens. Formation de vos équipes incluse.",
              },
            ].map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm"
              >
                <span className="font-display text-5xl font-extrabold text-primary/15">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-10 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Questions fréquentes — Boutique informatique
          </h2>
          <div className="space-y-4">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-border bg-card p-6 shadow-sm open:border-primary"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-foreground">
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
      <section className="bg-background px-4 pb-20 sm:px-6 lg:px-8">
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
              Équipez votre entreprise avec du matériel de qualité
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
                Demander un devis{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/2250100949494?text=Bonjour%20Voomnet%20Technology%2C%20je%20souhaite%20un%20devis%20mat%C3%A9riel%20informatique."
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
