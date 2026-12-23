import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Starlink Abidjan & Côte d'Ivoire : kit en stock, installation, abonnement",
  description: "Starlink en Côte d'Ivoire : kit disponible en stock à Abidjan, installation professionnelle et abonnement Internet par satellite. Internet haut débit partout.",
  keywords: "Starlink Abidjan, Starlink Côte d'Ivoire, Internet par satellite, kit Starlink, installation satellite, Internet rural",
  openGraph: {
    title: "Starlink Abidjan & Côte d'Ivoire : kit en stock, installation, abonnement",
    description: "Starlink en Côte d'Ivoire : kit disponible en stock à Abidjan, installation professionnelle et abonnement Internet par satellite. Internet haut débit partout.",
    type: "website",
    url: "https://voomnettechnology.ci/internet-par-satellite",
    images: ["https://voomnettechnology.ci/images/hero-datacenter.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://voomnettechnology.ci/images/hero-datacenter.jpg"],
  },
  alternates: {
    canonical: "https://voomnettechnology.ci/internet-par-satellite",
  },
};

export default function InternetSatelliteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
