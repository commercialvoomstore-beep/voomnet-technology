import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Infogérance & Services IT à Abidjan, Côte d'Ivoire",
  description:
    "Votre ESN partenaire en Côte d'Ivoire : infogérance, cybersécurité, cloud, sauvegarde, création de sites web e-commerce, référencement SEO/SEA et formation IT à Abidjan.",
  authors: [{ name: "Entreprise Informatique Abidjan" }],
  openGraph: {
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@voomnet",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Suspense><SiteHeader /></Suspense>
        {children}
        <Suspense><SiteFooter /></Suspense>
        <WhatsAppButton />
      </body>
    </html>
  );
}
