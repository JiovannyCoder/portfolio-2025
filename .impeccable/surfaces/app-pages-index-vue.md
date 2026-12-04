---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: []
---

# Surface : page d'accueil (`/`), variante rail gauche

Mode : Experience. Audience : recruteurs et CTO, environ deux minutes, desktop d'abord. Les clients freelance sont secondaires. Action : contacter ou ouvrir une étude de cas. Preuves : les 6 projets réels et leurs captures, le parcours, les témoignages. Aucun chiffre inventé.
Périmètre : branche de test `redesign/left-rail`. Accueil, plus le rail de navigation dans le layout (qui remplace le header). Les modules 01 à 05 restent tels quels. Monde visuel inchangé (DESIGN.md « Module de station »). Clair = référence, sombre dérivé. Tout le contenu FR/EN est conservé.

## Direction contract

THESIS : La station se pilote depuis une colonne vertébrale, un rail gauche qui porte toute la navigation, et le premier module est une accroche typographique monumentale annotée comme un plan technique. Il refuse la barre de navigation horizontale et le hero « titre + bouton » centré.

OWN-WORLD : Système existant (coque #FFFFFF, panneaux #F4F6F9 / #E9EDF2, encre #111827, cyan signal #0284C7 / texte #0369A1, traits d'1px, biseaux à 45°, marquages Martian Mono, numéros Saira Stencil One, placage à hachures). Le rail est un panneau d'1px à droite, avec les codes de module mono, les libellés verticaux, le repère cyan de l'actif et le panneau de commande vertical.

STORY : Le recruteur lit d'abord « Code propre. Solutions fiables. Amélioration continue. » en très grand, avec à droite de chaque ligne ses données (nom, stack, base), voit un projet réel dans le hublot en bas à droite, puis clique sur « Me contacter » ou fait défiler les modules depuis le rail.

FIRST VIEWPORT : Sur desktop, rail de 96px à gauche. Le contenu commence par le mot-symbole Haritina.dev et le marquage MOD-00 · Accueil. Ensuite trois lignes d'accroche géantes en Saira 800, une phrase par ligne avec le point en cyan ; chacune est prolongée d'un trait de rappel d'1px vers une donnée mono : NOM, STACK, BASE. En bas à gauche, la description puis « Me contacter » (plein, action primaire) et « Mes projets ». En bas à droite, le hublot compact (environ 420px) avec la légende MOD-02/0x, le nom, 0x/06 et les flèches précédent/suivant. Sur mobile, une barre de commande fixe en bas (modules 00–05 plus réglages), l'accroche en 3 lignes, les données en lignes sous le titre, puis les boutons dans le premier écran et le hublot dessous.

FORM : Colonne vertébrale (rail gauche plus accroche annotée), structure de surface, position 3 de la liste ordonnée, seed:e39fa321c08eae67. Interaction signature : le rail suit le module courant (repère cyan qui glisse), et le hublot compact garde l'ouverture en iris au changement de projet. Grammaire de mouvement : ease-out exponentielle, un seul moment orchestré (l'iris).

FINISH : unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- L'ascenseur de pont est retiré : le rail (desktop) et la barre basse (mobile) affichent déjà le module courant.
- Le hublot compact remplace le rail de vignettes et la console complète par une légende et des flèches précédent/suivant.
- Les libellés du rail sont verticaux ; sous 820px de hauteur d'écran, seuls les codes restent visibles (libellé en infobulle et en libellé accessible).
