import { gerarCpfValido } from '../../support/utils/cpf'

describe('Pacientes', () => {
  it('Deve cadastrar paciente com sucesso', () => {
    const nomePaciente = 'Maria Teixeira de Souza'
    const documentoPaciente = gerarCpfValido()

    cy.visit('/login')

    cy.get('input[formcontrolname="email"]').type('adm@gmail.com')
    cy.get('input[formcontrolname="password"]').type('muka123')
    cy.contains('Acessar').click()

    cy.contains('Pacientes', { timeout: 10000 }).should('be.visible')

    cy.intercept('POST', '**/pacientes').as('postPaciente')

    cy.contains('button', 'Novo Paciente', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.get('mat-dialog-container').should('be.visible').within(() => {
      cy.get('input.mat-mdc-input-element').eq(0)
        .click({ force: true })
        .clear({ force: true })
        .type(nomePaciente, { force: true, delay: 50 })
        .blur()

      cy.get('input.mat-mdc-input-element').eq(1)
        .click({ force: true })
        .clear({ force: true })
        .type(documentoPaciente, { force: true, delay: 50 })
        .blur()

      cy.contains('button', 'Salvar')
        .should('not.be.disabled')
        .click({ force: true })
    })

    cy.wait('@postPaciente').then(({ response }) => {
      expect([200, 201]).to.include(response.statusCode)
    })

    cy.get('mat-dialog-container').should('not.exist')
  })
})