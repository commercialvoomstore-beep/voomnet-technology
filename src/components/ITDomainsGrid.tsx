import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChartLine,
  Cloud,
  CloudUpload,
  Database,
  Headset,
  ListChecks,
  Network,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { IT_DOMAINS } from "@/data/it-domains";

const ICONS: Record<string, typeof Network> = {
  "Gestion-d-infrastructure": Network,
  "Support-&-maintenance": Headset,
  "Sécurité-&-cybersécurité": ShieldCheck,
  "Sauvegarde-&-PRA-PCA": CloudUpload,
  "Cloud-&-hébergement": Cloud,
  "Gestion-applicative": Database,
  "Audit-&-conseil-SI": ChartLine,
  "Gestion-de-projet-IT": ListChecks,
  "Téléphonie-IP-d-entreprise": PhoneCall,
};

export function ITDomainsGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {IT_DOMAINS.map((domain) => {
        const Icon = ICONS[domain.slug] ?? Network;
        return (
          <Link
            key={domain.slug}
            to="/Infogerance/$domaine"
            params={{ domaine: domain.slug }}
            className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mb-2 font-display text-lg font-bold text-foreground group-hover:text-primary">{domain.name}</h3>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{domain.summary}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              En savoir plus <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
