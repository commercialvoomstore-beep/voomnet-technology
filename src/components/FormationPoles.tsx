import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { FORMATION_POLES } from "@/data/formation";

export function FormationPoles() {
  return (
    <div className="space-y-14">
      {FORMATION_POLES.map((pole) => (
        <div key={pole.slug}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/Formation/$pole"
              params={{ pole: pole.slug }}
              className="group inline-flex items-center gap-2 font-display text-xl font-bold text-foreground transition-colors hover:text-primary"
            >
              {pole.name}
              <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link
              to="/Formation/$pole"
              params={{ pole: pole.slug }}
              className="rounded-xl border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary"
            >
              Découvrir le pôle
            </Link>
          </div>
          <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">{pole.summary}</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pole.modules.map((module) => (
              <Link
                key={module.slug}
                to="/Formation/$pole/$module"
                params={{ pole: pole.slug, module: module.slug }}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="flex-1 font-medium text-foreground group-hover:text-primary">{module.name}</span>
                <ArrowRight
                  className="h-4 w-4 flex-shrink-0 text-primary opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
