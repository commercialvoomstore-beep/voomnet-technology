import { Link } from "@tanstack/react-router";
import { ArrowRight, type LucideIcon, PhoneCall, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { FaqList } from "@/components/FaqList";
import { InternalLinks } from "@/components/InternalLinks";
import type { FaqEntry, NetworkService } from "@/data/infrastructure-reseaux";

type Card = { title: string; description: string };

export function ServiceHubPage({
  kicker,
  title,
  intro,
  heroCta,
  image,
  imageAlt,
  aboutTitle,
  about,
  servicesTitle,
  services,
  basePath,
  icons,
  strengths,
  stepsTitle,
  steps,
  faq,
  ctaTitle,
  ctaText,
  relatedPaths,
}: {
  kicker: string;
  title: string;
  intro: string;
  heroCta: string;
  image: string;
  imageAlt: string;
  aboutTitle: string;
  about: ReactNode;
  servicesTitle: string;
  services: NetworkService[];
  basePath: string;
  icons: Record<string, LucideIcon>;
  strengths: Card[];
  stepsTitle: string;
  steps: Card[];
  faq: FaqEntry[];
  ctaTitle: string;
  ctaText: string;
  relatedPaths?: string[];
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
        ></div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            {kicker}
          </span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">
            {intro}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              {heroCta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+2250100949494"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold transition-colors hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00 94 94 94
            </a>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              width={1408}
              height={912}
              className="h-auto w-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold text-foreground">{aboutTitle}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{about}</div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              {servicesTitle}
            </h2>
            <p className="mt-4 text-muted-foreground">
              Choisissez un service pour découvrir notre approche, nos prestations et les réponses à
              vos questions.
            </p>
          </div>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = icons[service.slug] ?? ShieldCheck;
              return (
                <li key={service.slug}>
                  <Link
                    to={`${basePath}/${service.slug}` as string}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                  >
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary">
                      {service.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      En savoir plus <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Pourquoi choisir Voomnet Technology ?
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            {stepsTitle}
          </h2>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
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

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Questions fréquentes
          </h2>
          <FaqList faq={faq} />
        </div>
      </section>

      <section className="bg-background px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground shadow-xl sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 15%, oklch(1 0 0 / 0.25), transparent 45%)",
            }}
            aria-hidden="true"
          ></div>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-bold sm:text-4xl">
              {ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-primary-foreground/85">
              {ctaText}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3.5 font-semibold text-secondary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
              >
                Demander un devis <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:+2250100949494"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> +225 01 00 94 94 94
              </a>
            </div>
          </div>
        </div>
      </section>

      <InternalLinks currentPath={basePath} relatedPaths={relatedPaths} />
    </main>
  );
}

export function InlineLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="font-semibold text-primary hover:underline">
      {children}
    </Link>
  );
}
