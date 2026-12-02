---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: []
---

# Surface : page d'accueil (`/`)

Mode : Experience. Audience : recruteurs et CTO, environ deux minutes, desktop d'abord. Les clients freelance sont secondaires. Action : ouvrir une étude de cas ou contacter. Preuves : les 6 projets réels et leurs captures, le parcours, les témoignages. Aucun chiffre inventé.
Périmètre : accueil seulement, avec le header et le footer. Clair = référence, sombre dérivé (la bascule est conservée). Nuxt UI est restylé pour le formulaire et les menus ; les blocs de page sont remplacés par des composants maison. Tout le contenu FR/EN est conservé.

## Direction contract

THESIS : Le site est une station orbitale qu'on traverse module par module, et le premier module est un hublot qui montre le travail. Il refuse le hero centré au-dessus d'une rangée de cartes.

OWN-WORLD : Coque blanche #FFFFFF, panneaux #F4F6F9, encre #111827, un seul repère cyan #0284C7 pour l'actif et les repères. Traits de structure d'1px, coins biseautés à 45°, marquages pochoir MOD-xx en monospace, anneaux d'amarrage entre les modules, grille de coque de 8px très pâle. Pas de dégradé, de lueur ni d'ombre portée lourde.

STORY : Le recruteur voit d'abord les projets à travers le hublot, lit « full-stack Laravel + Nuxt, rigueur », fait défiler les six projets, puis ouvre une étude de cas ou va au module Contact.

FIRST VIEWPORT : Sur desktop, un grand hublot octogonal (environ 60 % de la largeur, à droite) cadre la capture du projet actif, avec sa légende MOD-02/0x, son nom et sa stack sur la lèvre basse. Six vignettes numérotées sur le bord droit pilotent le hublot. À gauche, la plaque d'identité porte le nom, l'accroche en grand et la description ; dessous, la commande de sas « Me contacter » (action primaire, pleine) et « Mes projets ». Sur mobile, le hublot est en pleine largeur au-dessus de la plaque, et les vignettes forment une rangée défilante.

FORM : Module de station (marquages de modules et sas d'amarrage), position 4 de la liste ordonnée, seed:b0c1943f693b3f72. Interaction signature : le sélecteur du hublot, avec un balayage de volet d'iris quand le projet change (fondu en mouvement réduit). Grammaire de mouvement : courbe ease-out exponentielle, un seul moment orchestré.

FINISH : unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- Projet affiché en premier dans le hublot : Raph Emploi (premier de l'index).
