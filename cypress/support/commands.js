// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add("autenticacion", (digit1, digit2, digit3, digit4) => {
  cy.get("#digit1").type(digit1);
  cy.get("#digit2").type(digit2);
  cy.get("#digit3").type(digit3);
  cy.get("#digit4").type(digit4);
  cy.get("form").submit();
});

Cypress.Commands.add("filterByMaestro", (option, text) => {
  cy.get("app-atom-filter-tab").click();
  cy.get("app-molecule-general-search-select button").click();
  cy.get("p")
    .contains(" " + option + " ")
    .click({ force: true });
  cy.get("app-molecule-general-search-select input").type(text + "{enter}");
  cy.get("div.loader", { timeout: 10000 }).should("not.exist");
});
