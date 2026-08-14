import { BRANDS } from "@/data/brands";

const SHOPS = [
  { label: "Magasin Informatique", href: "https://www.magasininformatique.ci/marques" },
  { label: "Voomstore", href: "https://www.voomstore.ci/fabricants" },
  { label: "Le Grand Bâtiment", href: "https://www.legrandbatiment.ci/marques" },
  { label: "Groupes Électrogènes", href: "https://www.groupeselectrogenes.ci/marques" },
  { label: "Licences", href: "https://www.licences.ci/marques" },
  { label: "Onduleurs", href: "https://www.onduleurs.ci/marques" },
];

const ROWS = 3;

function chunk<T>(items: T[], rows: number) {
  const size = Math.ceil(items.length / rows);
  return Array.from({ length: rows }, (_, i) => items.slice(i * size, (i + 1) * size));
}

export function BrandsSlider() {
  const rows = chunk(BRANDS, ROWS);

  return (
    <section className="overflow-hidden bg-muted px-0 py-20">
      <div className="mx-auto mb-12 max-w-3xl px-4 text-center sm:px-6">
        <span className="mb-4 inline-block text-sm font-bold uppercase tracking-wider text-primary">Marques &amp; partenaires</span>
        <h2 className="text-balance font-display text-3xl font-extrabold text-foreground sm:text-4xl">
          Plus de {BRANDS.length} marques distribuées par Voomnet Technology
        </h2>
        <p className="mt-4 text-muted-foreground">
          Informatique, énergie, bâtiment, sécurité et licences logicielles : nos boutiques spécialisées référencent les grands
          constructeurs et éditeurs disponibles en Côte d&#x27;Ivoire.
        </p>
      </div>

      <div className="space-y-5">
        {rows.map((row, index) => (
          <div key={index} className="brand-marquee group">
            <div
              className="brand-marquee-track"
              style={{
                animationDirection: index % 2 === 1 ? "reverse" : "normal",
                animationDuration: `${60 + index * 12}s`,
              }}
            >
              {[...row, ...row].map((brand, i) => (
                <a
                  key={`${brand.name}-${i}`}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={brand.name}
                  className="flex h-24 w-40 flex-shrink-0 items-center justify-center rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    loading="lazy"
                    decoding="async"
                    width={140}
                    height={70}
                    className="max-h-14 w-auto max-w-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3 px-4 sm:px-6">
        {SHOPS.map((shop) => (
          <a
            key={shop.href}
            href={shop.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Marques {shop.label}
          </a>
        ))}
      </div>
    </section>
  );
}
