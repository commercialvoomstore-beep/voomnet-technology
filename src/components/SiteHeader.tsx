import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/infogerance", label: "Infogérance" },
  { href: "/web-seo", label: "Web & SEO" },
  { href: "/boutiques", label: "Boutiques" },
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
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-background/90 shadow-sm backdrop-blur-md"
          : "border-transparent bg-background/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex flex-shrink-0 items-center" aria-label="Voomnet Technology - Accueil">
          <img
            alt="Voomnet Technology"
            width={220}
            height={72}
            className="h-10 w-auto sm:h-11"
            src="/images/logo-voomnet-technology.png"
          />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname === item.href ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+2252722522536"
            className="hidden items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary xl:flex"
          >
            <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
            +225 27 22 52 25 36
          </a>
          <Link
            to="/contact"
            className="rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Demander un devis
          </Link>
        </div>
        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex items-center justify-center rounded-md p-2 text-foreground lg:hidden"
        >
          {open ? <Menu className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          <X className="hidden" aria-hidden="true" />
        </button>
      </div>
      <div
        className={`fixed inset-0 top-18 z-40 bg-background/95 backdrop-blur-md transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex h-[calc(100vh-4.5rem)] flex-col gap-1 overflow-y-auto px-4 py-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                pathname === item.href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="tel:+2252722522536"
            className="mt-4 flex items-center gap-2 rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground"
          >
            <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
            +225 27 22 52 25 36
          </a>
          <Link
            to="/contact"
            className="mt-2 rounded-lg bg-primary px-4 py-3 text-center text-base font-semibold text-primary-foreground shadow-md"
          >
            Demander un devis
          </Link>
        </nav>
      </div>
    </header>
  );
}
