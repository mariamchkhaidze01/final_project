import main_data from '../fixtures/main_data.json'


describe('change profile name', () => {

  beforeEach(() => {
      cy.viewport(1280, 800)
    cy.visit('/')
  })

 it('profile name sucsesfully updated', () => {
  
    cy.personal_name(main_data.log_in.email, main_data.log_in.password,
      main_data.personal_name

    )
    })
    

 })
