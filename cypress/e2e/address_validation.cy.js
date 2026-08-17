import main_data from '../fixtures/main_data.json'


describe('Checkout — address field validation', () => {

    beforeEach(() => {
        cy.viewport(1280, 800)
        cy.visit('/')
        cy.logIn(main_data.log_in.email, main_data.log_in.password)
        cy.checkout(main_data.cart.product_name, main_data.registration.city)

    })

    it('should show an error when address field is left empty', () => {
        cy.get('[name="address"]').should('have.class', 'invalid')

    })
})



