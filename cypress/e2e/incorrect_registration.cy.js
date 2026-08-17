import main_data from '../fixtures/main_data.json'


describe('sign up  with incorrect password', () => {

  beforeEach(() => {
    cy.viewport(1280, 800)
   cy.visit('/')
  })

  it('should fail registration with weak password', () => {
    cy.registration(main_data.registration.name,
      main_data.invalidPasswordUser.email,
      main_data.registration.id,
      main_data.registration.phone,
      main_data.invalidPasswordUser.incorrectPassword,
      main_data.invalidPasswordUser.passwordConfirm);
    cy.get('.alert-text').should('exist').and('contain', 'უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს.')
  })

})