import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/nos-services", label: "Nos services" },
  { href: "/boutiques", label: "Nos Partenaires" },
  { href: "/boutique-informatique", label: "Boutique" },
  { href: "/formation", label: "Formation" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-border bg-background shadow-md dark:border-white/10 dark:bg-brand-navy"
            : "border-transparent bg-background/95 backdrop-blur-md dark:bg-brand-navy/95"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl gap-3 items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex flex-shrink-0 items-center"
            aria-label="Voomnet Technology - Accueil"
          >
            <img
              alt="Voomnet Technology"
              width={260}
              height={84}
              className="h-13 w-auto sm:h-15 dark:brightness-0 dark:invert"
              src="/images/logo-voomnet-technology.png"
            />
          </Link>
          <nav className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`rounded-md px-1 py-2 text-[14.5px] 2xl:px-1.5 font-medium whitespace-nowrap transition-colors ${
                  pathname === item.href
                    ? "text-primary dark:text-primary"
                    : "text-muted-foreground hover:text-primary dark:text-secondary-foreground/80 dark:hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <a
              href="tel:+2250100949494"
              className="hidden items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary dark:text-secondary-foreground dark:hover:text-primary xl:flex whitespace-nowrap"
              aria-label="Appeler Voomnet Technology"
            >
              <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="hidden 2xl:inline">+225 01 00 94 94 94</span>
            </a>
            <Link
              to="/contact"
              className="whitespace-nowrap rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/85"
            >
              Demander un devis
            </Link>
          </div>
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex items-center justify-center rounded-md p-2 text-foreground dark:text-secondary-foreground xl:hidden"
          >
            {open ? (
              <X className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Menu className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>
      <div
        className={`fixed bottom-0 left-0 right-0 top-24 z-40 bg-background/80 backdrop-blur-2xl transition-opacity dark:bg-brand-navy/80 xl:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-[calc(100vh-6rem)] flex-col gap-1 overflow-y-auto px-4 py-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                pathname === item.href
                  ? "bg-primary/15 text-primary"
                  : "text-foreground hover:bg-muted/60 dark:text-secondary-foreground dark:hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="tel:+2250100949494"
            className="mt-4 flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground dark:text-secondary-foreground"
          >
            <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
            +225 01 00 94 94 94
          </a>
          <Link
            to="/contact"
            className="mt-2 rounded-lg bg-primary px-4 py-3 text-center text-base font-semibold text-primary-foreground shadow-md"
          >
            Demander un devis
          </Link>
        </nav>
      </div>
    </>
  );
}
