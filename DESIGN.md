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
  signal: "#0284c7"
  signal-text: "#0369a1"
  signal-ink: "#ffffff"
typography:
  display:
    fontFamily: "Saira, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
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
  plate-code:
    fontFamily: "Saira Stencil One, Saira, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 0.85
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
    backgroundColor: "{colors.signal-text}"
    textColor: "{colors.signal-ink}"
  button-secondary:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-secondary-hover:
    textColor: "{colors.signal-text}"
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
  plate:
    backgroundColor: "{colors.hull}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "28px"
  plate-hover:
    backgroundColor: "{colors.hull}"
  marker-bar:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    padding: "12px 28px"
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

Le site est une station qu'on traverse module par module. Chaque section est un module numéroté (MOD-00 à MOD-05), relié au suivant par un anneau d'amarrage ; le premier module est un hublot octogonal qui montre le travail réel. La matière est celle d'un placage de coque de science-fiction, mais à plat : coque blanche, plaques grises superposées à marches de 45°, hachures `///`, tracés parallèles d'1px, coins biseautés, équerres de visée, marquages pochoir en monospace. La densité est mesurée, éditoriale côté texte (colonne de 62ch) et technique côté repères.

Un seul repère de couleur, le cyan signal, porte l'état actif, la position et les ponctuations. Tout le reste est encre et gris de plaque sur coque. La profondeur vient de l'empilement des plaques et du trait, jamais de l'ombre, de la lueur ou du dégradé. Le mode clair est la référence ; le mode sombre en est dérivé token par token, avec la même structure. Le mouvement suit une seule courbe ease-out exponentielle, avec un moment orchestré : l'iris octogonal du hublot.

Périmètre migré : la page d'accueil, le header et le footer. `/projets`, `/projets/[slug]` et la page 404 portent encore l'ancien habillage Nuxt UI ; ils ne font pas partie du système et sont à migrer vers lui.

**Key Characteristics:**
- Fond de coque blanc uni ; plaques tonales (panneau, panneau enfoncé), encre quasi noire, un seul accent cyan.
- Placage de coque plat : plaques superposées à marches de 45°, hachures `///`, tracé parallèle d'1px.
- Traits de structure d'1px partout ; aucun rayon, aucune ombre portée, aucune lueur, aucun dégradé.
- Coins biseautés à 45° (deux coins opposés) comme silhouette de tout conteneur et bouton ; équerres en L sur les deux autres coins des plaques principales.
- Marquages pochoir en Martian Mono capitales espacées, regroupés en barres de repères en tête de plaque ; numéros de module en Saira Stencil One.
- Modules reliés par des bandes d'amarrage, navigation numérotée comme un plan de pont.

## Colors

Une palette de plan technique : neutres froids légèrement bleutés et un repère cyan unique.

### Primary
- **Cyan signal** (`signal`) : le cyan des formes, des traits et du grand texte. Trait de la vignette active du hublot, trait de 2px sous le lien de navigation courant, nœud et point du poste en cours, carré de statut « en ligne », segment actif des jauges (hublot, ascenseur de pont), carré du logo, points finaux de l'accroche, icônes de citation, équerres et cadres d'une plaque survolée, trait du bouton secondaire survolé, anneau de focus et caret. En sombre : #38bdf8.
- **Cyan texte** (`signal-text`) : le même cyan assombri (5,9:1 sur coque) pour tout petit texte cyan. Références `MOD-02/xx` des barres de repères, compteur de vue du hublot, flèche des plaques d'amarrage, dates « en cours », numéro du lien de navigation actif, `.dev` du logo, survol des liens et du texte du bouton secondaire, fond du bouton primaire survolé ou focalisé, pastille de code de la vignette active, sélection de texte. En sombre il rejoint `signal` (#38bdf8).
- **Encre sur signal** (`signal-ink`) : texte posé sur un fond cyan (bouton primaire survolé, pastille de code de la vignette active, sélection). Sombre : #07131d.

### Neutral
- **Coque** (`hull`) : fond de page uni, intérieur des plaques de projet, des témoignages, de la console du hublot et des plaques d'amarrage ; hachures claires posées sur les plaques du placage. Sombre : #0c1118.
- **Panneau technique** (`panel`) : remplissage des panneaux biseautés (compétences, formulaire, cadres de captures), anneaux du hublot, plaque haute du placage, fond du module Parcours et du footer, emplacements sans image. Sombre : #131a24.
- **Panneau enfoncé** (`panel-2`) : plaque basse du placage de coque, plaque d'identification de la console du hublot, languette sous le header ; surfaces accentuées de Nuxt UI (`--ui-bg-accented`). Sombre : #1a2330.
- **Encre** (`ink`) : titres, texte principal, chiffres des barres de repères, fond du bouton primaire et du segment actif du panneau de commande. Sombre : #e7ecf3.
- **Encre secondaire** (`ink-2`) : descriptions, corps de texte secondaire, libellés de formulaire (7,6:1 sur coque). Sombre : #a6b1c0.
- **Marquage** (`ink-3`) : marquages pochoir et barres de repères, numéros de module pochoir, numéros de navigation, icônes au repos (4,8:1 sur coque). Sombre : #8592a3.
- **Trait de structure** (`line`) : bordures de sections, séparateurs de lignes, contour des panneaux, des plaques et des étiquettes, filet bas des barres de repères, filet de la colonne d'actions de la console, segments éteints des jauges. Sombre : #263243.
- **Trait appuyé** (`line-strong`) : tracé parallèle et hachures sombres du placage, de la languette du header et de la plaque d'identification, contour du panneau de commande et de l'ascenseur de pont, segments des modules passés dans sa jauge, équerres au repos, séparateurs verticaux des barres de repères, cadre du hublot, contour du bouton secondaire et des plaques d'amarrage, contour d'une plaque de projet survolée, nœuds du journal. Sombre : #44546a.

### Named Rules
**The One Signal Rule.** Le cyan est le seul accent. Il marque l'actif, la position ou l'interaction ; il ne remplit jamais une surface au repos et ne sert jamais de décor, placage compris. Il a deux tons d'un même repère : `signal` pour les traits, formes, marques et le grand texte, `signal-text` pour tout texte cyan de petite taille et pour un fond qui porte du texte.

**The Derived Dark Rule.** Le mode sombre redéfinit les mêmes tokens sous `.dark` ; aucun composant n'a sa propre palette sombre. Le placage et les équerres prennent leurs couleurs dans les tokens et suivent seuls.

## Typography

**Display Font:** Saira (variable 100–900, auto-hébergée), repli ui-sans-serif / system-ui
**Body Font:** Saira
**Label/Mono Font:** Martian Mono (variable 100–800, auto-hébergée), repli ui-monospace
**Module Numerals:** Saira Stencil One (400), réservée aux numéros de module

**Character:** Saira, grotesque légèrement carrée et technique, porte tout le texte avec des graisses 500–600 et un interlettrage serré sur les grands titres. Martian Mono, large et mécanique, joue le rôle des marquages peints sur la coque.

### Hierarchy
- **Display** (600, clamp(2rem, 3.6vw, 3.25rem), 1.04, -0.025em) : l'accroche du module 00 uniquement, une phrase par ligne, point final en cyan signal.
- **Headline** (600, clamp(2rem, 3.4vw, 3rem), 1.05, -0.02em, `text-balance`) : titres de module, posés à côté du numéro pochoir.
- **Module code** (Saira Stencil One, 3.25rem, 0.8, couleur marquage `ink-3`, 4,83:1 sur coque et 4,47:1 sur panneau) : numéro du module, surmonté du mot MOD en marquage, séparé du titre par un trait vertical d'1px.
- **Plate code** (Saira Stencil One, 2.25rem, 0.85, encre) : numéro du projet actif dans la plaque d'identification du hublot, sous le marquage MOD-02, et code du module courant dans l'ascenseur de pont.
- **Title** (600, 1.75rem pour les projets, 1.25rem pour les postes, 1.125rem pour les lignes de compétences et le nom du projet dans le hublot, interligne serré) : titres d'entrées.
- **Body** (400, 1rem, 1.625 ; chapô à 1.125rem) : descriptions et témoignages, toujours limitées à 62ch (`.measure`) et en `text-pretty`. Seul le premier témoignage monte à 1.25–1.5rem en 500.
- **Label** (Martian Mono 400, 0.6875rem, 0.08em, capitales, chiffres tabulaires, couleur marquage) : marquages pochoir (`.stencil`), barres de repères, codes de navigation, libellés de formulaire, clés de la plaque d'identité, dates du journal, codes des vignettes du hublot. Les étiquettes de stack utilisent la même taille avec 0.02em, sans capitales.

### Named Rules
**The Stencil Marking Rule.** Le monospace est réservé aux marquages de la station : codes de module, numéros, comptes, statuts, clés, dates, stacks. Un marquage se place dans une ligne ou un cadre (barre de repères, plaque d'identification, plaque, rail), jamais comme surtitre libre au-dessus d'un titre, et il porte une donnée, jamais une paraphrase du titre.

## Layout

Conteneur centré de 1320px, gouttières de 16px (mobile), 24px (≥640px) et 32px (≥1024px). Le fond de page est la coque blanche unie, sans grille. Les modules s'appuient sur une grille de 12 colonnes à partir de 1024px. Le module 00 fait exception : deux colonnes fluides de 0,85fr / 1,15fr à partir de 1024px puis 0,7fr / 1,3fr à partir de 1280px (plaque à gauche, hublot à droite, environ 56 % du conteneur à 1280px et plus), avec une grappe de placage accrochée en haut à droite sous le header, sur au plus 52vw / 720px et 56px de haut, contenue dans la marge haute pour ne jamais passer sous du texte (masquée sous 1024px). Ensuite : 5 + 7 pour le contact (en-tête empilé et canaux à gauche, formulaire à droite) et à l'intérieur de chaque plaque de projet (capture à gauche, texte à droite), 6 + 6 pour les en-têtes de module (titre à gauche, description à droite, alignée sur le haut du bloc titre), 4 + 8 pour les lignes de compétences, 3 + 9 pour le journal.

Sur mobile, le module 00 est resserré pour garder l'action principale dans le premier écran (390 × 844) : 20px entre hublot et texte, 20px entre l'accroche et les boutons (36px à partir de 1024px).

Chaque module suit le même rythme : bande d'amarrage de 104px, respiration de clamp(2rem, 4vw, 3.5rem), en-tête de module, 56px, contenu, 96px de fond. Les projets sont empilés en plaques séparées de 24px ; les postes et les compétences restent des lignes séparées par des traits d'1px. Le module Parcours bascule sur le ton panneau entre deux traits pour rompre la longueur.

Sur mobile, le hublot passe au-dessus de la plaque d'identité, le rail de vignettes devient une rangée défilante à accroche magnétique, et la navigation part dans un panneau latéral listé avec ses numéros. Points de rupture : ceux de Tailwind (640, 768, 1024, 1280px). Le défilement d'ancre réserve 80px pour le header fixe.

## Elevation & Depth

Le système est plat. Aucune ombre portée, aucun dégradé, aucune lueur, aucun flou d'arrière-plan (le header désactive explicitement le `backdrop-blur` de Nuxt UI). La profondeur se lit par quatre moyens seulement : l'empilement des plaques du placage (coque → panneau → panneau enfoncé, raccordées par des marches à 45°), le trait d'1px (`line` pour la structure, `line-strong` pour les pièces mécaniques et le tracé parallèle), le ton des panneaux, et l'emboîtement des anneaux, comme dans le cadre du hublot (anneau extérieur, second anneau en retrait de 5px, vitre). Les seuls `box-shadow` du code sont des traits intérieurs d'1px (`inset 0 0 0 1px`), un moyen de tracer un contour, pas une élévation.

### Named Rules
**The Flat Plating Rule.** Le placage est un dessin vectoriel en aplats de tokens : plaques pleines, hachures pleines, tracé d'1px. Le relief vient de la superposition des tons, jamais d'un dégradé, d'une lueur ou d'une ombre.

**The Hairline Rule.** Tout contour fait 1px, même sur les diagonales des biseaux (le biseau intérieur est réduit de 0,586px pour garder l'épaisseur) et sur le tracé du placage (`vector-effect: non-scaling-stroke`). Le seul trait plus épais est le repère de 2px sous le lien de navigation actif.

## Shapes

Aucun rayon (`--ui-radius: 0px`, Nuxt UI compris). La silhouette signature est le biseau à 45° sur deux coins opposés (haut-gauche et bas-droite), dessiné par `clip-path` : la couche extérieure peint le trait, un pseudo-élément remplit l'intérieur. Tailles de coupe observées : 24px (plaques de projet), 22px (grands panneaux : compétences, formulaire), 14px (défaut : témoignages), 12px (ascenseur de pont), 10px (boutons de sas, console du hublot), 8px (plaques d'amarrage, cadres de captures, bouton compact de la console), 7px (panneau de commande du header), 5px (vignettes, pastilles d'initiales). Le hublot est le seul octogone complet (coupe de 44px sur les quatre coins), repris par l'iris et par l'icône du logo. La plaque d'identification de la console est la seule plaque à un coin coupé : bas-droit, à 45°, sur 16px.

Les deux coins restés droits des plaques principales reçoivent des équerres en L de 12px (haut-droit et bas-gauche), en retrait de 7px. Le placage de coque ajoute trois motifs : des plaques dont les arêtes changent de niveau par des marches à 45°, des hachures `///` en parallélogrammes penchés à 45° groupées par deux ou trois, et un tracé d'1px qui court parallèlement aux arêtes. Les petits repères sont des carrés : nœuds du journal (9px), attaches du hublot (4px), indicateurs « en cours » et « en ligne » (6px).

### Named Rules
**The Bracket Rule.** Les équerres se posent uniquement sur les deux coins non biseautés d'une plaque principale (compétences, projets, témoignages, formulaire). Elles sont en trait appuyé au repos et passent au cyan seulement quand la plaque est interactive et survolée.

## Components

### Buttons
Commandes de sas : nettes, franches, biseautées.
- **Shape:** biseau de 10px sur deux coins opposés, aucun rayon ; hauteur minimale 48px, padding horizontal 22px, icône Lucide de 16px après le libellé, écart de 10px.
- **Primary:** fond encre, texte coque. Un seul bouton plein par écran (« Me contacter » dans le premier écran, « Envoyer » dans le contact) ; les commandes voisines, même importantes, restent secondaires.
- **Secondary:** trait biseauté d'1px en trait appuyé, intérieur coque, texte encre (« Mes projets », « Voir plus »). Variante compacte dans la console du hublot (« Étude de cas ») : biseau de 8px, hauteur minimale 40px, padding horizontal 16px.
- **Hover / Focus:** le primaire passe au cyan texte avec l'encre sur signal ; le trait du secondaire passe au cyan signal et son texte au cyan texte. Transition de couleur 180ms sur la courbe ease-out exponentielle. Le focus clavier remplace l'outline par un fond cyan texte.

### Chips
- **Style:** étiquettes de stack rectangulaires de 24px, Martian Mono 0.6875rem, encre secondaire sur coque, contour intérieur d'1px en trait de structure. Également utilisées pour le type de contrat dans le journal.
- **State:** statiques, sans état sélectionné.

### Cards / Containers
- **Corner Style:** biseau (voir Shapes), jamais arrondi ; équerres sur les deux autres coins.
- **Background:** panneau pour les blocs de contenu (compétences, formulaire, cadres de captures) ; coque pour les plaques de projet, les témoignages, la console du hublot et les plaques d'amarrage.
- **Shadow Strategy:** aucune ; voir Elevation & Depth.
- **Border:** trait d'1px en trait de structure, trait appuyé pour les pièces mécaniques, signal au survol ou à l'état actif.
- **Témoignages:** cartes d'une même rangée étirées à la même hauteur ; la figure est une colonne dont la légende (filet d'1px, initiales, nom, rôle) est poussée en bas, sur une hauteur minimale de 76px, pour que les filets s'alignent sur la rangée ; 24px entre citation et légende.
- **Internal Padding:** 28px pour les plaques de projet et les témoignages (20–24px sur mobile), 32px pour les grands panneaux (20–24px sur mobile), 12–20px pour les petites plaques.

### Plaque de projet
Chaque projet est une plaque biseautée de 24px sur fond coque, avec équerres. Elle s'ouvre sur une barre de repères : code `MOD-02/xx` en cyan texte, `STACK nn` (nombre de technologies, chiffre en encre), puis le statut « EN LIGNE » précédé d'un carré cyan, présent uniquement si le projet a un lien public. Dessous, la capture dans un cadre biseauté de 8px (5 colonnes) et le texte (7 colonnes) : titre, extrait, étiquettes de stack, accordéon Problème / Solution, bouton secondaire et lien vers le site. Au survol, le trait de la plaque passe en trait appuyé et les équerres au cyan ; le cadre de capture passe au cyan et l'image zoome à 1.03 en 600ms.

### Barre de repères
Ligne de micro-marquages en tête de plaque, en marquage pochoir, padding 12px × 20–28px, filet bas d'1px en trait de structure. Les éléments sont séparés par des traits verticaux d'1px en trait appuyé de 0.75em de haut. Elle porte des données (référence, compte, statut), par exemple `MOD-01 | SYSTÈMES 06` sur le panneau des compétences. Décorative pour les lecteurs d'écran (`aria-hidden`), puisque l'information est redite dans le contenu.

### Inputs / Fields
- **Style:** champs Nuxt UI restylés : fond coque, contour intérieur d'1px en trait de structure, aucun rayon (menus déroulants compris). Libellés en marquage mono capitales, encre secondaire. Le formulaire vit dans un panneau biseauté de 22px avec équerres.
- **Focus:** contour passe à 2px en cyan signal.
- **Error / Disabled:** messages d'erreur Nuxt UI en 0.875rem ; le bouton d'envoi désactivé descend à 60 % d'opacité avec une icône de chargement.

### Navigation
- **Style:** plan de pont. Header de 64px sur fond coque, trait bas d'1px, aucun flou. Chaque lien porte le numéro de son module (Martian Mono 0.6875rem, marquage) devant son libellé (Saira 500, 0.9375rem, encre secondaire).
- **States:** survol vers l'encre ; module courant (détecté au défilement) en encre, numéro en cyan texte, et un trait cyan signal de 2px qui se déroule de gauche à droite sur l'arête basse du header (320ms), en retrait de 12px de chaque côté du lien.
- **Mobile:** panneau latéral, liens empilés de 18px séparés par des traits, numéro en marquage.
- **Panneau de commande:** une seule plaque biseautée de 7px (fond coque, contour en trait appuyé, 36px de haut, padding de 3px), identique sur mobile et desktop. Deux groupes segmentés séparés par un filet vertical d'1px en trait de structure : thème (icônes soleil et lune, Lucide 16px) puis langue (FR / EN en Martian Mono 0.6875rem capitales). Chaque segment fait 32px de large : au repos en encre secondaire, au survol fond panneau et encre, actif en encre pleine avec texte coque (`aria-pressed`). Focus : contour intérieur de 2px en cyan signal. Les boutons de thème ont des libellés accessibles traduits et un rendu inerte avant hydratation.
- **Languette de coque:** plaque SVG de 9px de haut accrochée sous le trait bas du header, à toutes les tailles d'écran. Fond panneau enfoncé, extrémités coupées à 45°, arête en trait appuyé d'1px, trois hachures `///` à son extrémité droite. Largeur min(360px, 60vw), alignée sur le bord gauche du conteneur sous le logo, à l'écart de la grappe de placage du module 00 à droite. Décorative (`aria-hidden`).

### Hublot (signature)
Cadre octogonal 4:3 à double anneau, repères au milieu de chaque arête et quatre attaches carrées, qui montre la capture d'un projet à la fois. Il est piloté par un rail de six vignettes numérotées, colonne de 4.75rem sur desktop et rangée défilante de vignettes de 4.25rem sur mobile (onglets ARIA, flèches, Début, Fin) : au repos en niveaux de gris à 55 % d'opacité, au survol à 85 %, à l'état actif en couleur avec trait cyan signal et pastille de code en cyan texte (Martian Mono 0.6875rem). Le changement de projet ouvre un iris octogonal depuis le centre en 620ms ; en mouvement réduit, un fondu de 200ms. Sous le hublot, une console le complète (voir plus bas).

### Console du hublot
Plaque biseautée de 10px sur fond coque, padding de 6px, sans équerres. Sa grille enchaîne la plaque d'identification et la fiche sur mobile, puis plaque, fiche et actions à partir de 640px.
- **Plaque d'identification :** fond panneau enfoncé, coin bas-droit coupé à 45° sur 16px, marquage MOD-02 au-dessus du numéro du projet (Plate code), trois hachures `///` en trait appuyé en bas à gauche.
- **Fiche :** nom du projet (Saira 600, 1.125rem, 1.25rem à partir de 640px). À partir de 640px, la stack en étiquettes de 20px ; sur mobile, une ligne mono de 0.6875rem, avec les liens « Étude de cas » et « Site en ligne » sous le nom.
- **Actions (≥640px) :** colonne séparée par un filet vertical d'1px : bouton secondaire compact « Étude de cas », puis lien texte « Site en ligne ».
- **Jauge :** un segment de 3px de haut par projet, espacés de 3px, sur toute la largeur. Le segment actif est en cyan signal, les autres en trait de structure, transition de 320ms (aucune en mouvement réduit). Elle double visuellement le compteur VUE 0x / 06.

### Placage de coque
Dessin SVG en ligne, purement décoratif (`aria-hidden`), coloré uniquement par les tokens : plaque haute en panneau, plaque basse en panneau enfoncé, tracé parallèle d'1px en trait appuyé, hachures en trait appuyé ou en coque selon la plaque qui les porte. Deux variantes : une grappe de plaques en haut à droite du module 00, sous le header (desktop uniquement), et une demi-bande pour l'amarrage, réutilisée en miroir. La languette sous le header (voir Navigation) reprend le même vocabulaire en un dessin à part, dans `AppHeader.vue`.

### Bande d'amarrage
Séparateur de 104px entre deux modules, suivi d'une marge basse de clamp(2rem, 4vw, 3.5rem) avant l'en-tête : deux demi-bandes de placage de 40px de haut convergent depuis les bords vers une plaque biseautée de 8px « AMARRAGE xx → yy » en marquage, contour en trait appuyé, flèche en cyan texte. Purement décorative (`aria-hidden`).

### En-tête de module
Numéro pochoir surmonté de MOD, trait vertical d'1px, titre de module. Par défaut, la description se place à droite à partir de 1024px, alignée sur le haut du bloc titre. En variante empilée (module Contact), elle passe sous le titre, à 24px. Le titre accepte un contenu sur plusieurs lignes.

### Ascenseur de pont
Bouton « retour en haut » fixé en bas à droite, sur la page d'accueil uniquement, au-dessus du contenu.
- **Placement et taille:** à 16px des bords (zone sûre respectée), 24px à partir de 1024px ; largeur 4.75rem, 5.25rem à partir de 1024px.
- **Plaque:** biseau de 12px, fond coque, contour en trait appuyé.
- **Contenu:** flèche Lucide vers le haut en encre secondaire à gauche et marquage MOD à droite ; dessous, le code du module courant (00 à 05) en Saira Stencil One 2.25rem, encre ; enfin une jauge de six segments de 3px espacés de 2px : modules passés en trait appuyé, module courant en cyan signal, modules à venir en trait de structure (transition de 320ms).
- **États:** au survol, le contour passe au cyan signal et la flèche au cyan texte en montant de 3px (320ms) ; focus clavier : contour cyan signal et fond panneau.
- **Apparition:** dès que le défilement dépasse 80 % de la hauteur de fenêtre, la plaque monte de 16px (420ms) en apparaissant en fondu (260ms), sur la courbe ease-out exponentielle ; en mouvement réduit, fondu de 150ms seulement.
- **Comportement:** remonte en haut de page (sans animation en mouvement réduit) et rend le focus à l'accroche du module 00 (`tabindex="-1"`). Libellé accessible « Retour en haut (MOD 00) » / « Back to top (MOD 00) » ; le contenu visuel est masqué aux lecteurs d'écran.

### Journal de bord
Liste ordonnée entre traits d'1px : colonne de repères (code `LOG-xx`, date mono en cyan texte et carré cyan signal si le poste est en cours), puis poste, étiquette de contrat, entreprise et texte. Sur mobile, un nœud carré de 9px marque chaque entrée ; il est plein en cyan pour le poste en cours.

## Do's and Don'ts

### Do:
- **Do** construire chaque nouvelle surface à partir des tokens de station (`--hull`, `--panel`, `--panel-2`, `--ink`, `--line`, `--line-strong`, `--signal`, `--signal-text`) et laisser `.dark` les redéfinir.
- **Do** tracer les contours en 1px et biseauter les conteneurs et boutons avec les primitives `.chamfer` / `.hatch-btn` (coupes de 5, 8, 10, 14, 22 ou 24px).
- **Do** poser les équerres `.hud` sur les plaques principales et ouvrir une plaque de données par une `.marker-bar` qui porte référence, compte ou statut.
- **Do** dessiner le placage en aplats de tokens : plaques à marches de 45°, hachures `///`, tracé parallèle d'1px.
- **Do** numéroter les modules (MOD-xx) et les relier par une bande d'amarrage ; garder le numéro de module dans la navigation.
- **Do** limiter le texte courant à 62ch et utiliser Martian Mono uniquement pour les marquages, codes, comptes, dates et stacks.
- **Do** animer avec la courbe `cubic-bezier(0.16, 1, 0.3, 1)` et fournir une variante `prefers-reduced-motion` à chaque transition de forme ou de position.

### Don't:
- **Don't** arrondir un coin : `--ui-radius` reste à 0, y compris pour les composants Nuxt UI.
- **Don't** utiliser de dégradé, de lueur, d'ombre portée ou de flou d'arrière-plan, ni sur le placage ni ailleurs.
- **Don't** introduire un second accent ni remplir une surface au repos avec le cyan signal.
- **Don't** écrire du petit texte en `signal` : le texte cyan de petite taille passe par `signal-text`.
- **Don't** placer un marquage pochoir en surtitre libre au-dessus d'un titre ; le marquage vit dans une barre de repères, une plaque ou un cadre, et porte une donnée.
- **Don't** remettre une grille ou une texture de fond : la coque reste unie, le relief vient des plaques.
- **Don't** reprendre l'ancien habillage Nuxt UI (cartes arrondies, palette `brand`) sur une page migrée.
