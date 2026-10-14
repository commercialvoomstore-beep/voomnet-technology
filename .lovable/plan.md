# Page « Microsoft 365 » — offres sans prix, avec devis

## Objectif
Ajouter une page dédiée aux offres Microsoft 365 (inspirée des pages Orange Business et Nindohost), présentant les différentes formules **sans aucun prix**, chaque formule renvoyant vers un bouton **« Demander un devis »** (page Contact).

## Contenu de la page `/microsoft-365`

1. **Hero** (style existant, fond navy) : badge « Microsoft 365 », titre orienté SEO (« Microsoft 365 pour les entreprises à Abidjan »), sous-titre (messagerie professionnelle, Word/Excel/PowerPoint, Teams, OneDrive, sécurité avancée).
2. **Section « Pourquoi Microsoft 365 avec Voomnet »** : migration de la messagerie, configuration des licences, formation des utilisateurs, support local à Abidjan.
3. **Grille des formules** (cartes, sans prix) :
   - **Microsoft 365 Business Basic** — e-mail pro 50 Go, Teams, OneDrive 1 To, versions web/mobiles d'Office.
   - **Microsoft 365 Business Standard** — Basic + applications Office installables (Word, Excel, PowerPoint, Outlook).
   - **Microsoft 365 Business Premium** — Standard + sécurité avancée (Intune, Defender, gestion des appareils).
   - **Microsoft 365 Apps for Business** — uniquement les applications Office + OneDrive.
   - **Office 365 E3 / Microsoft 365 E3** — pour les grandes organisations : conformité, sécurité, outils d'administration.
   - **Exchange Online** — messagerie professionnelle seule.
   - Chaque carte : liste des fonctionnalités clés + bouton « Demander un devis » → `/contact`.
4. **Section services inclus** : déploiement, migration des e-mails existants, gestion des licences, sauvegarde, support 24/7.
5. **FAQ courte** (3-4 questions : combien de licences, migration depuis Gmail/autre, engagement, paiement local).
6. **CTA final** : « Demander un devis » + téléphone +225 01 00 94 94 94 + WhatsApp.
7. **InternalLinks** en bas de page (maillage interne, comme les autres pages).

## SEO
- Meta title : « Microsoft 365 & Messagerie Professionnelle à Abidjan | Voomnet Technology »
- Meta description : licences Microsoft 365, migration e-mail, Teams, OneDrive, déploiement et support à Abidjan — devis gratuit sous 48h.
- Mots-clés : microsoft 365 abidjan, office 365 côte d'ivoire, messagerie professionnelle abidjan, licence microsoft 365 entreprise, migration email office 365, teams onedrive entreprise abidjan.
- og:title / og:description / og:image synchronisés, canonical `/microsoft-365`.

## Maillage & intégration
- `SiteHeader.tsx` : le menu reste à 8 entrées — ajout d'un lien « Microsoft 365 » **dans la page Infogérance et le footer** plutôt que dans la navbar (pour ne pas refaire déborder le menu).
- `infogerance.tsx` : carte/lien vers la page Microsoft 365 (cohérent avec le domaine « Cloud & hébergement »).
- `SiteFooter.tsx` : ajout du lien « Microsoft 365 » dans la colonne Expertises IT.
- `InternalLinks.tsx` : ajout de la page dans le maillage.
- `sitemap[.]xml.ts` : ajout de l'URL `/microsoft-365`.
- `README.md` : mise à jour (nouvelle page).

## Vérifications
- Build OK, rendu de la page vérifié (desktop + mobile), boutons « Demander un devis » pointant vers `/contact`, aucune mention de prix.

## Détails techniques
- Nouveau fichier `src/routes/microsoft-365.tsx` (createFileRoute `/microsoft-365`), structure et classes reprises des pages existantes (infogerance, developpement-application), icônes lucide-react, tokens de thème existants, aucune donnée chiffrée de tarif.
