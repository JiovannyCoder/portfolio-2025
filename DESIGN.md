---
name: Haritina.dev
description: Portfolio full-stack Laravel + Nuxt, mis en scène comme une station orbitale qu'on traverse module par module.
colors:
  hull: "#ffffff"
  panel: "#f4f6f9"
  panel-2: "#e9edf2"
  ink: "#111827"
  ink-2: "#4b5563"
  ink-3: "#6b7280"
  line: "#d6dce4"
  line-strong: "#9aa4b2"
  grid: "#eef1f5"
  signal: "#0284c7"
  signal-ink: "#ffffff"
typography:
  display:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 3.6vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  module-code:
    fontFamily: "Saira Stencil One, Saira, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 0.8
  title:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "0.01em"
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\" 1"
rounded:
  none: "0px"
spacing:
  hairline: "1px"
  grid-cell: "24px"
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  heading-gap: "56px"
  module-end: "96px"
  dock: "104px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.hull}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.signal-ink}"
  button-secondary:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    textColor: "{colors.signal}"
  tag:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "0 8px"
    height: "24px"
  input:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  nav-link:
    textColor: "{colors.ink-2}"
    height: "64px"
    padding: "0 12px"
  nav-link-active:
    textColor: "{colors.ink}"
---

# Design System: Haritina.dev

## Overview

**Creative North Star: "La station orbitale"**

Le site est une station qu'on traverse module par module. Chaque section est un module numéroté (MOD-00 à MOD-05), relié au suivant par un anneau d'amarrage ; le premier module est un hublot octogonal qui montre le travail réel. La matière est celle d'un plan technique : coque blanche, panneaux gris très pâles, traits de structure d'1px, coins biseautés à 45°, marquages pochoir en monospace. La densité est mesurée, éditoriale côté texte (colonne de 62ch) et technique côté repères.

Un seul repère de couleur, le cyan signal, porte l'état actif, la position et les ponctuations. Tout le reste est encre sur coque. La profondeur vient du trait et du ton des panneaux, jamais de l'ombre. Le mode clair est la référence ; le mode sombre en est dérivé token par token, avec la même structure. Le mouvement suit une seule courbe ease-out exponentielle, avec un moment orchestré : l'iris octogonal du hublot.

Périmètre migré : la page d'accueil, le header et le footer. `/projets`, `/projets/[slug]` et la page 404 portent encore l'ancien habillage Nuxt UI ; ils ne font pas partie du système et sont à migrer vers lui.

**Key Characteristics:**
- Coque blanche, panneaux tonals, encre quasi noire, un seul accent cyan.
- Traits de structure d'1px partout ; aucun rayon, aucune ombre portée.
- Coins biseautés à 45° (deux coins opposés) comme silhouette de tout conteneur et bouton.
- Marquages pochoir en Martian Mono capitales espacées ; numéros de module en Saira Stencil One.
- Grille de coque de 24px en fond, très pâle.
- Modules reliés par des bandes d'amarrage, navigation numérotée comme un plan de pont.

## Colors

Une palette de plan technique : neutres froids légèrement bleutés et un repère cyan unique.

### Primary
- **Cyan signal** (`signal`) : état actif (vignette du hublot, lien de navigation courant, nœud de poste en cours), repères de position (code `MOD-02/xx`, flèche des plaques d'amarrage, point final de l'accroche, `.dev` du logo), survol des liens et des boutons, anneau de focus, sélection de texte et caret. En sombre il s'éclaircit (#38bdf8) et son encre devient sombre (#07131d).
- **Encre sur signal** (`signal-ink`) : texte posé sur un fond signal (bouton primaire survolé, code de vignette actif, sélection).

### Neutral
- **Coque** (`hull`) : fond de page et intérieur des plaques claires (légende du hublot, témoignages, plaques d'amarrage). Sombre : #0c1118.
- **Panneau technique** (`panel`) : remplissage des panneaux biseautés, anneaux du hublot, fond du module Parcours et du footer. Sombre : #131a24.
- **Panneau enfoncé** (`panel-2`) : surfaces accentuées de Nuxt UI (`--ui-bg-accented`). Sombre : #1a2330.
- **Encre** (`ink`) : titres, texte principal, fond du bouton primaire et de la langue active. Sombre : #e7ecf3.
- **Encre secondaire** (`ink-2`) : descriptions, corps de texte secondaire, libellés de formulaire (7,6:1 sur coque). Sombre : #a6b1c0.
- **Marquage** (`ink-3`) : marquages pochoir, numéros de module pochoir, numéros de navigation, icônes au repos (4,8:1 sur coque). Sombre : #8592a3.
- **Trait de structure** (`line`) : bordures de sections, séparateurs de lignes, contour des panneaux et des étiquettes. Sombre : #263243.
- **Trait appuyé** (`line-strong`) : cadre du hublot, collier d'amarrage, contour du bouton secondaire, nœuds du journal. Sombre : #44546a.
- **Grille de coque** (`grid`) : trait de la grille de fond de 24px. Sombre : #141c27.

### Named Rules
**The One Signal Rule.** Le cyan est le seul accent. Il marque l'actif, la position ou l'interaction ; il ne remplit jamais une surface au repos et ne sert jamais de décor.

**The Derived Dark Rule.** Le mode sombre redéfinit les mêmes tokens sous `.dark` ; aucun composant n'a sa propre palette sombre. Une couleur codée en dur dans un composant doit avoir sa variante `.dark` à côté.

## Typography

**Display Font:** Saira (variable 100–900, auto-hébergée), repli ui-sans-serif / system-ui
**Body Font:** Saira
**Label/Mono Font:** Martian Mono (variable 100–800, auto-hébergée), repli ui-monospace
**Module Numerals:** Saira Stencil One (400), réservée aux numéros de module

**Character:** Saira, grotesque légèrement carrée et technique, porte tout le texte avec des graisses 500–600 et un interlettrage serré sur les grands titres. Martian Mono, large et mécanique, joue le rôle des marquages peints sur la coque.

### Hierarchy
- **Display** (600, clamp(2.25rem, 3.6vw, 3.25rem), 1.04, -0.025em) : l'accroche du module 00 uniquement, une phrase par ligne, point final en cyan signal.
- **Headline** (600, clamp(2rem, 3.4vw, 3rem), 1.05, -0.02em, `text-balance`) : titres de module, posés à côté du numéro pochoir.
- **Module code** (Saira Stencil One, 3.25rem, 0.8, couleur marquage `ink-3`, 4,83:1 sur coque et 4,47:1 sur panneau) : numéro du module, surmonté du mot MOD en marquage, séparé du titre par un trait vertical d'1px.
- **Title** (600, 1.75rem pour les projets, 1.25rem pour les postes, 1.125rem pour les lignes de compétences et le nom du projet dans le hublot, interligne serré) : titres d'entrées.
- **Body** (400, 1rem, 1.625 ; chapô à 1.125rem) : descriptions, toujours limitées à 62ch (`.measure`) et en `text-pretty`.
- **Label** (Martian Mono 400, 0.6875rem, 0.08em, capitales, chiffres tabulaires, couleur marquage) : marquages pochoir (`.stencil`), codes de navigation, libellés de formulaire, clés de la plaque d'identité, dates du journal. Les étiquettes de stack utilisent la même taille avec 0.02em, sans capitales.

### Named Rules
**The Stencil Marking Rule.** Le monospace est réservé aux marquages de la station : codes de module, numéros, clés, dates, stacks. Un marquage se place dans une ligne ou un cadre (lèvre du hublot, plaque, rail), jamais comme surtitre au-dessus d'un titre.

## Layout

Conteneur centré de 1320px, gouttières de 16px (mobile), 24px (≥640px) et 32px (≥1024px). Les modules s'appuient sur une grille de 12 colonnes à partir de 1024px. Le module 00 fait exception : deux colonnes fluides de 0,7fr et 1,3fr (plaque à gauche, hublot à droite, environ 56 % du conteneur). Ensuite : 5 + 7 pour le contact (canaux à gauche, formulaire à droite), 6 + 6 pour les en-têtes de module (titre à gauche, description à droite, alignés sur la base), 4 + 8 pour les lignes de compétences, 3 + 9 pour le journal, 5 + 7 pour les fiches projet.

Chaque module suit le même rythme : bande d'amarrage de 104px, en-tête de module, 56px, contenu, 96px de fond. Les entrées en liste (projets, postes, compétences) sont séparées par des traits d'1px plutôt que par des cartes. Le fond de page est la grille de coque de 24px ; le module Parcours bascule sur le ton panneau entre deux traits pour rompre la longueur.

Sur mobile, le hublot passe au-dessus de la plaque d'identité, le rail de vignettes devient une rangée défilante à accroche magnétique, et la navigation part dans un panneau latéral listé avec ses numéros. Points de rupture : ceux de Tailwind (640, 768, 1024, 1280px). Le défilement d'ancre réserve 80px pour le header fixe.

## Elevation & Depth

Le système est plat. Aucune ombre portée, aucun dégradé, aucune lueur, aucun flou d'arrière-plan (le header désactive explicitement le `backdrop-blur` de Nuxt UI). La profondeur se lit par trois moyens seulement : le trait d'1px (`line` pour la structure, `line-strong` pour les pièces mécaniques), le ton des panneaux (coque → panneau → panneau enfoncé) et l'emboîtement des anneaux, comme dans le cadre du hublot (anneau extérieur, second anneau en retrait de 5px, vitre). Les seuls `box-shadow` du code sont des traits intérieurs d'1px (`inset 0 0 0 1px`), un moyen de tracer un contour, pas une élévation.

### Named Rules
**The Hairline Rule.** Tout contour fait 1px, même sur les diagonales des biseaux (le biseau intérieur est réduit de 0,586px pour garder l'épaisseur). Le seul trait plus épais est le repère de 2px sous le lien de navigation actif.

## Shapes

Aucun rayon (`--ui-radius: 0px`, Nuxt UI compris). La silhouette signature est le biseau à 45° sur deux coins opposés (haut-gauche et bas-droite), dessiné par `clip-path` : la couche extérieure peint le trait, un pseudo-élément remplit l'intérieur. Tailles de coupe observées : 22px (grands panneaux : compétences, formulaire), 14px (défaut), 10px (boutons de sas), 8px (plaques, légendes, cadres de projets, témoignages), 5px (vignettes, pastilles d'initiales). Le hublot est le seul octogone complet (coupe de 44px sur les quatre coins), repris par l'iris et par l'icône du logo. Les petits repères sont des carrés : nœuds du journal (9px), attaches du hublot (4px), indicateur « en cours » (6px).

## Components

### Buttons
Commandes de sas : nettes, francs, biseautées.
- **Shape:** biseau de 10px sur deux coins opposés, aucun rayon ; hauteur minimale 48px, padding horizontal 22px, icône Lucide de 16px après le libellé, écart de 10px.
- **Primary:** fond encre, texte coque. Une seule par groupe d'actions (« Me contacter », « Envoyer »).
- **Secondary:** trait biseauté d'1px en trait appuyé, intérieur coque, texte encre (« Mes projets », « Voir plus »).
- **Hover / Focus:** le primaire passe au cyan signal avec l'encre sur signal ; le trait du secondaire et son texte passent au cyan. Transition de couleur 180ms sur la courbe ease-out exponentielle. Le focus clavier remplace l'outline par le fond ou le trait signal.

### Chips
- **Style:** étiquettes de stack rectangulaires de 24px, Martian Mono 0.6875rem, encre secondaire sur coque, contour intérieur d'1px en trait de structure. Également utilisées pour le type de contrat dans le journal.
- **State:** statiques, sans état sélectionné.

### Cards / Containers
- **Corner Style:** biseau (voir Shapes), jamais arrondi.
- **Background:** panneau pour les blocs de contenu (compétences, formulaire, cadres de projets), coque pour les plaques posées sur un panneau ou une grille (légende du hublot, témoignages, plaque d'amarrage).
- **Shadow Strategy:** aucune ; voir Elevation & Depth.
- **Border:** trait d'1px en trait de structure, trait appuyé pour les pièces mécaniques, signal au survol ou à l'état actif.
- **Internal Padding:** 32px pour les grands panneaux (20px sur mobile), 24–28px pour les témoignages, 12–20px pour les plaques.

### Inputs / Fields
- **Style:** champs Nuxt UI restylés : fond coque, contour intérieur d'1px en trait de structure, aucun rayon (menus déroulants compris). Libellés en marquage mono capitales, encre secondaire.
- **Focus:** contour passe à 2px en cyan signal.
- **Error / Disabled:** messages d'erreur Nuxt UI en 0.875rem ; le bouton d'envoi désactivé descend à 60 % d'opacité avec une icône de chargement.

### Navigation
- **Style:** plan de pont. Header de 64px sur fond coque, trait bas d'1px, aucun flou. Chaque lien porte le numéro de son module (Martian Mono 0.6875rem, marquage) devant son libellé (Saira 500, 0.9375rem, encre secondaire).
- **States:** survol vers l'encre ; module courant (détecté au défilement) en encre, numéro en cyan, et un trait cyan de 2px qui se déroule de gauche à droite sur l'arête basse du header (320ms).
- **Mobile:** panneau latéral, liens empilés de 18px séparés par des traits, numéro en marquage.
- **Langue:** commutateur FR/EN en deux cases mono de 32px dans un contour d'1px ; la langue active est en encre pleine.

### Hublot (signature)
Cadre octogonal 4:3 à double anneau, repères au milieu de chaque arête et quatre attaches carrées, qui montre la capture d'un projet à la fois. Il est piloté par un rail de six vignettes numérotées, colonne de 4.75rem sur desktop et rangée défilante de vignettes de 4.75rem sur mobile (onglets ARIA, flèches, Début, Fin) : au repos en niveaux de gris à 55 % d'opacité, au survol à 85 %, à l'état actif en couleur avec trait et code en cyan. Le changement de projet ouvre un iris octogonal depuis le centre en 620ms ; en mouvement réduit, un fondu de 200ms. Une lèvre basse biseautée porte le code `MOD-02/xx`, le nom, la stack et les liens.

### Bande d'amarrage
Séparateur entre deux modules : collier pleine largeur de 9px (deux traits appuyés et attaches tous les 48px), au centre une plaque biseautée « AMARRAGE xx → yy » en marquage, flèche en cyan. Purement décorative (`aria-hidden`).

### En-tête de module
Numéro pochoir surmonté de MOD, trait vertical d'1px, titre de module ; la description s'aligne à droite sur la base à partir de 1024px.

### Journal de bord
Liste ordonnée entre traits d'1px : colonne de repères (code `LOG-xx`, date mono, point cyan si le poste est en cours), puis poste, étiquette de contrat, entreprise et texte. Sur mobile, un nœud carré de 9px marque chaque entrée ; il est plein en cyan pour le poste en cours.

## Do's and Don'ts

### Do:
- **Do** construire chaque nouvelle surface à partir des tokens de station (`--hull`, `--panel`, `--ink`, `--line`, `--signal`…) et laisser `.dark` les redéfinir.
- **Do** tracer les contours en 1px et biseauter les conteneurs et boutons avec les primitives `.chamfer` / `.hatch-btn` (coupes de 5, 8, 10, 14 ou 22px).
- **Do** numéroter les modules (MOD-xx) et les relier par une bande d'amarrage ; garder le numéro de module dans la navigation.
- **Do** limiter le texte courant à 62ch et utiliser Martian Mono uniquement pour les marquages, codes, dates et stacks.
- **Do** animer avec la courbe `cubic-bezier(0.16, 1, 0.3, 1)` et fournir une variante `prefers-reduced-motion` à chaque transition de forme ou de position.
- **Do** séparer les entrées d'une liste par des traits d'1px plutôt que par des cartes.

### Don't:
- **Don't** arrondir un coin : `--ui-radius` reste à 0, y compris pour les composants Nuxt UI.
- **Don't** utiliser de dégradé, de lueur, d'ombre portée ou de flou d'arrière-plan.
- **Don't** introduire un second accent ni remplir une surface au repos avec le cyan signal.
- **Don't** placer un marquage pochoir en surtitre au-dessus d'un titre ; le marquage vit dans une ligne, une plaque ou un cadre.
- **Don't** reprendre l'ancien habillage Nuxt UI (cartes arrondies, palette `brand`) sur une page migrée.
