import main_data from '../fixtures/main_data.json'


describe('sign up  with valid user', () => {

  beforeEach(() => {
  cy.viewport(1280, 800)
   cy.visit('/')
  })
it('should add product to cart', () => {
    cy.Cart(main_data.cart.product_name)




})

})