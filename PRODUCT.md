# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal : recruteurs et entreprises tech** (recruteurs, CTO, lead devs) qui évaluent le profil de Haritina Jiovanny pour un poste (CDI, CDD) ou une mission de consultant. Ils veulent vérifier rapidement le niveau technique, la façon de travailler et des preuves concrètes.
- **Secondaire : clients freelance** (PME, entrepreneurs, agences) qui cherchent un développeur pour un site ou une application. Les missions freelance restent bienvenues, mais le site est d'abord pensé pour les recruteurs.
- Marché : Madagascar **et** international, sans priorité nette, d'où le site bilingue FR (par défaut) / EN.

## Product Purpose

Portfolio personnel 2025 de Haritina Jiovanny, développeur full-stack. Il présente ses compétences, ses projets (sous forme d'études de cas), son parcours et des témoignages, et permet de le contacter.

Un visiteur est convaincu quand il :
- envoie une demande via le formulaire de contact ;
- contacte directement par email ou LinkedIn ;
- lit les études de cas des projets en détail.

## Positioning

- **Rigueur et architecture** : code propre, architectures structurées (DDD, feature-based), maintenabilité et évolutivité.
- **Full-stack Laravel + Nuxt/Vue** : capable de porter un projet de l'API jusqu'à l'interface.

## Operating Context

- Le recruteur arrive souvent depuis LinkedIn, un CV ou une recherche Google (SEO ciblé « Développeur Full-Stack Laravel & Nuxt, Madagascar »), et parcourt la page d'accueil puis une ou deux études de cas.
- Les demandes du formulaire arrivent dans un Google Form ; la valeur « service » est toujours enregistrée en français.

## Capabilities and Constraints

- Page d'accueil à sections ancrées : hero, compétences, projets, expériences (timeline), témoignages, contact.
- Pages détail projet `/projets/<slug>` : contexte, problème, solution, architecture (stack + explication), résultat, lien externe éventuel.
- Bilingue FR/EN (`@nuxtjs/i18n`) ; tout nouveau texte doit exister dans les deux langues.
- Formulaire de contact : nom, email, service (sites vitrines & landing pages, mini e-commerce, applications web sur-mesure, dashboards & analytics), description. Les options de service sont orientées freelance ; c'est un choix assumé (les deux publics sont gardés).
- Contenu statique en JSON, pas de CMS ni de base de données.
- Google Analytics actif (`nuxt-gtag`).

## Brand Commitments

- Nom : **Haritina Jiovanny** ; logo textuel « Haritina.dev ».
- Accroche : « Code propre. Solutions fiables. Amélioration continue. »
- Ton : professionnel, sobre, axé rigueur et fiabilité ; première personne.
- Liens de contact : email `haritinamg@gmail.com`, LinkedIn `linkedin.com/in/haritina-jiovanny-razafy`.

## Evidence on Hand

- **Projets réels** (FR/EN) dans `server/assets/data/projects/` : Raph Emploi, Raph & Co, PMPD, CV Builder, Going to Itasy, Haritech Agency, avec captures dans `public/images/projects/`.
- **Parcours** dans `app/data/experiences/{fr,en}.json`.
- **Témoignages** dans `app/data/testimonials/{fr,en}.json` (ex. Raph & Co).
- **Photo** : `public/images/avatar_2025.png` ; logos de technos dans `public/images/logos/`.
- Absents, à ne pas inventer : CV téléchargeable, chiffres de résultats (trafic, performance, revenus), logos de clients, profil GitHub public mis en avant.

## Product Principles

1. **La preuve avant la promesse** : chaque affirmation de compétence s'appuie sur un projet réel ou une expérience.
2. **Lisible en deux minutes** : un recruteur doit comprendre le profil, la stack et le niveau sans chercher.
3. **Le site démontre la rigueur qu'il revendique** : performance, accessibilité, code propre et cohérence FR/EN.
4. **Deux publics, une seule voix** : recruteurs en priorité, sans fermer la porte aux clients freelance.
