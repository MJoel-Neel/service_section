# Description du projet

## Objectif

`service_section` est un site vitrine statique présentant une grille de **12 services** avec leurs icônes, titres et descriptions. Il inclut également un formulaire de contact et un mode sombre. L'objectif est d'offrir une vitrine professionnelle, légère et accessible pour une activité de services.

## Public cible

- Entreprises ou indépendants souhaitant présenter leur offre.
- Développeurs cherchant une base propre pour un site vitrine statique.

## Fonctionnalités principales

1. **Grille de 12 services** responsive avec icônes SVG et palette de couleurs.
2. **En-tête collant** avec navigation par ancres.
3. **Mode sombre / clair** persistant (`localStorage` + `prefers-color-scheme`).
4. **Formulaire de contact** avec validation HTML5 (aucun backend).
5. **Animations d'apparition** au défilement (`IntersectionObserver`).
6. **SEO** : meta, Open Graph, JSON-LD, sitemap, robots.
7. **Accessibilité** : structure sémantique, lien d'évitement, `aria-live`, contrastes.

## Ce que le projet n'est pas

- Ce n'est pas une application avec backend.
- Le formulaire n'envoie aucun email : il faut brancher un service (Formspree, Netlify Forms, etc.) si besoin.
- Ce n'est pas un CMS : les contenus sont édités directement dans `index.html`.

## Évolutions possibles

- Brancher le formulaire sur un vrai backend (Netlify Forms, Formspree).
- Ajouter une page par service.
- Passer à un générateur statique (Eleventy, Astro) si le nombre de pages augmente.