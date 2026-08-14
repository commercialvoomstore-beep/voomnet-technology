import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SEO_SERVICES } from "@/data/seo-services";

export function SeoServicesGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {SEO_SERVICES.map((service) => (
        <Link
          key={service.slug}
          to="/Web-SEO/$service"
          params={{ service: service.slug }}
          className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
        >
          <div className="mb-4 inline-flex w-fit items-center justify-center rounded-lg bg-primary px-3 py-1.5 font-display text-sm font-extrabold tracking-wide text-primary-foreground">
            {service.badge}
          </div>
          <h3 className="mb-2 font-display text-lg font-bold text-foreground group-hover:text-primary">{service.name}</h3>
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            En savoir plus <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
