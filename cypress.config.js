import { defineConfig } from "cypress";

export default defineConfig({
  env: {
    "email": "test@gmail.com",
    "password": "12345678"
  },

  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx}",
    supportFile: "cypress/support/e2e.js",

    setupNodeEvents() {
      // Тут можна налаштувати додаткові події Cypress
    },
  },
});

