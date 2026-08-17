import main_data from '../fixtures/main_data.json'


describe('sign up  with valid user', () => {

  beforeEach(() => {
      cy.viewport(1280, 800)
    cy.visit('/')
  })

 it('log in should be sucsesful ', () => {
    cy.get('.iprof'). click()
    cy.logIn(main_data.log_in.email,
          main_data.log_in.password);
    cy.contains ("ჩემი გვერდი").should('be.visible')
    })

 })
