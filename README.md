# Ciné Village — Mini-projet « Cinéma »

Application web permettant aux clients d'un cinéma de **visualiser les films à l'affiche**,
de **rechercher** un film et de consulter le **détail** d'un film. Les données proviennent de
l'API [OMDb (The Open Movie Database)](https://www.omdbapi.com/).

- Dépôt GitHub : **https://github.com/baalimamadou-creator/miniprojet**

## Fonctionnalités

- **Accueil (`index.html`)** : films tendance (affiche, titre, résumé) + bouton « Charger plus de films ».
- **Recherche (`search.html`)** : recherche **en temps réel** avec debounce (aucun rechargement de page)
  + bouton « Charger plus de résultats ».
- **Détail (`movie.html`)** : titre, affiche, résumé long, genre, acteurs, réalisateur, durée,
  note IMDb et date de sortie DVD formatée en français (`jj/mm/aaaa`).

## Stack technique

- **Vite** (bundler + serveur de développement)
- **JavaScript vanilla** (modules ES)
- **CSS** mobile-first (aucun framework)

Chaque page possède son propre point d'entrée JS (`src/pages/`), la logique partagée est
factorisée dans des modules communs (`src/api.js`, `src/ui.js`, `src/config.js`).

## Prérequis

- [Node.js](https://nodejs.org/) 18+ (et npm)
- Une clé API OMDb gratuite : https://www.omdbapi.com/apikey.aspx

## Installation

```bash
npm install
```

Créez un fichier `.env` à la racine (copie de `.env.example`) et renseignez votre clé :

```bash
cp .env.example .env
```

```dotenv
VITE_OMDB_KEY=votre_cle_omdb
```

> Le fichier `.env` n'est **jamais** versionné (voir `.gitignore`).

## Scripts

```bash
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build de production
```

## Structure du projet

```
miniprojet/
├── index.html          # Page d'accueil (films tendance)
├── search.html         # Page de recherche
├── movie.html          # Page de détail d'un film
├── vite.config.js      # Configuration multi-page de Vite
├── public/             # Assets statiques (favicon, poster par défaut)
└── src/
    ├── config.js       # Lecture de la clé API depuis l'environnement
    ├── api.js          # Appels à l'API OMDb (recherche, détail)
    ├── ui.js           # Rendu partagé (carte film, statuts, dates)
    ├── trending.js     # Liste curatée de films « tendance »
    ├── styles/
    │   └── main.css    # Styles globaux, responsive & accessibles
    └── pages/
        ├── index.js
        ├── search.js
        └── movie.js
```

## Gestion Git

Le dépôt suit une organisation par branches :

- `main` : version stable / livrable.
- `develop` : branche d'intégration.
- `feature/*` : une branche par fonctionnalité (`feature/index-trending`, `feature/search-page`,
  `feature/movie-page`, `feature/styles`, `feature/docs`).

Les commits suivent la convention **Conventional Commits** :

```
feat(index): afficher les films tendance
feat(search): recherche en temps réel avec debounce
feat(movie): page de détail d'un film
style: thème sombre responsive mobile-first
docs: ajouter le README
chore: configurer Vite en multi-page
```

## Accessibilité & responsive

- HTML sémantique, lien d'évitement, navigation labellisée.
- `label` sur le champ de recherche, `alt` sur les affiches, `aria-live` sur les résultats.
- Interface **mobile-first** avec points de rupture progressifs.

## Crédits

Données fournies par [OMDb API](https://www.omdbapi.com/). Projet pédagogique.
