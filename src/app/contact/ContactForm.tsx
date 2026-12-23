"use client";

import { useState } from "react";

const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "6c1c9ca3-b2cc-4a4f-ae0d-be8402487d46";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [email, setEmail] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error(`Web3Forms error ${response.status}`);
      setStatus("success");
      form.reset();
      setEmail("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main>
      <section className="relative overflow-hidden bg-brand-navy pt-32 pb-16 text-secondary-foreground sm:pt-36 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.53 0.21 262 / 0.35), transparent 45%), radial-gradient(circle at 80% 0%, oklch(0.53 0.21 262 / 0.25), transparent 40%)" }} aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">Contact &amp; devis</span>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Parlons de votre projet IT</h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-secondary-foreground/75">Chaque infrastructure étant unique, nos tarifs sont calculés selon la taille de votre parc, vos exigences et le modèle d&#x27;accompagnement choisi. Demandez un devis clair sous 48h.</p>
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border shadow-xl lg:grid-cols-5">
            <div className="relative overflow-hidden bg-brand-navy p-10 text-secondary-foreground lg:col-span-2">
              <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(circle at 80% 90%, oklch(0.53 0.21 262 / 0.4), transparent 45%)" }} aria-hidden="true" />
              <div className="relative">
                <h2 className="font-display text-2xl font-bold">Contactez nos experts</h2>
                <p className="mt-2 text-sm text-secondary-foreground/70">Un projet IT en vue ? Un support technique d&#x27;urgence ? Nous sommes à votre écoute.</p>
                <ul className="mt-10 space-y-7">
                  <li className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                    <div><h3 className="font-semibold">Siège social</h3><p className="text-sm text-secondary-foreground/70">Cocody Angré<br />Abidjan, Côte d&#x27;Ivoire</p></div>
                  </li>
                  <li className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" /></svg>
                    <div><h3 className="font-semibold">Téléphone</h3><a href="tel:+2250100949494" className="text-sm text-secondary-foreground/70 hover:text-primary">+225 01 00 94 94 94</a><p className="text-xs font-bold text-green-400">Support IT 24/7 disponible</p></div>
                  </li>
                  <li className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width={20} height={16} rx="2" /></svg>
                    <div><h3 className="font-semibold">Emails</h3><a href="mailto:contact@voomnettechnology.ci" className="block text-sm text-secondary-foreground/70 hover:text-primary">contact@voomnettechnology.ci</a><a href="mailto:recrutement@voomstore.ci" className="block text-xs text-secondary-foreground/60 hover:text-primary">RH : recrutement@voomstore.ci</a></div>
                  </li>
                  <li className="flex items-start gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                    <div><h3 className="font-semibold">Devis</h3><p className="text-sm text-secondary-foreground/70">Réponse détaillée sous 48h ouvrées.</p></div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-card p-8 sm:p-10 lg:col-span-3">
              <form className="space-y-5" action={FORM_ENDPOINT} method="POST" onSubmit={handleSubmit}>
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="hidden" name="subject" value="Nouvelle demande de devis - voomnettechnology.ci" />
                <input type="hidden" name="from_name" value="Site Voomnet Technology" />
                <input type="hidden" name="replyto" value={email} />
                <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} aria-hidden="true" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">Nom / Prénom *</label>
                    <input id="name" type="text" required className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" name="name" />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-foreground">Société *</label>
                    <input id="company" type="text" required className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" name="company" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">Email *</label>
                    <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" name="email" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">Téléphone</label>
                    <input id="phone" type="tel" className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30" name="phone" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-foreground">Service souhaité</label>
                    <select id="service" name="service" className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30">
                      <option>Infogérance globale IT</option>
                      <option>Audit &amp; cybersécurité</option>
                      <option>Migration cloud</option>
                      <option>Sauvegarde &amp; récupération de données</option>
                      <option>Création de site web &amp; SEO</option>
                      <option>E-commerce</option>
                      <option>Formation IT</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="park" className="mb-1.5 block text-sm font-medium text-foreground">Taille du parc IT</label>
                    <select id="park" name="park" className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30">
                      <option>1 à 10 postes</option>
                      <option>11 à 50 postes</option>
                      <option>51 à 200 postes</option>
                      <option>+200 postes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">Détails de votre besoin *</label>
                  <textarea id="message" name="message" rows={4} required className="w-full rounded-lg border border-border bg-muted px-4 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 resize-none" />
                </div>

                <button type="submit" disabled={status === "sending"} className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70">
                  {status === "sending" ? "Envoi en cours..." : "Envoyer la demande de devis"}
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send h-4 w-4" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg>
                </button>

                <div aria-live="polite">
                  {status === "success" ? (
                    <p className="rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm font-semibold text-green-700 dark:text-green-400">Merci, votre demande a bien été envoyée. Nous vous répondons sous 48h ouvrées.</p>
                  ) : null}
                  {status === "error" ? (
                    <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-400">Une erreur est survenue lors de l&#x27;envoi. Merci de réessayer ou de nous écrire à contact@voomnettechnology.ci.</p>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
