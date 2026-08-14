import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, PhoneCall } from "lucide-react";
import type { ReactNode } from "react";

export type DetailSection = { title: string; items: string[] };

type Crumb = { label: string; to: string };

export function DetailPage({
  kicker,
  title,
  headline,
  summary,
  intro,
  sections,
  crumbs,
  backLabel,
  backTo,
  children,
}: {
  kicker: string;
  title: string;
  headline?: string;
  summary: string;
  intro: string;
  sections: DetailSection[];
  crumbs: Crumb[];
  backLabel: string;
  backTo: string;
  children?: ReactNode;
}) {
  return (
    <main>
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
          <nav aria-label="Fil d'Ariane" className="mb-5 flex flex-wrap items-center justify-center gap-2 text-xs text-secondary-foreground/60">
            {crumbs.map((c, i) => (
              <span key={c.to} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                <Link to={c.to} className="transition-colors hover:text-primary">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
          <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            {kicker}
          </span>
          <h1 className="text-balance font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          {headline ? (
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">{headline}</p>
          ) : null}
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 lg:px-8 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-pretty text-lg leading-relaxed text-foreground">{summary}</p>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{intro}</p>

          {sections.map((section) => (
            <div key={section.title} className="mt-12">
              <h2 className="mb-6 border-b border-border pb-4 font-display text-2xl font-bold text-foreground">{section.title}</h2>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                    <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {children}

          <div className="mt-12">
            <Link
              to={backTo}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {backLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">Parlons de votre besoin</h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              Nos équipes vous répondent et construisent avec vous une solution adaptée à votre organisation et à votre budget.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+2250501667171"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 05 01 66 71 71
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
