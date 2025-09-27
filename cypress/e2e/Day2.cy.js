describe("Verify that 'Logged in as username' is visibl",() =>{
    it("Second_page",()=> {
        cy.visit("https://automationexercise.com/login")
        cy.get('input[data-qa="login-email"]').type("balajibashurun@gmail.com")
        cy.get('input[data-qa="login-password"]').type("123456789")
        cy.get('button[data-qa="login-button"]').click()
        cy.get('[class="fa fa-user"]').should('be.visible')
        cy.get('[href="/delete_account"]').click()
        cy.get('[data-qa="continue-button"]').click()
    })
})