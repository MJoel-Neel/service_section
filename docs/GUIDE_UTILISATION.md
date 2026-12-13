
# Guide d'utilisation

## Prérequis

Aucun. Le projet est 100 % statique (HTML / CSS / JavaScript).

## Installation

1. Clone le dépôt :

   ```bash
   git clone https://github.com/MJoel-Neel/service_section.git
   cd service_section
   ```

2. Ouvre simplement `index.html` dans ton navigateur.

## Lancer un serveur local (recommandé)

```bash
# Python 3
python3 -m http.server 8000

# ou Node.js
npx serve .
```

Ouvre ensuite <http://localhost:8000>.

## Utilisation

- **Navigation** : les liens de l'en-tête (`Services`, `Contact`) amènent aux sections correspondantes.
- **Mode sombre** : clic sur l'icône soleil / lune en haut à droite. Le choix est mémorisé dans le navigateur.
- **Formulaire de contact** : la validation se fait côté client. Aucun envoi réseau n'est effectué (projet de démonstration).

## Personnalisation

| Ce que tu veux changer | Fichier / endroit |
|---|---|
| Couleur principale | `style.css` → variable `--primary` |
| Textes et cartes | `index.html` → section `#services` |
| Logo / favicon | `favicon.svg` |
| URL publique | `sitemap.xml`, `robots.txt`, meta `og:url` |
| Formulaire | `js/main.js` → gestionnaire `submit` |

## Déploiement sur GitHub Pages

1. Pousse le code sur la branche `main`.
2. Dans **Settings → Pages**, choisis la source `main` et le dossier `/ (root)`.
3. Le site sera publié à l'adresse `https://<utilisateur>.github.io/service_section/`.

## Minification du CSS

Le fichier `style.min.css` est fourni pour la production. Pour le régénérer après modification :

```bash
npx lightningcss-cli --minify style.css -o style.min.css
```

Puis dans `index.html`, remplace :

```html
<link rel="stylesheet" href="style.css" />
```

par :

```html
<link rel="stylesheet" href="style.min.css" />
```