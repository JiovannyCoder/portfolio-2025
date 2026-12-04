# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Vue d'ensemble

Portfolio personnel bilingue (FR/EN) construit avec **Nuxt 4** (structure `app/`), **Nuxt UI v4** (Tailwind v4), `@nuxtjs/i18n` et des routes serveur Nitro. Pas de base de données : tout le contenu est en JSON statique.

## Stack

- **Framework** : Nuxt 4 (Vue 3, Vue Router), TypeScript (`vue-tsc`), serveur Nitro pour `/api/*`
- **UI** : Nuxt UI v4 + Tailwind CSS v4, icônes Iconify (Lucide `lucide-*`, Remix `ri-*`), `@nuxt/image`
- **Fonctionnalités** : `@nuxtjs/i18n` (FR/EN), Yup (validation client + serveur), Google Forms (réception du contact), `nuxt-gtag` (Google Analytics), `@unhead/vue` / `useSeoMeta` (SEO), `@nuxt/scripts`
- **Outillage** : ESLint (`@nuxt/eslint`), npm
- Pour les appels HTTP, utiliser `useFetch` / `$fetch`. `axios` est dans les dépendances mais n'est utilisé nulle part.

## Commandes

```bash
npm install          # lance aussi `nuxt prepare` (génère .nuxt/, nécessaire pour les types + la config eslint)
npm run dev          # serveur de dev sur http://localhost:3000
npm run build        # build de production (.output/)
npm run generate     # génération statique
npm run preview      # prévisualiser le build de production
npx nuxi typecheck   # vérification des types (vue-tsc est installé)
npx eslint .         # lint (la config étend .nuxt/eslint.config.mjs)
```

Il n'y a pas de suite de tests.

## Architecture

### Le contenu est réparti à trois endroits, chacun chargé différemment

1. **Projets** — `server/assets/data/projects/{fr,en}/` (`index.json` = liste, `<slug>.json` = détail). Déclarés comme server asset Nitro (`nitro.serverAssets` dans `nuxt.config.ts`, base `projects`) et lus via `useStorage('assets:projects')` dans `server/api/projects/`. Le client appelle `/api/projects?lang=<locale>` et `/api/projects/<slug>?lang=<locale>` avec `useFetch`, en passant la `locale` réactive pour que les données se rechargent au changement de langue.
   - **Ajouter un projet** nécessite : un JSON de détail dans *les deux* langues, une entrée dans les deux `index.json`, une image dans `public/images/projects/`, **et** l'ajout du slug à la liste blanche `allowedSlugs` dans `server/api/projects/[slug].get.ts` (sinon 404).
2. **Expériences / témoignages** — `app/data/{experiences,testimonials}/{fr,en}.json`, embarqués côté client via `import.meta.glob(..., { eager: true })` dans `app/pages/index.vue` et sélectionnés selon la locale dans un `computed`.
3. **Textes de l'interface** — `i18n/locales/{fr,en}.json`. La locale par défaut est `fr` ; garder les clés synchronisées entre les deux fichiers.

Les interfaces TS partagées (`Project`, `ProjectDetails`, `Experience`, `Testimonial`) sont dans `shared/types/` et auto-importées côté app et serveur.

### Routage

- `app/pages/index.vue` est une seule longue page avec des sections ancrées (`#hero`, `#competences`, `#projets`, `#experiences`, `#contact`) vers lesquelles pointe la navigation du header via `useLocalePath()`. Toujours construire les liens internes avec `localePath`/`$localePath`.
- Les routes sont en français (`/projets`, `/projets/[slug]`). `[...slug].vue` est la page 404 attrape-tout.

### Formulaire de contact

`ContactSection.vue` valide avec yup et envoie un POST à `/api/contact`, qui revalide puis transmet les données à un Google Form (`runtimeConfig.googleFormUrl`, défini via la variable d'env `NUXT_GOOGLE_FORM_URL`) avec des identifiants de champs `entry.*` codés en dur. La valeur `service` est toujours envoyée en français (`t(key, 1, { locale: 'fr' })`) quelle que soit la langue de l'interface. Les messages d'erreur côté serveur sont en français.

### Style

La page d'accueil suit la direction « Module de station » (Clean Sci-Fi / Mecha Decal, mode clair d'abord). Le système de design est décrit dans `DESIGN.md` (avec `.impeccable/design.json`), et le contexte produit dans `PRODUCT.md` ; les lire avant tout travail d'UI.

- **Tokens** dans `app/assets/css/main.css` : `--hull`, `--panel`, `--ink`, `--line`, `--signal`… Un seul accent (`--signal` #0284C7). Le mode sombre est dérivé et redéfinit les mêmes tokens sous `.dark`. Les variables Nuxt UI (`--ui-*`, `--ui-radius: 0`) sont branchées sur ces tokens.
- **Primitives** : `.chamfer` (panneau biseauté : la couche dessine le trait, `::before` le remplissage), `.hud` (équerres en L sur les coins non biseautés), `.marker-bar` (barre de micro-repères mono en tête de plaque), `.hatch-btn` (boutons), `.stencil` (marquages mono), `.tag`. Pas de grille de fond : la page est blanche, le décor vient du placage SVG (`StationPlating`).
- **Composants** dans `app/components/station/` : `Porthole` (hublot + rail de projets), `DockBand` (anneau d'amarrage en placage entre modules), `Plating` (plaques à marches de 45° et hachures), `ModuleHeading`.
- **Polices** auto-hébergées dans `public/fonts` : Saira (texte et titres), Martian Mono (marquages), Saira Stencil One (numéros de module).
- **Pas de surtitre au-dessus d'un titre** (règle du design) : un marquage se place sur la ligne du titre ou dans un cadre.
- Les images de projets sont de simples `<img>` : `@nuxt/image`/IPX plante en local (module `sharp` cassé).
- `/projets`, `/projets/[slug]` et la page 404 ne sont pas encore migrées.

Les icônes utilisent les collections Iconify `lucide-*` et `ri-*` (Remix).

### Analytics / SEO

Google Analytics via `nuxt-gtag` (ID dans `nuxt.config.ts`). Le SEO des pages utilise `useSeoMeta` ; l'image OG est `public/og-image.png`.

## Problèmes connus dans le dépôt

- `eslint.config.mjs` est syntaxiquement invalide (l'objet `rules` passé à `withNuxt` n'a pas ses accolades `{ }`), donc le lint échoue tant que ce n'est pas corrigé.
- `README.md` contient des marqueurs de conflit git non résolus.
