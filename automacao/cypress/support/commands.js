Cypress.Commands.add('login', (email, senha) => {
  cy.visit('/login');

  cy.get('input[formcontrolname="email"]').clear().type(email);
  cy.get('input[formcontrolname="password"]').clear().type(senha);
  cy.contains('button', 'Acessar').click();
});