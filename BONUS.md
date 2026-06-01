# Bonus - justification

Liste des éléments allant au-delà du cahier des charges.

## Qualité de code & architecture

- **TypeScript strict** (`strict`, `noUncheckedIndexedAccess`,
  `noUnusedLocals/Parameters`) : typage de bout en bout, modèles d'API dédiés.
- **ESLint** configuré avec `--max-warnings 0` : base de code sans warning.
- **Alias d'import `@/`** : imports lisibles et indépendants de la profondeur.
- **Atomic design rigoureux** : atoms → molecules → organisms → templates →
  pages, avec des barrels (`index.ts`) par couche.
- **Réutilisation** : la page d'accueil et la page éditeur partagent le même
  organisme `GameBrowser` (zéro duplication de logique de filtre/pagination).

## Expérience utilisateur

- **Infinite scroll** via `IntersectionObserver` **+** bouton « Charger plus »
  comme repli accessible au clavier.
- **Annulation de requêtes** (`AbortController`) : les changements rapides de
  filtres n'affichent jamais de résultats périmés (anti race-condition).
- **Recherche debouncée** (450 ms) pour limiter les appels réseau.
- **Skeletons** de chargement plutôt qu'un simple spinner.
- **États vides / erreurs** soignés et cohérents (composant `StateMessage`).
- **Thème sombre** cohérent piloté par des design tokens CSS.

## Accessibilité (au-delà du minimum)

- Skip link « Aller au contenu principal ».
- Landmarks sémantiques et titres hiérarchisés.
- `role="progressbar"` avec `aria-valuenow` pour le pourcentage de succès.
- `aria-live="polite"` sur le compteur de résultats et les chargements.
- Respect de `prefers-reduced-motion`.

## Robustesse

- **Intercepteur axios** avec messages d'erreur contextualisés (401 / 404 / 429 /
  réseau) et option `suppressErrorToast` pour les sous-ressources optionnelles
  (un jeu sans succès ne déclenche pas d'erreur).
- **Validation de configuration** : l'application échoue explicitement si la clé
  API est absente, avec un message d'aide.

## Tests

- Scénario Cypress **end-to-end complet** (et non un simple test unitaire),
  couvrant la persistance des favoris après rechargement.
- Interception réseau (`cy.intercept`) pour des assertions fiables.
