# Gamedex - 2WEBD

Gamedex est une application React + TypeScript permettant d'explorer la base
de données [RAWG](https://rawg.io) : recherche, filtres par plateformes et
stores, tri, fiches détaillées, succès, favoris persistants.

> Projet réalisé dans le cadre du module **2WEBD** par
> **Antoine Delebecque** et **Noa Tournoy**.

## Fonctionnalités

| Route                 | Description                                                        |
| --------------------- | ------------------------------------------------------------------ |
| `/` et `/games`       | Liste des jeux : recherche, filtres plateformes/stores, tri, infinite scroll |
| `/games/:id`          | Détails d'un jeu : description, trailer, succès (% de déblocage), plateformes, tags, studios & éditeurs |
| `/publisher/:id`      | Tous les jeux d'un éditeur (réutilise le design de l'accueil)      |
| `/favorites`          | Favoris persistés (Context + `localStorage`)                       |
| `*`                   | Page 404 avec retour à l'accueil                                   |

## Démarrage

### 1. Prérequis

- [Node.js](https://nodejs.org) `^20.19`, `^22.13` ou `>= 24` (requis par la chaîne Vite 8 / ESLint 10)
- Une clé API RAWG gratuite : <https://rawg.io/apidocs>

### 2. Installation

```bash
npm install
```

### 3. Configuration

Copiez le fichier d'exemple puis renseignez votre clé API :

```bash
cp .env.example .env
```

```dotenv
VITE_RAWG_API_KEY=votre_cle_api
VITE_RAWG_BASE_URL=https://api.rawg.io/api
VITE_PAGE_SIZE=20
```

> Le fichier `.env` n'est jamais versionné (cf. `.gitignore`). La clé API
> n'apparaît nulle part dans le code source.

### 4. Lancer en développement

```bash
npm run dev
```

L'application est disponible sur <http://localhost:5173>.

## Scripts

| Script                  | Rôle                                              |
| ----------------------- | ------------------------------------------------- |
| `npm run dev`           | Serveur de développement Vite                     |
| `npm run build`         | Vérification de types + build de production       |
| `npm run preview`       | Prévisualisation du build                         |
| `npm run lint`          | Analyse ESLint                                    |
| `npm run typecheck`     | Vérification des types (tsc -b)                   |
| `npm run cypress:open`  | Ouvre l'interface Cypress                         |
| `npm run cypress:run`   | Exécute les tests E2E en mode headless            |
| `npm run e2e`           | Démarre le serveur + lance les tests Cypress      |

## Tests (Cypress)

Le scénario `cypress/e2e/favorites-journey.cy.ts` couvre un **parcours complet** :
recherche d'un jeu, ouverture de sa fiche, ajout aux favoris, vérification sur
la page favoris, **persistance après rechargement**, puis suppression.

Le serveur de développement doit être lancé (avec une clé API valide) :

```bash
npm run dev          # terminal 1
npm run cypress:run  # terminal 2
# ou, tout-en-un :
npm run e2e
```

> Le test ne code en dur aucun identifiant de jeu : il suit dynamiquement les
> résultats de la recherche, ce qui le garde valide quand le catalogue RAWG évolue.

## Architecture (Atomic Design)

```
src/
├── api/            Instance axios (session) + intercepteurs + service RAWG typé
├── config/         Accès centralisé et typé aux variables d'environnement
├── constants/      Options de tri
├── context/        FavoritesContext + Provider (état global des favoris)
├── hooks/          useInfiniteGames, useGameDetails, useFavorites, useDebounce...
├── routes/         Définition centralisée des chemins
├── types/          Modèles TypeScript de l'API RAWG
├── utils/          storage (localStorage), formatage
├── styles/         Reset, variables (design tokens) et styles globaux
├── components/
│   ├── atoms/      Button, Spinner, Tag, Badge, ProgressBar, IconButton, Skeleton
│   ├── molecules/  GameCard, SearchBar, SelectField, ChipToggleGroup, FavoriteButton...
│   ├── organisms/  Navbar, FilterBar, GameGrid, GameBrowser, GameHero, AchievementsList...
│   └── templates/  Layout (shell applicatif)
├── pages/          Home, GameDetails, Publisher, Favorites, NotFound
├── App.tsx         Déclaration des routes
└── main.tsx        Point d'entrée (providers, ToastContainer)
```

### Points techniques

- **Session axios** (`src/api/httpClient.ts`) : une instance unique, un
  intercepteur de requête qui injecte la clé API sur chaque appel, et un
  intercepteur de réponse qui normalise les erreurs et les affiche via
  `react-toastify`.
- **Isolation CSS** : chaque composant possède son `*.module.css` (CSS Modules),
  les noms de classes sont donc scopés automatiquement. Les tokens de design
  partagés vivent dans `src/styles/variables.css`.
- **Favoris** : stockés dans un Context React et mis en miroir dans
  `localStorage` à chaque modification (persistance entre les sessions).
- **Accessibilité** : skip link, landmarks (`header`/`main`/`footer`), labels de
  formulaires, `aria-pressed`/`aria-label` sur les contrôles, `progressbar`
  accessible pour les succès, focus visible, respect de `prefers-reduced-motion`.

## Stack

React 19, TypeScript, Vite, React Router, Axios, React-Toastify, CSS Modules, Cypress

## Bonus (au-delà du cahier des charges)

### Qualité de code & architecture

- **TypeScript rigoureux** (`noUnusedLocals`, `noUnusedParameters`,
  `noFallthroughCasesInSwitch`, `verbatimModuleSyntax`) : typage de bout en
  bout avec des modèles d'API dédiés.
- **ESLint** (typescript-eslint + react-hooks) : variables inutilisées en
  erreur, base de code sans warning.
- **Alias d'import `@/`** : imports lisibles et indépendants de la profondeur.
- **Atomic design rigoureux** : atoms → molecules → organisms → templates →
  pages, avec des barrels (`index.ts`) par couche.
- **Réutilisation** : la page d'accueil et la page éditeur partagent le même
  organisme `GameBrowser` (zéro duplication de logique de filtre/pagination).

### Expérience utilisateur

- **Infinite scroll** via `IntersectionObserver` **+** bouton « Charger plus »
  comme repli accessible au clavier.
- **Annulation de requêtes** (`AbortController`) : les changements rapides de
  filtres n'affichent jamais de résultats périmés (anti race-condition).
- **Recherche debouncée** (450 ms) pour limiter les appels réseau.
- **Skeletons** de chargement plutôt qu'un simple spinner.
- **États vides / erreurs** soignés et cohérents (composant `StateMessage`).
- **Thème cohérent** piloté par des design tokens CSS (variables centralisées).

### Accessibilité (au-delà du minimum)

- Skip link « Aller au contenu principal ».
- Landmarks sémantiques et titres hiérarchisés.
- `role="progressbar"` avec `aria-valuenow` pour le pourcentage de succès.
- `aria-live="polite"` sur le compteur de résultats et les chargements.
- Respect de `prefers-reduced-motion`.

### Robustesse

- **Intercepteur axios** avec messages d'erreur contextualisés (401 / 404 / 429 /
  réseau) et option `suppressErrorToast` pour les sous-ressources optionnelles
  (un jeu sans succès ne déclenche pas d'erreur).
- **Validation de configuration** : l'application échoue explicitement si la clé
  API est absente, avec un message d'aide.

### Tests

- Scénario Cypress **end-to-end complet** (et non un simple test unitaire),
  couvrant la persistance des favoris après rechargement.
- Interception réseau (`cy.intercept`) pour des assertions fiables.
