import { defineConfig } from 'cypress';

export default defineConfig({
  // on n'utilise pas Cypress.env() : on désactive l'option dépréciée
  allowCypressEnv: false,
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
  },
});
