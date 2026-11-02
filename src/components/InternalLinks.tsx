import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

type InternalLink = {
  to: string;
  title: string;
  description: string;
};

const ALL_LINKS: InternalLink[] = [
  {
    to: "/infogerance",
    title: "Infogérance informatique",
    description: "Gestion complète de votre parc IT, support 24/7, cybersécurité et cloud à Abidjan.",
  },
  {
    to: "/web-seo",
    title: "Web, e-commerce & SEO",
    description: "Sites vitrines, boutiques en ligne et acquisition SEO, SEA, GEO, IAO, GOA.",
  },
  {
    to: "/infrastructure-reseaux",
    title: "Infrastructure & réseaux",
    description: "Installation réseau, câblage Cat6A, fibre optique, Wi-Fi entreprise, baies et maintenance réseau.",
  },
  {
    to: "/interconnexion-sites",
    title: "Interconnexion de sites",
    description: "VPN site à site, liaisons point à point et radio, réseau multi-sites et Starlink entreprise.",
  },
  {
    to: "/internet-par-satellite",
    title: "Internet par satellite",
    description: "Starlink entreprise, VSAT, Internet chantier BTP, backup satellite et connexion zone rurale en Côte d'Ivoire.",
  },
  {
    to: "/telephonie-entreprise",
    title: "Téléphonie d'entreprise",
    description: "Téléphonie IP et VoIP, installation IPBX, standard téléphonique IP et téléphonie DECT.",
  },
  {
    to: "/videosurveillance",
    title: "Vidéosurveillance",
    description: "Caméras IP, installation CCTV, enregistreur NVR, surveillance à distance et maintenance.",
  },
  {
    to: "/controle-acces",
    title: "Contrôle d'accès",
    description: "Contrôle d'accès biométrique, badges, badgeuse, serrure électrique et contrôle d'accès IP.",
  },
  {
    to: "/alarme-anti-intrusion",
    title: "Alarme anti-intrusion",
    description: "Installation d'alarme maison et entreprise, détecteurs de mouvement et alarme périmétrique.",
  },
  {
    to: "/securite-incendie",
    title: "Sécurité incendie",
    description: "Détection incendie, centrale, détecteurs de fumée et thermiques, alarme et maintenance.",
  },
  {
    to: "/serveurs-systemes",
    title: "Serveurs & systèmes",
    description: "Serveurs Windows et Linux, virtualisation, NAS, sauvegarde, cybersécurité, firewall et VPN.",
  },
  {
    to: "/microsoft-365",
    title: "Microsoft 365",
    description: "Licences Microsoft 365, messagerie professionnelle, Teams et OneDrive, déployés et supportés à Abidjan.",
  },
  {
    to: "/developpement-application",
    title: "Développement d'applications",
    description: "Applications mobiles Android/iOS, web et logiciels de gestion sur mesure à Abidjan : React Native, Flutter, Laravel.",
  },
  {
    to: "/boutiques",
    title: "Nos Partenaires & marques",
    description: "8 partenaires en ligne et 51 marques phares distribuées en Côte d'Ivoire.",
  },
  {
    to: "/formation",
    title: "Voomnet Formation",
    description: "Pôles Technologie & digital et Hôtellerie & restauration, certifiants et pratiques.",
  },
  {
    to: "/a-propos",
    title: "À propos de Voomnet",
    description: "Notre ESN, notre méthode et nos engagements auprès des entreprises ivoiriennes.",
  },
  {
    to: "/contact",
    title: "Demander un devis",
    description: "Audit gratuit et devis détaillé sous 48h ouvrées, partout en Côte d'Ivoire.",
  },
];

export function InternalLinks({
  currentPath,
  title = "Poursuivez votre visite",
  description = "Explorez les autres expertises de Voomnet Technology.",
  limit = 6,
  relatedPaths,
}: {
  currentPath: string;
  title?: string;
  description?: string;
  limit?: number;
  relatedPaths?: string[];
}) {
  const others = ALL_LINKS.filter((link) => link.to !== currentPath);
  let links: InternalLink[];
  if (relatedPaths && relatedPaths.length > 0) {
    const related = relatedPaths
      .map((p) => others.find((l) => l.to === p))
      .filter((l): l is InternalLink => l != null);
    const rest = others.filter((l) => !relatedPaths.includes(l.to));
    links = [...related, ...rest].slice(0, limit);
  } else {
    links = others.slice(0, limit);
  }

  return (
    <section className="border-t border-border bg-muted/40 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">{title}</h2>
          <p className="mt-3 text-muted-foreground">{description}</p>
        </div>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span className="flex items-center justify-between gap-3 font-display text-lg font-bold text-foreground">
                  {link.title}
                  <ArrowUpRight
                    className="h-4 w-4 flex-shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{link.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
