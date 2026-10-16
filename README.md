# Voomnet Technology — Site web officiel

Site vitrine corporate de **Voomnet Technology**, ESN (Entreprise de Services du Numérique) basée à Cocody Angré, Abidjan, Côte d'Ivoire. Le site présente les expertises IT, le pôle digital/web, le centre de formation et le réseau de boutiques e-commerce du groupe Voomnet.

- **URL en production** : https://voomnettechnology.ci
- **Prototype d'origine** : https://v0.app/commercialvoomstore-2854/chat/voomnet-technology-mykWSC2vcA8
- **Conception et génération** : [Lovable](https://lovable.dev)

---

## Table des matières

1. [Présentation du projet](#présentation-du-projet)
2. [Stack technique](#stack-technique)
3. [Architecture du site](#architecture-du-site)
4. [Pages et fonctionnalités](#pages-et-fonctionnalités)
5. [Composants réutilisables](#composants-réutilisables)
6. [Données et contenu](#données-et-contenu)
7. [SEO et métadonnées](#seo-et-métadonnées)
8. [Formulaire de contact](#formulaire-de-contact)
9. [Boutons flottants (téléphone & WhatsApp)](#boutons-flottants-téléphone--whatsapp)
10. [Design system](#design-system)
11. [Développement local](#développement-local)
12. [Scripts disponibles](#scripts-disponibles)
13. [Structure des dossiers](#structure-des-dossiers)
14. [Contact et informations](#contact-et-informations)

---

## Présentation du projet

Ce site a pour vocation de :

- **Présenter Voomnet Technology** comme ESN de référence en Côte d'Ivoire.
- **Détailler les services** : infogérance, cybersécurité, cloud, sauvegarde, création web, e-commerce, SEO/SEA/IAO/GEO/GOA et formation.
- **Fournir un moyen de contact direct** : formulaire de devis, appel téléphonique et WhatsApp.
- **Renvoyer vers les boutiques e-commerce** du groupe (Voomstore, Magasin Informatique, Onduleurs, Licences, Groupes Électrogènes, Le Grand Bâtiment).
- **Optimiser le référencement naturel** grâce à des pages dédiées, un maillage interne et des balises SEO complètes.

Le site est multilingue de fait en français, responsive, accessible et optimisé pour les moteurs de recherche.

---

## Stack technique

| Couche | Technologie | Rôle |
|--------|-------------|------|
| Framework | [TanStack Start](https://tanstack.com/start) | Framework React full-stack avec SSR/SSG et routing fichier |
| Router | [TanStack Router](https://tanstack.com/router) | Routing type-safe basé sur les fichiers |
| Moteur UI | [React 19](https://react.dev) | Bibliothèque de composants |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) | Utilitaires CSS et design tokens |
| Composants UI | [Radix UI](https://www.radix-ui.com) + shadcn/ui | Primitives accessibles (dialogues, accordéons, onglets, etc.) |
| Icônes | [Lucide React](https://lucide.dev) | Icônes SVG cohérentes |
| Validation | [Zod](https://zod.dev) | Schémas de validation (prêt pour futures évolutions) |
| Formulaires | [React Hook Form](https://react-hook-form.com) | Gestion des formulaires (prêt pour futures évolutions) |
| Requêtes | [TanStack Query](https://tanstack.com/query) | Cache et synchronisation de données |
| Build | [Vite 8](https://vitejs.dev) | Bundler et serveur de développement |
| Configuration | `@lovable.dev/vite-tanstack-config` | Configuration Vite/TanStack spécifique Lovable |

---

## Architecture du site

Le site repose sur le **file-based routing** de TanStack Router : chaque fichier `.tsx` dans `src/routes/` correspond à une URL.

### Routes principales

| URL | Fichier | Contenu |
|-----|---------|---------|
| `/` | `src/routes/index.tsx` | Page d'accueil avec hero, pôles d'expertise, chiffres clés, sections additionnelles |
| `/a-propos` | `src/routes/a-propos.tsx` | Présentation de l'ESN, mission, valeurs |
| `/infogerance` | `src/routes/infogerance.tsx` | Domaines d'intervention IT et modèles d'accompagnement |
| `/Infogerance/$domaine` | `src/routes/Infogerance.$domaine.tsx` | Page détaillée d'un domaine IT (9 domaines) |
| `/web-seo` | `src/routes/web-seo.tsx` | Création web, e-commerce et leviers d'acquisition |
| `/Web-SEO/$service` | `src/routes/Web-SEO.$service.tsx` | Page détaillée d'un service SEO/SEA/IAO/GEO/GOA (5 services) |
| `/developpement-application` | `src/routes/developpement-application.tsx` | Développement d'applications web et mobiles sur mesure |
| `/microsoft-365` | `src/routes/microsoft-365.tsx` | Offres Microsoft 365 sans prix affiché, avec boutons « Demander un devis » |
| `/formation` | `src/routes/formation.tsx` | Présentation de Voomnet Formation et catalogue des pôles |
| `/Formation/$pole` | `src/routes/Formation.$pole.index.tsx` | Page d'un pôle de formation (2 pôles) |
| `/Formation/$pole/$module` | `src/routes/Formation.$pole.$module.tsx` | Page d'une formation spécifique (12 modules) |
| `/boutiques` | `src/routes/boutiques.tsx` | Réseau de boutiques e-commerce et slider de marques |
| `/contact` | `src/routes/contact.tsx` | Formulaire de contact et coordonnées |

### Layout global

Le fichier `src/routes/__root.tsx` définit le shell commun à toutes les pages :

- `<SiteHeader />` : barre de navigation fixe avec menu responsive.
- `<Outlet />` : rendu des routes enfants.
- `<SiteFooter />` : pied de page avec liens et coordonnées.
- `<WhatsAppButton />` : boutons flottants d'appel et WhatsApp.
- Favicon, polices Google (Inter + Space Grotesk), balises méta de base.

---

## Pages et fonctionnalités

### Page d'accueil (`/`)

- **Hero** : message principal, CTA vers `/contact` et `/infogerance`, image de datacenter.
- **Chiffres clés** : support 24/7, délai d'intervention < 1h, 6 plateformes e-commerce, couverture 360°.
- **Pôles d'expertise** : 4 cartes cliquables vers Infogérance, Web & SEO, Formation et Boutiques.
- **Sections professionnelles** (`HomeExtraSections`) :
  - Méthode en 4 étapes (audit, plan d'action, mise en œuvre, pilotage).
  - Avantages concurrentiels (support 24/7, sécurité by design, cloud, interlocuteur unique, etc.).
  - Secteurs accompagnés (banques, hôtellerie, transport, commerce, santé, BTP).
  - FAQ détaillée.
  - CTA final vers contact ou formation.
- **Maillage interne** : suggestions de pages complémentaires.

### Page Infogérance (`/infogerance`)

- Présentation des **9 domaines d'intervention IT** cliquables :
  1. Gestion d'infrastructure
  2. Support & maintenance
  3. Sécurité & cybersécurité
  4. Sauvegarde & PRA/PCA
  5. Cloud & hébergement
  6. Gestion applicative
  7. Audit & conseil SI
  8. Gestion de projet IT
  9. Téléphonie IP d'entreprise
- Modèles d'accompagnement : infogérance totale, partielle et TMA applicative.
- CTA vers `/contact`.
- Chaque domaine possède sa propre page détaillée.

### Page Web & SEO (`/web-seo`)

- Section création web (vitrine, e-commerce, mobile first, hébergement, paiements).
- Grille des **5 leviers d'acquisition** cliquables :
  1. SEO — Search Engine Optimization
  2. SEA — Search Engine Advertising
  3. IAO — IA Optimization
  4. GEO — Generative Engine Optimization
  5. GOA — Google Business & Local
- Chaque levier possède sa propre page détaillée.

### Page Formation (`/formation`)

- Présentation de Voomnet Formation.
- **2 pôles** présentés dans l'ordre :
  1. Technologie & Digital
  2. Hôtellerie & Restauration
- Chaque pôle et chaque module sont cliquables et mènent à une page détaillée.
- 12 modules au total (6 par pôle).
- Lien externe vers le site Voomnet Formation (https://www.voomnetformation.ci/).

### Page Boutiques (`/boutiques`)

- Présentation des 6 plateformes e-commerce du groupe.
- **Slider animé (marquee)** de plus de 360 marques partenaires.
- Liens vers les pages de marques de chaque boutique.

### Page Contact (`/contact`)

- Coordonnées : adresse, téléphone, email, délai de devis.
- Formulaire de demande de devis avec :
  - Nom/prénom, société, email, téléphone.
  - Service souhaité et taille du parc IT.
  - Message détaillé.
- Envoi via **Web3Forms** en AJAX.
- Messages de succès/erreur stylisés.

---

## Composants réutilisables

| Composant | Fichier | Rôle |
|-----------|---------|------|
| `SiteHeader` | `src/components/SiteHeader.tsx` | Navigation principale responsive, effet au scroll |
| `SiteFooter` | `src/components/SiteFooter.tsx` | Pied de page avec liens et boutiques |
| `WhatsAppButton` | `src/components/WhatsAppButton.tsx` | Boutons flottants d'appel et WhatsApp |
| `InternalLinks` | `src/components/InternalLinks.tsx` | Bloc de maillage interne en fin de page |
| `DetailPage` | `src/components/DetailPage.tsx` | Template de page détaillée (IT, SEO, formation) |
| `ITDomainsGrid` | `src/components/ITDomainsGrid.tsx` | Grille cliquable des domaines IT |
| `SeoServicesGrid` | `src/components/SeoServicesGrid.tsx` | Grille cliquable des services SEO/SEA/IAO/GEO/GOA |
| `FormationPoles` | `src/components/FormationPoles.tsx` | Liste des pôles et modules cliquables |
| `BrandsSlider` | `src/components/BrandsSlider.tsx` | Slider marquee des marques partenaires |
| `HomeExtraSections` | `src/components/HomeExtraSections.tsx` | Sections enrichies de la page d'accueil |

---

## Données et contenu

Les contenus structurés sont centralisés dans `src/data/` :

| Fichier | Contenu |
|---------|---------|
| `src/data/it-domains.ts` | 9 domaines IT avec slug, titre, résumé, actions, bénéfices |
| `src/data/seo-services.ts` | 5 services SEO/SEA/IAO/GEO/GOA |
| `src/data/formation.ts` | 2 pôles et 12 modules de formation |
| `src/data/brands.ts` | Plus de 360 marques partenaires (nom, logo, lien) |

Les données sont exportées sous forme de tableaux typés et de maps d'accès rapide (`BY_SLUG`).

---

## SEO et métadonnées

Chaque route définit son propre bloc `head()` avec :

- `title` unique et optimisé.
- `meta description` et `keywords`.
- Balises Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`).
- Balises Twitter (`twitter:card`, `twitter:image`).
- URL canonique (`canonical`).
- Les pages dynamiques génèrent leurs métadonnées à partir des données (`$domaine`, `$service`, `$pole`, `$module`).

La racine `__root.tsx` fournit les métadonnées globales et les liens vers les polices Google et le favicon.

### Sitemap

Un sitemap dynamique est généré à l'URL `/sitemap.xml` via la route serveur `src/routes/sitemap[.]xml.ts`. Il liste l'ensemble des pages publiques et indexables du site :

- 9 pages statiques (`/`, `/a-propos`, `/boutiques`, `/contact`, `/formation`, `/infogerance`, `/web-seo`, `/developpement-application`, `/microsoft-365`).
- 9 pages de domaines IT (`/Infogerance/$domaine`).
- 5 pages de services d'acquisition (`/Web-SEO/$service`).
- 2 pages de pôles de formation (`/Formation/$pole`) et 12 pages de modules (`/Formation/$pole/$module`).

Soit **35 URLs** au total, avec des priorités et des fréquences de mise à jour adaptées à chaque type de contenu.

Le fichier `public/robots.txt` déclare ce sitemap à Google et aux autres moteurs de recherche via la directive `Sitemap: https://voomnettechnology.ci/sitemap.xml`. Vous pouvez soumettre cette URL directement dans Google Search Console.

---

## Formulaire de contact

Le formulaire de la page `/contact` est configuré avec **Web3Forms** :

- **Endpoint** : `https://api.web3forms.com/submit`
- **Destinataire** : l'adresse email associée au formulaire Web3Forms (`contact@voomnettechnology.ci`)
- **Clé d'accès** : `access_key` (constante `WEB3FORMS_ACCESS_KEY` dans `src/routes/contact.tsx`) — clé publique, sans risque côté client
- **Champs cachés** :
  - `access_key` : identifiant du formulaire Web3Forms
  - `subject` : `Nouvelle demande de devis - voomnettechnology.ci`
  - `from_name` : `Site Voomnet Technology`
  - `replyto` : dynamique, lié à l'email saisi par le visiteur
  - `botcheck` : champ honeypot masqué (anti-spam)
- **Réponse** : la requête renvoie un JSON ; le succès est validé sur `success === true`
- **Soumission** : `fetch` en AJAX pour éviter le rechargement de la page.
- **États du bouton** :
  - Texte par défaut : *Envoyer la demande de devis*
  - Pendant l'envoi : *Envoi en cours...* (bouton désactivé)
  - Après succès : message vert et réinitialisation des champs
  - En cas d'erreur : message rouge invitant à réessayer ou à écrire directement.

---

## Boutons flottants (téléphone & WhatsApp)

Le composant `WhatsAppButton` affiche deux boutons flottants en bas à droite de l'écran :

1. **Appel téléphonique** (au-dessus) : `+225 01 00 94 94 94`
2. **WhatsApp** (en dessous) : lien vers `wa.me/2250100949494`
   - En mobile : texte *Contactez-nous*
   - Sur desktop : texte *WhatsApp*

Le numéro est centralisé dans `src/components/WhatsAppButton.tsx` via les constantes `WHATSAPP_NUMBER`, `PHONE_DISPLAY` et `PHONE_TEL`.

---

## Design system

Le design est défini dans `src/styles.css` avec des tokens sémantiques.

### Couleurs principales

| Token | Clair | Sombre | Usage |
|-------|-------|--------|-------|
| `primary` | `#1d5fe2` | bleu clair | Actions principales, liens, accents |
| `secondary` | `#0f182b` | bleu-gris | Boutons secondaires, header sombre |
| `brand-navy` | `#0f182b` | — | Sections hero, footer, fonds sombres |
| `accent` | `#f69e23` | — | Icônes et mises en valeur |
| `background` | `#f9fafb` | bleu nuit | Fond de page |
| `card` | `#ffffff` | bleu-gris | Surfaces de cartes |

### Polices

- **Titres** : Space Grotesk (500, 600, 700)
- **Corps** : Inter (400, 500, 600, 700, 800)

### Composants visuels

- Cartes avec bordures subtiles, ombres et effets de survol (`hover:-translate-y-1`).
- Hero avec fond `brand-navy` et dégradés radiaux lumineux.
- Sections alternées (`background`, `muted`, `card`, `brand-navy`).
- Bordures arrondies importantes (`rounded-2xl`, `rounded-3xl`).
- Mode sombre pris en charge via la classe `.dark`.

---

## Développement local

### Prérequis

- Node.js (version récente recommandée)
- `npm` ou un gestionnaire équivalent (`bun`, `pnpm`, `yarn`)

### Installation

```sh
git clone <repository-url>
cd <repository-name>
npm install
```

### Lancer le serveur de développement

```sh
npm run dev
```

Le site est alors accessible sur `http://localhost:8080` (port géré par la configuration Lovable).

---

## Scripts disponibles

| Script | Commande | Description |
|--------|----------|-------------|
| Dev | `npm run dev` | Serveur de développement Vite avec HMR |
| Build prod | `npm run build` | Build de production |
| Build dev | `npm run build:dev` | Build en mode développement |
| Preview | `npm run preview` | Prévisualisation du build de production |
| Lint | `npm run lint` | Analyse ESLint |
| Format | `npm run format` | Formatage Prettier de l'ensemble du projet |

---

## Structure des dossiers

```text
.
├── public/                       # Fichiers statiques (images, favicon, etc.)
├── src/
│   ├── components/               # Composants React réutilisables
│   ├── data/                     # Données structurées (IT, SEO, formation, marques)
│   ├── hooks/                    # Hooks personnalisés (ex: use-mobile)
│   ├── lib/                      # Utilitaires et gestion d'erreurs
│   ├── routes/                   # Routes TanStack (file-based routing)
│   │   ├── __root.tsx            # Layout racine
│   │   ├── index.tsx             # Accueil
│   │   ├── infogerance.tsx       # Page Infogérance
│   │   ├── Infogerance.$domaine.tsx  # Détail d'un domaine IT
│   │   ├── web-seo.tsx           # Page Web & SEO
│   │   ├── Web-SEO.$service.tsx  # Détail d'un service SEO
│   │   ├── formation.tsx         # Page Formation
│   │   ├── Formation.$pole.index.tsx  # Détail d'un pôle
│   │   ├── Formation.$pole.$module.tsx # Détail d'une formation
│   │   ├── boutiques.tsx         # Page Boutiques
│   │   ├── contact.tsx           # Page Contact
│   │   └── a-propos.tsx          # Page À propos
│   ├── router.tsx                # Création du router TanStack
│   ├── server.ts                 # Entry point SSR avec gestion d'erreurs
│   ├── start.ts                  # Configuration TanStack Start (middlewares)
│   └── styles.css                # Design tokens Tailwind + animations
├── .lovable/                     # Fichiers de configuration Lovable
├── package.json                  # Dépendances et scripts
├── tsconfig.json                 # Configuration TypeScript
├── vite.config.ts                # Configuration Vite via @lovable.dev/vite-tanstack-config
└── README.md                     # Ce fichier
```

---

## Contact et informations

- **Entreprise** : Voomnet Technology
- **Adresse** : Cocody Angré, Abidjan, Côte d'Ivoire
- **Téléphone** : +225 01 00 94 94 94
- **Email** : contact@voomnettechnology.ci
- **Support** : 24 heures sur 24, 7 jours sur 7
- **Site web** : https://voomnettechnology.ci

---

## Notes de maintenance

- Le fichier `src/routeTree.gen.ts` est généré automatiquement par TanStack Router. **Ne pas le modifier manuellement.**
- Les images et le favicon se trouvent dans `public/`.
- Pour modifier les textes des pages dynamiques, éditer les fichiers correspondants dans `src/data/`.
- Le numéro de téléphone et le contact WhatsApp sont centralisés dans `src/components/WhatsAppButton.tsx`.
- Le formulaire de contact est relié au service Web3Forms ; le changement d'email destinataire se fait dans le tableau de bord Web3Forms, et un nouveau formulaire implique de mettre à jour `WEB3FORMS_ACCESS_KEY` dans `src/routes/contact.tsx`.
