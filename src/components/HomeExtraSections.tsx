import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  Building2,
  Clock,
  Cloud,
  GraduationCap,
  Headset,
  Hotel,
  Landmark,
  LineChart,
  Lock,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Truck,
} from "lucide-react";

const PROCESS = [
  {
    step: "01",
    title: "Audit & cartographie",
    text: "Nous inventorions vos postes, serveurs, réseaux, licences et sauvegardes, puis identifions les risques prioritaires.",
  },
  {
    step: "02",
    title: "Plan d'action chiffré",
    text: "Vous recevez sous 48h ouvrées un plan clair : quick wins, budget, calendrier et niveaux de service (SLA).",
  },
  {
    step: "03",
    title: "Mise en œuvre",
    text: "Nos ingénieurs déploient l'infrastructure, sécurisent les accès, migrent vos données et documentent chaque étape.",
  },
  {
    step: "04",
    title: "Pilotage continu",
    text: "Supervision proactive, support 24/7, reporting mensuel et réunions de suivi pour faire évoluer votre SI.",
  },
];

const REASONS = [
  {
    icon: Headset,
    title: "Support IT 24/7 réellement joignable",
    text: "Une hotline locale à Abidjan, moins d'une heure de délai de prise en charge sur les urgences bloquantes.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité by design",
    text: "Durcissement des postes, pare-feu, antivirus managé, MFA, sauvegardes chiffrées et plan de reprise testé.",
  },
  {
    icon: Cloud,
    title: "Cloud & hébergement maîtrisés",
    text: "Microsoft 365, virtualisation, messagerie professionnelle et hébergement web performant, administrés par nos équipes.",
  },
  {
    icon: BadgeCheck,
    title: "Un interlocuteur unique",
    text: "Infogérance, matériel, licences, site web, référencement et formation réunis dans un seul contrat.",
  },
  {
    icon: LineChart,
    title: "Des résultats mesurables",
    text: "Indicateurs de disponibilité, tickets résolus, positions SEO et conversions : tout est suivi et partagé.",
  },
  {
    icon: Lock,
    title: "Confidentialité contractuelle",
    text: "Engagements de confidentialité, gestion rigoureuse des accès et traçabilité des interventions.",
  },
];

const SECTORS = [
  { icon: Landmark, label: "Banques & assurances" },
  { icon: Hotel, label: "Hôtellerie & restauration" },
  { icon: Truck, label: "Transport & logistique" },
  { icon: ShoppingCart, label: "Commerce & distribution" },
  { icon: Stethoscope, label: "Santé & cliniques" },
  { icon: Building2, label: "BTP & industrie" },
];

const FAQ = [
  {
    q: "Qu'est-ce que l'infogérance informatique et à qui s'adresse-t-elle ?",
    a: "L'infogérance consiste à confier tout ou partie de la gestion de votre système d'information à un prestataire spécialisé. Voomnet Technology accompagne les PME comme les grandes entreprises en Côte d'Ivoire, de 5 à plus de 200 postes, avec des contrats adaptés à la taille du parc.",
  },
  {
    q: "Intervenez-vous sur site à Abidjan et en régions ?",
    a: "Oui. Nos ingénieurs interviennent sur site à Abidjan (Cocody, Plateau, Zone 4, Yopougon…) et se déplacent en régions selon le contrat. La majorité des incidents est cependant résolue à distance en quelques minutes.",
  },
  {
    q: "Combien coûte un contrat d'infogérance ?",
    a: "Le tarif dépend du nombre de postes et serveurs, du périmètre (support, sécurité, cloud, sauvegarde) et des horaires de couverture. Chaque devis est établi après un audit gratuit et vous est transmis sous 48h ouvrées.",
  },
  {
    q: "Créez-vous aussi des sites web et des boutiques en ligne ?",
    a: "Oui. Nous concevons des sites vitrines et des plateformes e-commerce performantes, hébergées et sécurisées, puis nous travaillons leur visibilité via le SEO, le SEA et les nouveaux canaux GEO, IAO et GOA.",
  },
  {
    q: "Proposez-vous des formations pour nos équipes ?",
    a: "Voomnet Formation dispense des programmes certifiants sur deux pôles : Technologie & digital (bureautique, cybersécurité, réseaux, web) et Hôtellerie & restauration (service en salle, cuisine, étage).",
  },
];

export function HomeExtraSections() {
  return (
    <>
      <section className="bg-card px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Notre méthode
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              Quatre étapes pour reprendre le contrôle de votre informatique
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              Une démarche éprouvée, transparente et documentée, du premier audit au pilotage quotidien de votre
              système d&#x27;information.
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item) => (
              <li
                key={item.step}
                className="relative rounded-2xl border border-border bg-background p-7 shadow-sm"
              >
                <span className="font-display text-4xl font-extrabold text-primary/25">{item.step}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
              Pourquoi Voomnet Technology
            </span>
            <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
              L&#x27;ESN qui allie proximité locale et exigence internationale
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((reason) => (
              <article
                key={reason.title}
                className="rounded-2xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <reason.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy px-4 py-20 text-secondary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Secteurs accompagnés
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold sm:text-4xl">
                Des solutions IT pensées pour votre métier
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-secondary-foreground/75">
                Chaque secteur a ses contraintes : continuité de service, conformité, saisonnalité ou mobilité des
                équipes. Nous adaptons l&#x27;architecture, les sauvegardes et les niveaux de service à votre réalité
                opérationnelle.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/infogerance"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
                >
                  Voir les domaines d&#x27;intervention
                </Link>
                <a
                  href="tel:+2250100949494"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-secondary-foreground transition-colors hover:bg-white/10"
                >
                  <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
                  +225 01 00 94 94 94
                </a>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-4">
              {SECTORS.map((sector) => (
                <li
                  key={sector.label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold"
                >
                  <sector.icon className="h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                  {sector.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div>
              <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">
                Questions fréquentes
              </span>
              <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Vos questions sur nos services IT
              </h2>
              <p className="mt-4 text-muted-foreground">
                Une autre question ? <Link to="/contact" className="font-semibold text-primary hover:underline">Écrivez-nous</Link>{" "}
                ou appelez-nous, un ingénieur vous répond.
              </p>
            </div>
            <div className="lg:col-span-2">
              <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {FAQ.map((item) => (
                  <div key={item.q} className="p-6">
                    <dt className="font-display text-base font-bold text-foreground">{item.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-border bg-background p-10 text-center shadow-xl sm:p-14">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Clock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
            Un audit gratuit de votre infrastructure, un devis sous 48h
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground">
            Décrivez-nous votre parc informatique, vos priorités et vos contraintes budgétaires : nous revenons vers
            vous avec un plan d&#x27;action concret et chiffré.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              Demander mon audit gratuit
            </Link>
            <Link
              to="/formation"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
              Découvrir nos formations
            </Link>
            <Link
              to="/web-seo"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-7 py-3.5 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Search className="h-4 w-4 text-primary" aria-hidden="true" />
              Booster ma visibilité
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export const HOME_FAQ = FAQ;
