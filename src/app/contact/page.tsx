import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Devis Informatique Gratuit Abidjan - Contact & Support IT",
  description:
    "Demandez un devis gratuit pour vos projets IT à Abidjan : réseau, serveur, caméra, alarme, Microsoft 365. Réponse sous 48h, support technique 24/7 en Côte d'Ivoire.",
  keywords:
    "contact entreprise informatique, devis infogérance Abidjan, audit informatique Côte d'Ivoire, support IT 24/7 Abidjan, prestataire informatique Cocody",
  openGraph: {
    title: "Devis Informatique Gratuit Abidjan - Contact & Support IT",
    description:
      "Demandez un devis gratuit pour vos projets IT à Abidjan : réseau, serveur, caméra, alarme, Microsoft 365. Réponse sous 48h, support technique 24/7 en Côte d'Ivoire.",
    type: "website",
    url: "https://voomnettechnology.ci/contact",
    images: [{ url: "https://voomnettechnology.ci/images/infogerance-africa.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://voomnettechnology.ci/images/infogerance-africa.jpg"],
  },
  alternates: {
    canonical: "https://voomnettechnology.ci/contact",
  },
};

export default function Page() {
  return <ContactForm />;
}
