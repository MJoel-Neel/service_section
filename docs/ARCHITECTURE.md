# Architecture technique

## Vue d'ensemble

Projet 100 % statique, sans framework ni étape de build obligatoire. Le code est organisé pour rester lisible et facile à faire évoluer.

## Arborescence

```
service_section/
├── index.html          # Page principale (services + contact)
├── 404.html            # Page d'erreur personnalisée
├── style.css           # Feuille de styles (source, commentée)
├── style.min.css       # Version minifiée pour la production
├── favicon.svg         # Icône du site (remplaçable)
├── robots.txt          # Directives pour les moteurs de recherche
├── sitemap.xml         # Plan du site
├── js/
│   └── main.js         # Thème, formulaire, animations
└── docs/               # Documentation projet
```

## Rôle de chaque fichier

### `index.html`
- Structure sémantique : `<header>`, `<main>`, `<section>`, `<footer>`.
- Une seule page, deux sections : `#services` (vitrine) et `#contact` (formulaire).
- Icônes SVG inline pour éviter les requêtes réseau.
- Meta SEO complètes et JSON-LD pour le référencement.

### `style.css`
- Variables CSS (`:root`) pour les couleurs, rayons, ombres et transitions.
- Thème sombre via l'attribut `data-theme="dark"` sur `<html>`.
- Layout principal basé sur **CSS Grid** (`repeat(auto-fit, minmax(280px, 1fr))`).
- Responsive mobile via une seule media query (`max-width: 640px`) + `prefers-reduced-motion`.

### `js/main.js`
- **IIFE** pour isoler le scope.
- Gère trois responsabilités :
  1. Bascule et persistance du thème.
  2. Année courante dans le footer.
  3. Validation du formulaire et animation d'apparition (`IntersectionObserver`, avec fallback).
- Aucune dépendance externe.

### `favicon.svg`
- SVG simple, remplaçable par un fichier du même nom.

## Flux de la page

```
Chargement
   │
   ├─ <head> : script anti-FOUC (pose data-theme)
   ├─ CSS     : chargement de style.css
   └─ body    : rendu statique
         │
         └─ js/main.js (defer)
               ├─ branchage du toggle thème
               ├─ année dans le footer
               ├─ validation formulaire
               └─ IntersectionObserver sur les cartes
```

## Choix techniques notables

| Choix | Raison |
|---|---|
| Pas de framework | Projet simple, pas de dépendance inutile |
| SVG inline | Évite des requêtes, permet un coloriage via `currentColor` |
| `IntersectionObserver` | Léger et performant pour les animations au scroll |
| `prefers-color-scheme` + `localStorage` | Respect de l'OS + choix utilisateur persistant |
| `data-theme` sur `<html>` | Bascule simple de toutes les variables CSS |
| `clamp()` pour la typographie fluide | Titres lisibles sur toutes les tailles d'écran |

## Déploiement

- **GitHub Pages** : pousser sur `main`, activer Pages dans les Settings.
- **Netlify / Vercel** : drag & drop du dossier, ou connexion au dépôt.
- Aucun build nécessaire ; `style.min.css` peut être utilisé en production en modifiant le `<link>`.