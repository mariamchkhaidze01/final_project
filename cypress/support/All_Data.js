
Cypress.Commands.add('registration', (name, email, id, phone, incorrectPassword, passwordConfirm) => {
    cy.get('.iprof').click()

    cy.contains("გაიარეთ რეგისტრაცია").click()
    cy.get('[name="first_name"]').type(name)
    cy.get('[name="reg_email"]').type(email)
    cy.get('[name="personal_id"]').type(id)
    cy.get('[name="phone"]').type(phone)
    cy.get('[name="reg_password"]').type(incorrectPassword)
    cy.get('[name="reg_password_confirmation"]').type(passwordConfirm)
    cy.get('#etx').check({ force: true })
    cy.get('.regsub').click({ force: true })

})


Cypress.Commands.add('logIn', (email, password) => {
    cy.get('.iprof').click()
    cy.get('[name="login_email"]').type(email)
    cy.get('[name="login_password"]').type(password)
    cy.get('.avtorization > .input-shablon > .form-button').click()
})


Cypress.Commands.add("Cart", (product_name) => {

    cy.contains('ტოპ პროდუქცია').should('be.visible')
    cy.contains('.product-item h2', product_name)
        .scrollIntoView()
        .closest('.product-item')
        .find('.product-cart')
        .click({ force: true })
    cy.get('.icart').click()
    cy.get('a[href*="remove_from_cart"]').click()
    cy.contains('კალათა ცარიელია').should('be.visible')
})

Cypress.Commands.add("checkout", (product_name, city) => {
    cy.contains('ტოპ პროდუქცია').should('be.visible')
    cy.contains('.product-item h2', product_name)
        .scrollIntoView()
        .closest('.product-item')
        .find('.product-cart')
        .click({ force: true })
    cy.get('.icart').click()
    cy.get('#serv-delivery').click()
    cy.get('.nice-select').click()
    cy.get('.nice-select .list li').contains("თბილისი").click()
    cy.get('[for="gadaxda"]').click()
    cy.get('.cart-submit').click()
    
})


// Cypress.Commands.add("home_page", () => {
//   cy.get('.brend-box > h1').scrollIntoView()

//   cy.get('[href="https://zootopia.ge/ka/search?keyword=Flexi"]')
//     .invoke('attr', 'href')
//     .then((href) => {
//       cy.origin('https://zootopia.ge', { args: { href } }, ({ href }) => {
//         cy.visit(href)
//         cy.get('.product-bred')
//             .find('a[href="/search?keyword=Flexi"]')
//       })
//     })
// })


Cypress.Commands.add('personal_name', (email, password,personal_name) => {

   cy.get('.iprof').click()

cy.get('[name="login_email"]').type(email)
cy.get('[name="login_password"]').type(password)
cy.get('.avtorization > .input-shablon > .form-button').click()

cy.get('a.iprof[href$="/ka/profile"]').first().click()

cy.url().should('include', '/ka/profile')
cy.contains("სახელი გვარი").should('be.visible')
cy.get(':nth-child(1) > .editt').click()
cy.get(':nth-child(1) > .redinput').clear().type(personal_name)
cy.get(':nth-child(1) > .save-personal > img').should('be.visible')
})
