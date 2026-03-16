describe('Login UI', () => {

  it('Deve logar com sucesso', () => {
    cy.visit('/login')

    cy.get('input[formcontrolname="email"]').type('adm@gmail.com')
    cy.get('input[formcontrolname="password"]').type('muka123')

    cy.contains('Acessar').click()

    cy.contains('Pacientes', { timeout: 10000 }).should('be.visible')
  })

  it('Deve exibir erro ao informar senha inválida', () => {
    cy.visit('/login')

    cy.get('input[formcontrolname="email"]').type('adm@gmail.com')
    cy.get('input[formcontrolname="password"]').type('senhaErrada123')

    cy.contains('Acessar').click()

    cy.contains('Senha inválida', { timeout: 10000 }).should('be.visible')
  })

})