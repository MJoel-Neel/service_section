# Service Section

Site vitrine présentant une grille de 12 services premium, avec un formulaire de contact, un mode sombre et une expérience responsive.

## Démo

Ouvrez simplement `index.html` dans un navigateur, ou déployez le dossier sur GitHub Pages / Netlify.

## Technologies

- HTML5 sémantique
- CSS3 (variables, Grid, Flexbox, `prefers-color-scheme`)
- JavaScript vanilla (aucune dépendance)
- SVG inline pour les icônes

## Fonctionnalités

- 12 cartes de services responsive
- Thème clair / sombre avec persistance (`localStorage`)
- Formulaire de contact avec validation HTML5
- Animations d'apparition au scroll (`IntersectionObserver`)
- SEO (meta, Open Graph, JSON-LD) et accessibilité de base

## Lancer le projet en local

Aucune installation nécessaire. Ouvrez `index.html` directement, ou servez le dossier :

```bash
# avec Python
python3 -m http.server 8000

# avec Node.js
npx serve .
```

Puis rendez-vous sur <http://localhost:8000>.

## Structure

```
.
├── index.html
├── 404.html
├── style.css
├── style.min.css
├── favicon.svg
├── js/main.js
├── docs/
├── robots.txt
└── sitemap.xml
```

## Documentation

Toute la documentation est dans le dossier [`docs/`](./docs) :

- [Guide d'utilisation](./docs/GUIDE_UTILISATION.md)
- [Description du projet](./docs/DESCRIPTION_PROJET.md)
- [Architecture technique](./docs/ARCHITECTURE.md)

## Personnalisation rapide

| Élément | Où modifier |
|---|---|
| Couleur principale | `--primary` dans `style.css` |
| Logo / favicon | `favicon.svg` |
| Contenu des cartes | `index.html` (section `#services`) |
| URL du site | balises `og:url`, `sitemap.xml`, `robots.txt` |

## Licence

Projet personnel — tous droits réservés.
