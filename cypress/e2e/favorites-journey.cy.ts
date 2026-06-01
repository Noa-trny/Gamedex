/// <reference types="cypress" />

// Scénario complet des favoris : on recherche un jeu, on ouvre sa fiche,
// on l'ajoute aux favoris, on vérifie qu'il apparaît sur la page favoris,
// qu'il persiste après rechargement, puis on le retire.
// Aucun id de jeu n'est codé en dur : on suit le premier résultat de la recherche.
describe('Parcours favoris', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.intercept('GET', '**/api/games?*').as('listGames');
    cy.intercept('GET', '**/api/games/*').as('gameDetails');
  });

  it('recherche, ouvre, ajoute aux favoris puis vérifie la persistance', () => {
    // chargement initial des jeux
    cy.visit('/');
    cy.wait('@listGames');
    cy.get('[data-testid="game-card"]').should('have.length.greaterThan', 0);

    // la recherche relance une requête avec le terme cherché
    cy.get('[data-testid="search-input"]').type('witcher');
    cy.wait('@listGames')
      .its('request.url')
      .should('include', 'search=witcher');
    cy.get('[data-testid="game-card"]').should('have.length.greaterThan', 0);

    // on retient le titre du premier jeu, puis on ouvre sa fiche
    cy.get('[data-testid="game-card"]')
      .first()
      .find('h3')
      .invoke('text')
      .as('gameTitle');
    cy.get('[data-testid="game-card"]').first().find('a').first().click();

    // page de détails atteinte
    cy.wait('@gameDetails');
    cy.location('pathname').should('match', /^\/games\/\d+$/);
    cy.get('h1').should('be.visible');

    // ajout aux favoris depuis la fiche
    cy.get('[data-testid="favorite-button"]').first().click();

    // le compteur de la navbar passe à 1
    cy.get('[data-testid="favorites-link"]').should('contain.text', '1');

    // la page favoris contient bien le jeu ajouté
    cy.get('[data-testid="favorites-link"]').click();
    cy.location('pathname').should('eq', '/favorites');
    cy.get('[data-testid="game-card"]').should('have.length', 1);
    cy.get<string>('@gameTitle').then((title) => {
      cy.get('[data-testid="game-card"]')
        .first()
        .should('contain.text', title.trim());
    });

    // persistance : après rechargement le favori est toujours là
    cy.reload();
    cy.get('[data-testid="game-card"]').should('have.length', 1);

    // on retire le favori : état vide et compteur remis à zéro
    cy.get('[data-testid="favorite-button"]').first().click();
    cy.contains('Aucun favori').should('be.visible');
    cy.get('[data-testid="favorites-link"]').should('not.contain.text', '1');
  });
});
